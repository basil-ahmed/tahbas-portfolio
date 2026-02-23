'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { getFeaturedProjects } from '@/content/projects';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const projects = getFeaturedProjects();

export function FeaturedProjects() {
  return (
    <section className="border-b border-border py-16 sm:py-24" id="work-preview">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground">Featured work</h2>
            <p className="mt-2 text-muted-foreground">
              A selection of full-stack and AI automation projects we&apos;ve shipped.
            </p>
          </div>
          <Button asChild variant="outline" className="shrink-0">
            <Link href="/work">
              <span className="inline-flex items-center gap-2 whitespace-nowrap">
                View all
                <ArrowRight />
              </span>
            </Link>
          </Button>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 6).map((project, i) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <Link href={`/work/${project.slug}`}>
                <Card className="h-full overflow-hidden transition-shadow hover:shadow-md">
                  <div className="relative aspect-video w-full bg-muted">
                    {project.images[0] ? (
                      <Image
                        src={project.images[0]}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        unoptimized
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-muted-foreground text-sm">
                        Project
                      </div>
                    )}
                  </div>
                  <CardContent className="p-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.categoryTags.slice(0, 2).map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <h3 className="mt-2 font-semibold text-foreground">{project.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{project.summary}</p>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
