'use client';

import { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { X, Sparkles } from 'lucide-react';
import { Amenity, BHKType, BHK_TYPES } from '@nestfinder/shared';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { api } from '@/lib/api';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

interface QuizModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function QuizModal({ open, onOpenChange }: QuizModalProps) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    budgetMin: 15000,
    budgetMax: 50000,
    preferredCity: 'Bangalore',
    bhkType: BHKType.BHK_2,
    amenities: [] as Amenity[],
    lifestyle: ['work-from-home'] as string[],
    commuteNeeds: 'Near metro',
    petFriendly: false,
  });

  const steps = ['Budget', 'Location', 'Preferences', 'Lifestyle'];

  const submit = async () => {
    setLoading(true);
    try {
      await api('/ai/quiz', {
        method: 'POST',
        body: JSON.stringify({
          budget: { min: form.budgetMin, max: form.budgetMax },
          preferredCity: form.preferredCity,
          bhkType: form.bhkType,
          amenities: form.amenities,
          lifestyle: form.lifestyle,
          commuteNeeds: form.commuteNeeds,
          petFriendly: form.petFriendly,
        }),
      });
      toast.success('Recommendations ready!');
      onOpenChange(false);
      router.push('/ai-recommendations');
    } catch {
      toast.info('Using demo mode — view recommendations');
      onOpenChange(false);
      router.push('/ai-recommendations');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 z-50" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-xl border bg-card p-6 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <Dialog.Title className="flex items-center gap-2 font-semibold text-lg">
              <Sparkles className="h-5 w-5 text-primary" />
              AI Property Quiz
            </Dialog.Title>
            <Dialog.Close asChild>
              <button aria-label="Close"><X className="h-5 w-5" /></button>
            </Dialog.Close>
          </div>

          <div className="flex gap-1 mb-6">
            {steps.map((s, i) => (
              <div
                key={s}
                className={`h-1 flex-1 rounded ${i <= step ? 'bg-primary' : 'bg-muted'}`}
              />
            ))}
          </div>

          {step === 0 && (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">What is your monthly budget?</p>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm">Min (₹)</label>
                  <Input
                    type="number"
                    value={form.budgetMin}
                    onChange={(e) => setForm({ ...form, budgetMin: Number(e.target.value) })}
                  />
                </div>
                <div>
                  <label className="text-sm">Max (₹)</label>
                  <Input
                    type="number"
                    value={form.budgetMax}
                    onChange={(e) => setForm({ ...form, budgetMax: Number(e.target.value) })}
                  />
                </div>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">Preferred city?</p>
              <Input
                value={form.preferredCity}
                onChange={(e) => setForm({ ...form, preferredCity: e.target.value })}
                placeholder="Bangalore"
              />
              <div>
                <label className="text-sm">BHK type</label>
                <select
                  className="mt-1 flex h-10 w-full rounded-md border px-3 text-sm"
                  value={form.bhkType}
                  onChange={(e) => setForm({ ...form, bhkType: e.target.value as BHKType })}
                >
                  {BHK_TYPES.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">Must-have amenities</p>
              <div className="flex flex-wrap gap-2">
                {Object.values(Amenity).map((a) => (
                  <button
                    key={a}
                    type="button"
                    className={`text-xs rounded-full border px-3 py-1 ${
                      form.amenities.includes(a) ? 'bg-primary text-primary-foreground' : ''
                    }`}
                    onClick={() => {
                      const amenities = form.amenities.includes(a)
                        ? form.amenities.filter((x) => x !== a)
                        : [...form.amenities, a];
                      setForm({ ...form, amenities });
                    }}
                  >
                    {a}
                  </button>
                ))}
              </div>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.petFriendly}
                  onChange={(e) => setForm({ ...form, petFriendly: e.target.checked })}
                />
                Pet friendly required
              </label>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">Work commute needs?</p>
              <Input
                value={form.commuteNeeds}
                onChange={(e) => setForm({ ...form, commuteNeeds: e.target.value })}
                placeholder="Near metro, IT park..."
              />
            </div>
          )}

          <div className="flex justify-between mt-6">
            <Button
              variant="outline"
              disabled={step === 0}
              onClick={() => setStep((s) => s - 1)}
            >
              Back
            </Button>
            {step < steps.length - 1 ? (
              <Button onClick={() => setStep((s) => s + 1)}>Next</Button>
            ) : (
              <Button onClick={submit} disabled={loading}>
                {loading ? 'Finding matches...' : 'Get recommendations'}
              </Button>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
