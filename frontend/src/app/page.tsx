'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, Sparkles, Shield, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { QuizModal } from '@/components/ai/quiz-modal';
import { useRouter } from 'next/navigation';

export default function LandingPage() {
  const [quizOpen, setQuizOpen] = useState(false);
  const [search, setSearch] = useState('');
  const router = useRouter();

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1920"
            alt="Modern apartment"
            fill
            className="object-cover brightness-[0.4]"
            priority
          />
        </div>
        <div className="relative z-10 container mx-auto px-4 py-24 md:py-32 text-white">
          <h1 className="text-4xl md:text-6xl font-bold max-w-3xl leading-tight animate-fade-in">
            Find your next home with{' '}
            <span className="text-primary">AI-powered</span> precision
          </h1>
          <p className="mt-4 text-lg text-white/80 max-w-xl">
            NestFinder combines smart recommendations, verified listings, and interactive maps
            to help you discover rentals faster.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 max-w-2xl bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/20">
            <div className="flex-1 flex items-center gap-2 bg-background rounded-xl px-3">
              <Search className="h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search city or neighborhood..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border-0 focus-visible:ring-0 bg-transparent"
              />
            </div>
            <Button
              size="lg"
              onClick={() =>
                router.push(`/properties${search ? `?search=${encodeURIComponent(search)}` : ''}`)
              }
            >
              Search
            </Button>
            <Button size="lg" variant="secondary" onClick={() => setQuizOpen(true)}>
              <Sparkles className="h-4 w-4" />
              AI Quiz
            </Button>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Sparkles,
              title: 'AI Recommendations',
              desc: 'Take our smart quiz and get personalized property matches instantly.',
            },
            {
              icon: Shield,
              title: 'Verified Listings',
              desc: 'Every property is reviewed by our admin team for quality and accuracy.',
            },
            {
              icon: MapPin,
              title: 'Interactive Maps',
              desc: 'Explore neighborhoods with OpenStreetMap and nearby places.',
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-xl border p-6 hover:shadow-md transition-shadow">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg">{title}</h3>
              <p className="mt-2 text-muted-foreground text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold">Ready to find your nest?</h2>
          <p className="mt-2 text-muted-foreground">Join thousands of renters and owners on NestFinder.</p>
          <div className="mt-6 flex justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/properties">Browse properties</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/register">List your property</Link>
            </Button>
          </div>
        </div>
      </section>

      <QuizModal open={quizOpen} onOpenChange={setQuizOpen} />
    </>
  );
}
