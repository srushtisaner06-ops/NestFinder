'use client';

import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import type { Property } from '@nestfinder/shared';
import { api } from '@/lib/api';
import { PropertyCard } from '@/components/property/property-card';
import { QuizModal } from '@/components/ai/quiz-modal';
import { Button } from '@/components/ui/button';
import { MOCK_PROPERTIES } from '@/lib/mock-data';

export default function AIRecommendationsPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [summary, setSummary] = useState('');
  const [quizOpen, setQuizOpen] = useState(false);

  useEffect(() => {
    api<{ recommendations: Property[]; summary: string }>('/ai/quiz', {
      method: 'POST',
      body: JSON.stringify({
        budget: { min: 15000, max: 50000 },
        preferredCity: 'Bangalore',
        bhkType: '2BHK',
        amenities: ['WiFi', 'Parking'],
        lifestyle: ['work-from-home'],
        commuteNeeds: 'Near metro',
      }),
    })
      .then((res) => {
        setProperties(res.recommendations);
        setSummary(res.summary);
      })
      .catch(() => {
        setProperties(MOCK_PROPERTIES);
        setSummary('Demo recommendations based on popular listings in Bangalore.');
      });
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Sparkles className="h-8 w-8 text-primary" />
            AI Recommendations
          </h1>
          {summary && (
            <p className="mt-2 text-muted-foreground max-w-2xl">{summary}</p>
          )}
        </div>
        <Button onClick={() => setQuizOpen(true)}>
          <Sparkles className="h-4 w-4" />
          Retake quiz
        </Button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.map((p) => (
          <PropertyCard key={p.id} property={p} />
        ))}
      </div>

      <QuizModal open={quizOpen} onOpenChange={setQuizOpen} />
    </div>
  );
}
