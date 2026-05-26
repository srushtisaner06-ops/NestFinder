'use client';

import { useEffect, useRef, useCallback } from 'react';
import { PropertyCard } from '@/components/property/property-card';
import { PropertyFilters } from '@/components/property/property-filters';
import { PropertySkeleton } from '@/components/property/property-skeleton';
import { usePropertyStore } from '@/stores/property-store';
import { Button } from '@/components/ui/button';

export default function PropertiesPage() {
  const { properties, isLoading, hasMore, fetchProperties, loadMore, meta } =
    usePropertyStore();
  const observerRef = useRef<IntersectionObserver | null>(null);
  const loadMoreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchProperties(true);
  }, [fetchProperties]);

  const handleObserver = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      if (entries[0]?.isIntersecting && hasMore && !isLoading) {
        loadMore();
      }
    },
    [hasMore, isLoading, loadMore]
  );

  useEffect(() => {
    if (observerRef.current) observerRef.current.disconnect();
    observerRef.current = new IntersectionObserver(handleObserver, { threshold: 0.1 });
    if (loadMoreRef.current) observerRef.current.observe(loadMoreRef.current);
    return () => observerRef.current?.disconnect();
  }, [handleObserver]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Explore Properties</h1>
        <p className="text-muted-foreground mt-1">
          {meta ? `${meta.total} listings found` : 'Discover your next home'}
        </p>
      </div>

      <div className="grid lg:grid-cols-[280px_1fr] gap-8">
        <PropertyFilters />
        <div>
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {isLoading && properties.length === 0
              ? Array.from({ length: 6 }).map((_, i) => <PropertySkeleton key={i} />)
              : properties.map((p) => <PropertyCard key={p.id} property={p} />)}
          </div>

          {properties.length === 0 && !isLoading && (
            <div className="text-center py-16 text-muted-foreground">
              No properties match your filters. Try adjusting your search.
            </div>
          )}

          <div ref={loadMoreRef} className="py-8 flex justify-center">
            {isLoading && properties.length > 0 && (
              <Button variant="outline" disabled>
                Loading more...
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
