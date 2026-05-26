'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Heart, MapPin, BedDouble, Bath } from 'lucide-react';
import type { Property } from '@nestfinder/shared';
import { VerificationStatus } from '@nestfinder/shared';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatPrice } from '@/lib/utils';
import { api } from '@/lib/api';
import { toast } from 'sonner';
import { useAuthStore } from '@/stores/auth-store';

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  const { user } = useAuthStore();

  const handleFavorite = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please sign in to save properties');
      return;
    }
    try {
      await api('/favorites', {
        method: 'POST',
        body: JSON.stringify({ propertyId: property.id }),
      });
      toast.success('Saved to favorites');
    } catch {
      toast.error('Could not save property');
    }
  };

  return (
    <Link href={`/properties/${property.id}`} className="group block animate-fade-in">
      <Card className="overflow-hidden transition-shadow hover:shadow-lg">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={property.images[0] ?? '/placeholder.jpg'}
            alt={property.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          {property.verificationStatus === VerificationStatus.APPROVED && (
            <Badge variant="success" className="absolute top-3 left-3">
              Verified
            </Badge>
          )}
          <Button
            variant="secondary"
            size="icon"
            className="absolute top-3 right-3 h-8 w-8 rounded-full opacity-90"
            onClick={handleFavorite}
            aria-label="Save property"
          >
            <Heart className="h-4 w-4" />
          </Button>
        </div>
        <CardContent className="p-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold line-clamp-1 group-hover:text-primary transition-colors">
              {property.title}
            </h3>
            <p className="font-bold text-primary whitespace-nowrap">
              {formatPrice(property.price)}
              <span className="text-xs font-normal text-muted-foreground">/mo</span>
            </p>
          </div>
          <p className="flex items-center gap-1 mt-1 text-sm text-muted-foreground">
            <MapPin className="h-3.5 w-3.5" />
            {property.city}, {property.state}
          </p>
          <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <BedDouble className="h-3.5 w-3.5" />
              {property.bhkType}
            </span>
            <span className="flex items-center gap-1">
              <Bath className="h-3.5 w-3.5" />
              {property.bathrooms} bath
            </span>
            <span>{property.areaSqFt} sq ft</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
