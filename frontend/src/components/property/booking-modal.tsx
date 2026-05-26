'use client';

import * as Dialog from '@radix-ui/react-dialog';
import { useState } from 'react';
import { X, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { api } from '@/lib/api';
import { toast } from 'sonner';

interface BookingModalProps {
  propertyId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function BookingModal({ propertyId, open, onOpenChange }: BookingModalProps) {
  const [visitDate, setVisitDate] = useState('');
  const [visitTime, setVisitTime] = useState('10:00 AM');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!visitDate) {
      toast.error('Please select a visit date');
      return;
    }
    setLoading(true);
    try {
      await api('/bookings', {
        method: 'POST',
        body: JSON.stringify({ propertyId, visitDate, visitTime, notes }),
      });
      toast.success('Visit scheduled successfully!');
      onOpenChange(false);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Booking failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 z-50" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-xl border bg-card p-6 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <Dialog.Title className="flex items-center gap-2 font-semibold">
              <Calendar className="h-5 w-5 text-primary" />
              Schedule a Visit
            </Dialog.Title>
            <Dialog.Close asChild>
              <button aria-label="Close"><X className="h-5 w-5" /></button>
            </Dialog.Close>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">Visit date</label>
              <Input
                type="date"
                value={visitDate}
                onChange={(e) => setVisitDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Preferred time</label>
              <select
                className="mt-1 flex h-10 w-full rounded-md border px-3 text-sm"
                value={visitTime}
                onChange={(e) => setVisitTime(e.target.value)}
              >
                {['10:00 AM', '12:00 PM', '2:00 PM', '4:00 PM', '6:00 PM'].map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium">Notes (optional)</label>
              <Input
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Any special requests..."
                className="mt-1"
              />
            </div>
          </div>

          <Button className="w-full mt-6" onClick={submit} disabled={loading}>
            {loading ? 'Scheduling...' : 'Confirm booking'}
          </Button>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
