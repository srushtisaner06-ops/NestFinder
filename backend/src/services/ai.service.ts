import OpenAI from 'openai';
import { QuizAnswers } from '@nestfinder/shared';
import { prisma } from '../config/database';
import { env } from '../config/env';
import { mapProperty } from '../utils/mappers';

export class AIService {
  private openai: OpenAI | null = null;

  private getClient(): OpenAI | null {
    if (!env.openaiApiKey) return null;
    if (!this.openai) {
      this.openai = new OpenAI({ apiKey: env.openaiApiKey });
    }
    return this.openai;
  }

  async quizRecommend(userId: string, answers: QuizAnswers) {
    const properties = await prisma.property.findMany({
      where: {
        verificationStatus: 'Approved',
        city: { equals: answers.preferredCity, mode: 'insensitive' },
        price: { gte: answers.budget.min, lte: answers.budget.max },
      },
      take: 50,
    });

    const scored = properties
      .map((p) => ({
        property: p,
        score: this.scoreProperty(p, answers),
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);

    const recommendations = scored.map((s) => mapProperty(s.property));
    const scores: Record<string, number> = {};
    scored.forEach((s) => {
      scores[s.property.id] = s.score;
    });

    const summary = await this.generateQuizSummary(answers, recommendations);

    await prisma.aIRecommendation.create({
      data: {
        userId,
        quizAnswers: answers as object,
        propertyIds: recommendations.map((p) => p.id),
        score: scored[0]?.score ?? 0,
      },
    });

    return { recommendations, scores, summary };
  }

  async propertyChat(userId: string, propertyId: string, message: string) {
    const property = await prisma.property.findUnique({ where: { id: propertyId } });
    if (!property) throw new Error('Property not found');

    const context = `
Property: ${property.title}
Location: ${property.address}, ${property.city}
Price: ₹${property.price}/month
BHK: ${property.bhkType}, ${property.bathrooms} bathrooms
Area: ${property.areaSqFt} sq ft
Furnished: ${property.furnishedStatus}
Amenities: ${(Array.isArray(property.amenities) ? property.amenities : []).join(', ')}
Pet friendly: ${property.petFriendly}
Parking: ${property.parkingAvailable}
Rules: ${(Array.isArray(property.rules) ? property.rules : []).join('; ')}
Nearby: ${JSON.stringify(property.nearbyPlaces)}
Description: ${property.description}
`;

    const client = this.getClient();
    let reply: string;

    if (client) {
      const completion = await client.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: `You are NestFinder property assistant. Answer based only on the listing data. Be concise and helpful.\n${context}`,
          },
          { role: 'user', content: message },
        ],
        max_tokens: 300,
      });
      reply = completion.choices[0]?.message?.content ?? this.mockChatReply(property, message);
    } else {
      reply = this.mockChatReply(property, message);
    }

    const existing = await prisma.chatHistory.findUnique({
      where: { userId_propertyId: { userId, propertyId } },
    });
    const newMessages = [
      ...(Array.isArray(existing?.messages) ? (existing.messages as object[]) : []),
      { role: 'user', content: message, timestamp: new Date().toISOString() },
      { role: 'assistant', content: reply, timestamp: new Date().toISOString() },
    ];
    await prisma.chatHistory.upsert({
      where: { userId_propertyId: { userId, propertyId } },
      create: { userId, propertyId, messages: newMessages },
      update: { messages: newMessages },
    });
    return { reply, propertyId };
  }

  async findSimilar(propertyId: string, limit = 6) {
    const source = await prisma.property.findUnique({ where: { id: propertyId } });
    if (!source) throw new Error('Property not found');

    const candidates = await prisma.property.findMany({
      where: {
        id: { not: propertyId },
        verificationStatus: 'Approved',
        city: source.city,
      },
      take: 100,
    });

    const scored = candidates
      .map((p) => ({
        property: p,
        score: this.tagSimilarity(source, p),
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);

    return {
      properties: scored.map((s) => mapProperty(s.property)),
      method: 'tag_similarity' as const,
    };
  }

  private scoreProperty(
    p: {
      price: number;
      bhkType: string;
      amenities: unknown;
      petFriendly: boolean;
      parkingAvailable: boolean;
      city: string;
    },
    answers: QuizAnswers
  ): number {
    let score = 0;
    const bhkMap: Record<string, string> = {
      '1RK': 'RK_1',
      '1BHK': 'BHK_1',
      '2BHK': 'BHK_2',
      '3BHK': 'BHK_3',
      '4BHK+': 'BHK_4',
    };
    if (p.bhkType === bhkMap[answers.bhkType]) score += 30;
    const propAmenities = Array.isArray(p.amenities) ? (p.amenities as string[]) : [];
    const amenityOverlap = answers.amenities.filter((a) => propAmenities.includes(a)).length;
    score += amenityOverlap * 5;
    if (answers.petFriendly && p.petFriendly) score += 10;
    if (p.parkingAvailable) score += 5;
    const midBudget = (answers.budget.min + answers.budget.max) / 2;
    const priceDiff = Math.abs(p.price - midBudget) / midBudget;
    score += Math.max(0, 20 - priceDiff * 20);
    return Math.round(score);
  }

  private tagSimilarity(
    a: { price: number; bhkType: string; propertyType: string; amenities: unknown; areaSqFt: number },
    b: typeof a
  ): number {
    let score = 0;
    if (a.bhkType === b.bhkType) score += 25;
    if (a.propertyType === b.propertyType) score += 20;
    const aAmenities = Array.isArray(a.amenities) ? a.amenities : [];
    const bAmenities = Array.isArray(b.amenities) ? b.amenities : [];
    const amenityOverlap = aAmenities.filter((x) => bAmenities.includes(x)).length;
    score += amenityOverlap * 5;
    const priceRatio = Math.min(a.price, b.price) / Math.max(a.price, b.price);
    score += priceRatio * 20;
    const areaRatio = Math.min(a.areaSqFt, b.areaSqFt) / Math.max(a.areaSqFt, b.areaSqFt);
    score += areaRatio * 15;
    return score;
  }

  private async generateQuizSummary(
    answers: QuizAnswers,
    properties: { title: string; city: string; price: number }[]
  ): Promise<string> {
    const client = this.getClient();
    if (!client) {
      return `Found ${properties.length} properties in ${answers.preferredCity} matching your budget of ₹${answers.budget.min}–${answers.budget.max}.`;
    }
    const completion = await client.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'user',
          content: `Summarize these rental recommendations in 2 sentences for a user who wants ${answers.bhkType} in ${answers.preferredCity}: ${properties.map((p) => p.title).join(', ')}`,
        },
      ],
      max_tokens: 150,
    });
    return completion.choices[0]?.message?.content ?? 'Here are your top matches.';
  }

  private mockChatReply(
    property: {
      petFriendly: boolean;
      parkingAvailable: boolean;
      amenities: string[];
      nearbyPlaces: unknown;
    },
    message: string
  ): string {
    const lower = message.toLowerCase();
    if (lower.includes('parking')) {
      return property.parkingAvailable
        ? 'Yes, parking is available at this property.'
        : 'Parking is not listed for this property.';
    }
    if (lower.includes('pet')) {
      return property.petFriendly
        ? 'This property is pet-friendly.'
        : 'Pets are not allowed at this property.';
    }
    if (lower.includes('metro') || lower.includes('station')) {
      const nearby = property.nearbyPlaces as { name: string; distanceKm: number }[];
      const metro = nearby?.find((n) => n.name.toLowerCase().includes('metro'));
      return metro
        ? `The nearest metro is ${metro.name}, about ${metro.distanceKm} km away.`
        : 'Metro distance info is not available. Check the nearby places on the listing.';
    }
    if (lower.includes('student')) {
      return 'Based on the amenities and location, this could work well for students. Check commute times to your campus.';
    }
    const amenities = Array.isArray(property.amenities) ? property.amenities : [];
    return `Based on this listing: ${amenities.slice(0, 3).join(', ')} and more. Ask about parking, pets, or commute for specifics.`;
  }
}

export const aiService = new AIService();
