'use client';

import { useEffect, useState } from 'react';
import type { Property } from '@nestfinder/shared';
import { VerificationStatus } from '@nestfinder/shared';
import { api } from '@/lib/api';
import { useAuthStore } from '@/stores/auth-store';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { formatPrice } from '@/lib/utils';
import { UserRole } from '@nestfinder/shared';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Shield } from 'lucide-react';

export default function AdminDashboardPage() {
  const { user } = useAuthStore();
  const router = useRouter();
  const [pending, setPending] = useState<Property[]>([]);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProperties: 0,
    pendingVerifications: 0,
    totalBookings: 0,
  });

  useEffect(() => {
    if (user && user.role !== UserRole.ADMIN) {
      router.push('/login');
      return;
    }
    api<{ data: Property[] }>('/admin/pending')
      .then((res) => setPending(res.data ?? []))
      .catch(() => setPending([]));
    api<typeof stats>('/admin/stats')
      .then(setStats)
      .catch(() => {});
  }, [user, router]);

  const verify = async (propertyId: string, status: VerificationStatus) => {
    try {
      await api('/admin/verify', {
        method: 'PATCH',
        body: JSON.stringify({ propertyId, status }),
      });
      setPending((p) => p.filter((x) => x.id !== propertyId));
      toast.success(`Property ${status.toLowerCase()}`);
    } catch {
      toast.error('Verification failed');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold flex items-center gap-2 mb-8">
        <Shield className="h-8 w-8 text-primary" />
        Admin Dashboard
      </h1>

      <div className="grid sm:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Users', value: stats.totalUsers },
          { label: 'Properties', value: stats.totalProperties },
          { label: 'Pending', value: stats.pendingVerifications },
          { label: 'Bookings', value: stats.totalBookings },
        ].map(({ label, value }) => (
          <Card key={label}>
            <CardContent className="p-5">
              <p className="text-sm text-muted-foreground">{label}</p>
              <p className="text-2xl font-bold">{value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <h2 className="text-xl font-semibold mb-4">Pending verifications</h2>
      <div className="grid gap-4">
        {pending.length === 0 ? (
          <p className="text-muted-foreground">No pending listings.</p>
        ) : (
          pending.map((p) => (
            <Card key={p.id}>
              <CardContent className="p-5 flex flex-col sm:flex-row justify-between gap-4">
                <div>
                  <h3 className="font-semibold">{p.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {p.city} · {formatPrice(p.price)}/mo
                  </p>
                  <Badge className="mt-2">{p.propertyType}</Badge>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    onClick={() => verify(p.id, VerificationStatus.APPROVED)}
                  >
                    Approve
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => verify(p.id, VerificationStatus.REJECTED)}
                  >
                    Reject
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
