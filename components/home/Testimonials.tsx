'use client';

import { motion } from 'framer-motion';
import { testimonials } from '@/content/testimonials';
import { Card, CardContent } from '@/components/ui/card';

export function Testimonials() {
  return (
    <section className="border-b border-border bg-muted/20 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-semibold tracking-tight text-foreground">What clients say</h2>
        <p className="mt-2 text-muted-foreground">
          We focus on delivery and communication — so projects ship on time and expectations stay aligned.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <Card className="h-full">
                <CardContent className="p-6">
                  <p className="text-foreground/90">&ldquo;{t.quote}&rdquo;</p>
                  <p className="mt-4 text-sm font-medium text-foreground">{t.author}</p>
                  <p className="text-xs text-muted-foreground">
                    {t.role}, {t.company}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
