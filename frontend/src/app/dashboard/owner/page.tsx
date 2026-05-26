'use client';

import { useEffect, useState } from 'react';
import type { Property } from '@nestfinder/shared';
import { api, buildQuery } from '@/lib/api';
import { useAuthStore } from '@/stores/auth-store';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatPrice } from '@/lib/utils';
import Link from 'next/link';
import { UserRole } from '@nestfinder/shared';
import { useRouter } from 'next/navigation';

export default function OwnerDashboardPage() {
  const { user } = useAuthStore();
  const router = useRouter();
  const [properties, setProperties] = useState<Property[]>([]);

  useEffect(() => {
    if (user && user.role !== UserRole.OWNER && user.role !== UserRole.ADMIN) {
      router.push('/login');
      return;
    }
    if (user) {
      api<{ data: Property[]; meta: unknown }>(
        `/properties${buildQuery({ ownerId: user.id, limit: 50 })}`
      )
        .then((res) => setProperties(res.data ?? []))
        .catch(() => setProperties([]));
    }
  }, [user, router]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Owner Dashboard</h1>
        <Button asChild>
          <Link href="/properties">+ Add listing (via API)</Link>
        </Button>
      </div>

      <div className="grid gap-4">
        {properties.length === 0 ? (
          <p className="text-muted-foreground">No listings yet.</p>
        ) : (
          properties.map((p) => (
            <Card key={p.id}>
              <CardContent className="p-5 flex justify-between items-center">
                <div>
                  <h3 className="font-semibold">{p.title}</h3>
                  <p className="text-sm text-muted-foreground">{p.city} · {formatPrice(p.price)}/mo</p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge
                    variant={
                      p.verificationStatus === 'Approved'
                        ? 'success'
                        : p.verificationStatus === 'Rejected'
                          ? 'destructive'
                          : 'secondary'
                    }
                  >
                    {p.verificationStatus}
                  </Badge>
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/properties/${p.id}`}>View</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
