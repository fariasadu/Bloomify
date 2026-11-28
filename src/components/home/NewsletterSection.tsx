import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !cleaned.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <div className="rounded-xl border border-outline-variant/70 bg-blush-pink px-6 py-10 text-center sm:px-12 sm:py-14">
        <div className="mx-auto max-w-xl space-y-4">
          <p className="text-xs font-medium text-primary">Letters from the Atelier</p>
          <h2 className="font-serif text-[26px] font-semibold text-charcoal sm:text-[34px]">
            Seasonal Blooms &amp; Occasion Reminders
          </h2>
          <p className="text-sm leading-relaxed text-on-surface-variant">
            Receive quiet notes when fresh peonies arrive in Dhaka, plus early access to
            Pohela Falgun, Eid, and Valentine’s collections.
          </p>

          {subscribed ? (
            <div className="mx-auto mt-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-secondary shadow-xs">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>Thank you for joining Bloomify’s journal.</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row sm:items-start"
            >
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                aria-label="Email address for Bloomify newsletter"
                leftIcon={<Mail className="h-4 w-4" />}
                errorText={error}
              />
              <Button type="submit" size="md" className="sm:shrink-0">
                Subscribe
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
