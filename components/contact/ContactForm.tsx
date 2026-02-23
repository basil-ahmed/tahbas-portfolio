'use client';

import React, { useState } from 'react';
import { submitContact } from '@/lib/contact';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

const MAILTO_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'hello@tahbas.com';

export function ContactForm() {
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setStatus(null);
    const form = e.currentTarget;
    const formData = new FormData(form);
    const result = await submitContact(formData);
    setStatus(result);
    setPending(false);
    if (result.ok) form.reset();
  }

  const showMailto = status && !status.ok && status.message === 'MAILTO_FALLBACK';

  return (
    <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
      <h2 className="text-xl font-semibold text-foreground">Send us a message</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        We reply within 24–48 hours.
      </p>

      {status && (
        <div
          role="alert"
          className={`mt-4 rounded-md px-3 py-2 text-sm ${
            status.ok ? 'bg-accent/10 text-accent' : 'bg-destructive/15 text-destructive'
          }`}
        >
          {status.ok ? status.message : showMailto ? 'Form not configured. Please email us directly (link below).' : status.message}
        </div>
      )}

      {showMailto && (
        <p className="mt-2 text-sm">
          <a href={`mailto:${MAILTO_EMAIL}`} className="text-accent hover:underline">
            {MAILTO_EMAIL}
          </a>
        </p>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <Label htmlFor="name">Name *</Label>
          <Input id="name" name="name" required placeholder="Your name" className="mt-1.5" />
        </div>
        <div>
          <Label htmlFor="email">Email *</Label>
          <Input id="email" name="email" type="email" required placeholder="you@company.com" className="mt-1.5" />
        </div>
        <div>
          <Label htmlFor="company">Company</Label>
          <Input id="company" name="company" placeholder="Company (optional)" className="mt-1.5" />
        </div>
        <div>
          <Label htmlFor="budget">Budget range</Label>
          <Input id="budget" name="budget" placeholder="e.g. AED 50k–100k (optional)" className="mt-1.5" />
        </div>
        <div>
          <Label htmlFor="message">Message *</Label>
          <Textarea id="message" name="message" required placeholder="Tell us about your project..." className="mt-1.5 min-h-[120px]" />
        </div>
        <Button type="submit" disabled={pending}>
          {pending ? 'Sending…' : 'Send message'}
        </Button>
      </form>
    </div>
  );
}
