'use client';

import { useEffect, useState } from 'react';
import type { FavoriteWithProperty } from '@nestfinder/shared';
import { api } from '@/lib/api';
import { PropertyCard } from '@/components/property/property-card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Heart } from 'lucide-react';

export default function SavedPage() {
  const [favorites, setFavorites] = useState<FavoriteWithProperty[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api<FavoriteWithProperty[]>('/favorites')
      .then(setFavorites)
      .catch(() => setFavorites([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold flex items-center gap-2">
        <Heart className="h-8 w-8 text-primary" />
        Saved Properties
      </h1>

      {loading ? (
        <div className="mt-8 text-muted-foreground">Loading...</div>
      ) : favorites.length === 0 ? (
        <div className="mt-16 text-center">
          <p className="text-muted-foreground">No saved properties yet.</p>
          <Button asChild className="mt-4">
            <Link href="/properties">Explore listings</Link>
          </Button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {favorites.map((f) => (
            <PropertyCard key={f.id} property={f.property} />
          ))}
        </div>
      )}
    </div>
  );
}
