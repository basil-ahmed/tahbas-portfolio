'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Compass, Layout, Rocket, Zap, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

const steps = [
  { name: 'Discover', icon: Compass, description: 'Goals, users, ROI' },
  { name: 'Build', icon: Layout, description: 'Weekly demos, quality gates' },
  { name: 'Launch', icon: Rocket, description: 'Performance, security' },
  { name: 'Iterate', icon: RefreshCw, description: 'Analytics, improvements' },
];

export function ProcessPreview() {
  return (
    <section className="border-b border-border py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground">How we work</h2>
            <p className="mt-2 text-muted-foreground">
              Structured delivery so you always know where we are and what comes next.
            </p>
          </div>
          <Button asChild variant="outline" className="shrink-0">
            <Link href="/process">
              <span className="inline-flex items-center gap-2 whitespace-nowrap">
                Full process
                <ArrowRight />
              </span>
            </Link>
          </Button>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <motion.div
              key={step.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex flex-col items-start"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                <step.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-3 font-semibold text-foreground">{step.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
