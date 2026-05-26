'use client';

import { useEffect, useState } from 'react';
import type { BookingWithProperty } from '@nestfinder/shared';
import { api } from '@/lib/api';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatPrice } from '@/lib/utils';
import { Calendar } from 'lucide-react';

export default function BookingsPage() {
  const [bookings, setBookings] = useState<BookingWithProperty[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api<BookingWithProperty[]>('/bookings')
      .then(setBookings)
      .catch(() => setBookings([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold flex items-center gap-2">
        <Calendar className="h-8 w-8 text-primary" />
        My Bookings
      </h1>

      {loading ? (
        <p className="mt-8 text-muted-foreground">Loading...</p>
      ) : bookings.length === 0 ? (
        <p className="mt-8 text-muted-foreground">No bookings yet. Schedule a property visit!</p>
      ) : (
        <div className="grid gap-4 mt-8 max-w-2xl">
          {bookings.map((b) => (
            <Card key={b.id}>
              <CardContent className="p-5 flex justify-between items-start">
                <div>
                  <h3 className="font-semibold">{b.property.title}</h3>
                  <p className="text-sm text-muted-foreground">{b.property.city}</p>
                  <p className="text-sm mt-2">
                    Visit: {b.visitDate} at {b.visitTime}
                  </p>
                  <p className="text-sm font-medium mt-1">{formatPrice(b.property.price)}/mo</p>
                </div>
                <Badge variant={b.status === 'Confirmed' ? 'success' : 'secondary'}>
                  {b.status}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
