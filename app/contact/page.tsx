import { Metadata } from 'next';
import { ContactForm } from '@/components/contact/ContactForm';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Tahbas. We reply within 24–48 hours. UAE-based full-stack and AI automation.',
};

const BOOK_CALL_URL = process.env.NEXT_PUBLIC_BOOK_CALL_URL || '/contact';
const isExternalBookCall = BOOK_CALL_URL.startsWith('http');

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-10">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">Contact</h1>
        <p className="mt-2 text-muted-foreground">
          Have a project in mind? Send us a message or book a call. We reply within 24–48 hours.
        </p>
      </header>

      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <ContactForm />
        </div>
        <div className="space-y-6">
          <div className="rounded-xl border border-border bg-muted/30 p-6">
            <h2 className="font-semibold text-foreground">Book a call</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Prefer to talk? Book a short intro call and we&apos;ll align on your needs and next steps.
            </p>
            <a
              href={BOOK_CALL_URL}
              {...(isExternalBookCall && { target: '_blank', rel: 'noopener noreferrer' })}
              className="mt-4 inline-flex h-11 items-center justify-center rounded-lg bg-accent px-5 text-sm font-medium text-accent-foreground shadow-sm hover:bg-accent/90 hover:shadow transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Book a Call
            </a>
          </div>
          <div className="rounded-xl border border-border bg-muted/30 p-6">
            <h2 className="font-semibold text-foreground">Location</h2>
            <p className="mt-1 text-sm text-muted-foreground">UAE. We work with clients in the GCC and globally.</p>
          </div>
          <p className="text-sm text-muted-foreground">
            Response expectations: we reply within 24–48 hours on business days.
          </p>
        </div>
      </div>
    </div>
  );
}
