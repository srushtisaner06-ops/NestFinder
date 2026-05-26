'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import type { Property, PropertyWithOwner } from '@nestfinder/shared';
import { api } from '@/lib/api';
import { MOCK_PROPERTIES } from '@/lib/mock-data';
import { ImageCarousel } from '@/components/property/image-carousel';
import { PropertyMap } from '@/components/map/property-map';
import { ChatbotWidget } from '@/components/ai/chatbot-widget';
import { BookingModal } from '@/components/property/booking-modal';
import { PropertyCard } from '@/components/property/property-card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatPrice } from '@/lib/utils';
import { Calendar, FileText, MapPin, PawPrint, Car } from 'lucide-react';
import { toast } from 'sonner';

export default function PropertyDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [property, setProperty] = useState<PropertyWithOwner | null>(null);
  const [similar, setSimilar] = useState<Property[]>([]);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const data = await api<PropertyWithOwner>(`/properties/${id}`);
        setProperty(data);
        const sim = await api<{ properties: Property[] }>('/ai/similar', {
          method: 'POST',
          body: JSON.stringify({ propertyId: id, limit: 3 }),
        });
        setSimilar(sim.properties);
      } catch {
        const mock = MOCK_PROPERTIES.find((p) => p.id === id) ?? MOCK_PROPERTIES[0];
        setProperty({
          ...mock,
          owner: {
            id: 'owner-1',
            name: 'Demo Owner',
            email: 'owner1@nestfinder.com',
            phone: '+91-9876543210',
            avatarUrl: null,
          },
        });
        setSimilar(MOCK_PROPERTIES.filter((p) => p.id !== mock.id));
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  const downloadAgreement = async () => {
    try {
      const res = await api<{ pdfUrl: string }>(`/properties/${id}/agreement`);
      const link = document.createElement('a');
      link.href = res.pdfUrl;
      link.download = 'rental-agreement.pdf';
      link.click();
      toast.success('Agreement downloaded');
    } catch {
      toast.error('Sign in to download agreement');
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 animate-pulse">
        <div className="aspect-[16/9] bg-muted rounded-xl" />
      </div>
    );
  }

  if (!property) return <div className="container py-16 text-center">Property not found</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <ImageCarousel images={property.images} alt={property.title} />

      <div className="grid lg:grid-cols-3 gap-8 mt-8">
        <div className="lg:col-span-2 space-y-6">
          <div>
            <div className="flex flex-wrap gap-2 mb-2">
              <Badge>{property.propertyType}</Badge>
              <Badge variant="secondary">{property.bhkType}</Badge>
              {property.verificationStatus === 'Approved' && (
                <Badge variant="success">Verified</Badge>
              )}
            </div>
            <h1 className="text-3xl font-bold">{property.title}</h1>
            <p className="flex items-center gap-1 mt-2 text-muted-foreground">
              <MapPin className="h-4 w-4" />
              {property.address}, {property.city}
            </p>
          </div>

          {property.aiSummary && (
            <div className="rounded-xl border bg-primary/5 p-4">
              <p className="text-sm font-medium text-primary">AI Summary</p>
              <p className="mt-1 text-sm">{property.aiSummary}</p>
            </div>
          )}

          <div>
            <h2 className="font-semibold text-lg mb-2">About this property</h2>
            <p className="text-muted-foreground leading-relaxed">{property.description}</p>
          </div>

          <div>
            <h2 className="font-semibold text-lg mb-3">Amenities</h2>
            <div className="flex flex-wrap gap-2">
              {property.amenities.map((a) => (
                <Badge key={a} variant="outline">{a}</Badge>
              ))}
            </div>
          </div>

          <div className="flex gap-4">
            {property.petFriendly && (
              <span className="flex items-center gap-1 text-sm">
                <PawPrint className="h-4 w-4" /> Pet friendly
              </span>
            )}
            {property.parkingAvailable && (
              <span className="flex items-center gap-1 text-sm">
                <Car className="h-4 w-4" /> Parking
              </span>
            )}
          </div>

          <PropertyMap
            latitude={property.latitude}
            longitude={property.longitude}
            title={property.title}
            className="h-[350px]"
          />
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border p-6 sticky top-20">
            <p className="text-3xl font-bold text-primary">
              {formatPrice(property.price)}
              <span className="text-sm font-normal text-muted-foreground">/month</span>
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              {property.areaSqFt} sq ft · {property.bathrooms} bathrooms · {property.furnishedStatus}
            </p>
            <div className="mt-4 space-y-2">
              <Button className="w-full" onClick={() => setBookingOpen(true)}>
                <Calendar className="h-4 w-4" />
                Schedule visit
              </Button>
              <Button variant="outline" className="w-full" onClick={downloadAgreement}>
                <FileText className="h-4 w-4" />
                Download agreement
              </Button>
            </div>
            {property.owner && (
              <div className="mt-6 pt-6 border-t">
                <p className="text-sm font-medium">Listed by</p>
                <p className="font-semibold">{property.owner.name}</p>
                <p className="text-sm text-muted-foreground">{property.owner.email}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {similar.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold mb-6">Similar properties</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {similar.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        </section>
      )}

      <ChatbotWidget propertyId={property.id} propertyTitle={property.title} />
      <BookingModal propertyId={property.id} open={bookingOpen} onOpenChange={setBookingOpen} />
    </div>
  );
}
