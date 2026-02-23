'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { services } from '@/content/services';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export function ServicesOverview() {
  return (
    <section className="border-b border-border bg-muted/20 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground">What we do</h2>
            <p className="mt-2 text-muted-foreground">
              From MVP to production, and from workflows to strategy — we focus on delivery and impact.
            </p>
          </div>
          <Button asChild variant="outline" className="shrink-0">
            <Link href="/services">
              <span className="inline-flex items-center gap-2 whitespace-nowrap">
                All services
                <ArrowRight />
              </span>
            </Link>
          </Button>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 5).map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <Card className="h-full">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-foreground">{service.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{service.description}</p>
                  <p className="mt-3 text-xs text-muted-foreground">Typical timeline: {service.typicalTimeline}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
