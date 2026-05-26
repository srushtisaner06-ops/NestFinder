'use client';

import dynamic from 'next/dynamic';

interface PropertyMapProps {
  latitude: number;
  longitude: number;
  title?: string;
  className?: string;
}

const MapInner = dynamic(() => import('./map-inner'), {
  ssr: false,
  loading: () => (
    <div className="h-full min-h-[300px] rounded-xl bg-muted animate-pulse flex items-center justify-center text-muted-foreground">
      Loading map...
    </div>
  ),
});

export function PropertyMap(props: PropertyMapProps) {
  return <MapInner {...props} />;
}
