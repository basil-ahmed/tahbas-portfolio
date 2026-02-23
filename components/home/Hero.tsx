'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const BOOK_CALL_URL = process.env.NEXT_PUBLIC_BOOK_CALL_URL || '/contact';
const isExternalBookCall = BOOK_CALL_URL.startsWith('http');

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-muted/20">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <motion.div
          className="mx-auto max-w-3xl text-center"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Full-stack builds & AI automations — shipped with speed and business clarity.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground sm:text-xl">
            UAE-based, NYU alumni. We combine strong execution with strategy — so you get products that ship on time and deliver measurable impact.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <a
                href={BOOK_CALL_URL}
                {...(isExternalBookCall && { target: '_blank', rel: 'noopener noreferrer' })}
              >
                Book a Call
              </a>
            </Button>
            <Button asChild variant="secondary" size="lg" className="w-full sm:w-auto">
              <Link href="/work">
                <span className="inline-flex items-center gap-2 whitespace-nowrap">
                  View Work
                  <ArrowRight />
                </span>
              </Link>
            </Button>
          </div>
        </motion.div>

        {/* Social proof strip */}
        <motion.div
          className="mt-20 rounded-2xl border border-border bg-card/50 px-6 py-8 sm:px-10 sm:py-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Trusted by founders and operators across UAE & GCC
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6 sm:gap-x-16">
            {[
              { value: '50+', label: 'Projects delivered' },
              { value: '95%', label: 'On-time delivery' },
              { value: '24–48h', label: 'Response time' },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <span className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  {stat.value}
                </span>
                <span className="mt-0.5 text-sm text-muted-foreground">{stat.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
