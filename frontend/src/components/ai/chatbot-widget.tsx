'use client';

import { useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { api } from '@/lib/api';
import { toast } from 'sonner';

interface ChatbotWidgetProps {
  propertyId: string;
  propertyTitle: string;
}

export function ChatbotWidget({ propertyId, propertyTitle }: ChatbotWidgetProps) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([
    {
      role: 'assistant',
      content: `Hi! Ask me anything about "${propertyTitle}".`,
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const send = async () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput('');
    setMessages((m) => [...m, { role: 'user', content: userMsg }]);
    setLoading(true);

    try {
      const res = await api<{ reply: string }>('/ai/chat', {
        method: 'POST',
        body: JSON.stringify({ propertyId, message: userMsg }),
      });
      setMessages((m) => [...m, { role: 'assistant', content: res.reply }]);
    } catch {
      const mockReply = getMockReply(userMsg);
      setMessages((m) => [...m, { role: 'assistant', content: mockReply }]);
      toast.info('Demo mode: using mock responses');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Button
        className="fixed bottom-6 right-6 z-40 h-14 w-14 rounded-full shadow-lg"
        size="icon"
        onClick={() => setOpen(!open)}
        aria-label="Open property assistant"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </Button>

      {open && (
        <div className="fixed bottom-24 right-6 z-40 w-[360px] max-w-[calc(100vw-2rem)] rounded-xl border bg-card shadow-2xl flex flex-col max-h-[480px]">
          <div className="p-4 border-b font-semibold text-sm">Property Assistant</div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[200px]">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`text-sm rounded-lg px-3 py-2 max-w-[85%] ${
                  m.role === 'user'
                    ? 'ml-auto bg-primary text-primary-foreground'
                    : 'bg-muted'
                }`}
              >
                {m.content}
              </div>
            ))}
            {loading && (
              <div className="text-sm text-muted-foreground animate-pulse">Thinking...</div>
            )}
          </div>
          <div className="p-3 border-t flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about parking, pets..."
              onKeyDown={(e) => e.key === 'Enter' && send()}
            />
            <Button size="icon" onClick={send} disabled={loading}>
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </>
  );
}

function getMockReply(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes('parking')) return 'Yes, parking is available at this property.';
  if (lower.includes('pet')) return 'Please check the listing — pet policy varies.';
  if (lower.includes('metro')) return 'The nearest metro is approximately 0.8 km away.';
  if (lower.includes('student')) return 'This area is popular with students due to good connectivity.';
  return 'I can help with parking, pets, commute, and amenities. Try asking specifically!';
}
