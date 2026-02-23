'use client';

import { motion } from 'framer-motion';

const BOOK_CALL_URL = process.env.NEXT_PUBLIC_BOOK_CALL_URL || '/contact';
const isExternalBookCall = BOOK_CALL_URL.startsWith('http');

export function FinalCTA() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Ready to ship something that works?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Tell us about your project. We reply within 24–48 hours and will suggest next steps — no commitment.
          </p>
          <div className="mt-8">
            <a
              href={BOOK_CALL_URL}
              {...(isExternalBookCall && { target: '_blank', rel: 'noopener noreferrer' })}
              className="inline-flex h-12 items-center justify-center rounded-xl bg-accent px-8 text-base font-medium text-accent-foreground shadow-sm hover:bg-accent/90 hover:shadow transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98]"
            >
              Book a Call
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
