'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import type { Project, ProjectCategory } from '@/content/projects';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const CATEGORIES: ProjectCategory[] = ['Full-Stack', 'AI Automation', 'Data', 'Integrations'];
const SORT_OPTIONS = ['Featured', 'Most Recent'] as const;

interface WorkClientProps {
  projects: Project[];
}

export function WorkClient({ projects: initialProjects }: WorkClientProps) {
  const [category, setCategory] = useState<ProjectCategory | 'All'>('All');
  const [sort, setSort] = useState<'Featured' | 'Most Recent'>('Featured');

  const filteredAndSorted = useMemo(() => {
    let list = category === 'All' ? initialProjects : initialProjects.filter((p) => p.categoryTags.includes(category));
    if (sort === 'Featured') {
      list = [...list].filter((p) => p.featured).concat(list.filter((p) => !p.featured));
    } else {
      list = [...list].sort((a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime());
    }
    return list;
  }, [initialProjects, category, sort]);

  return (
    <>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          <Button
            variant={category === 'All' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setCategory('All')}
          >
            All
          </Button>
          {CATEGORIES.map((cat) => (
            <Button
              key={cat}
              variant={category === cat ? 'default' : 'outline'}
              size="sm"
              onClick={() => setCategory(cat)}
            >
              {cat}
            </Button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Sort:</span>
          {SORT_OPTIONS.map((opt) => (
            <Button
              key={opt}
              variant={sort === opt ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setSort(opt)}
            >
              {opt}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filteredAndSorted.map((project, i) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="h-full overflow-hidden transition-shadow hover:shadow-md">
                <Link href={`/work/${project.slug}`} className="block">
                  <div className="relative aspect-video w-full bg-muted">
                    <Image
                      src={project.images[0] || '/images/placeholder.svg'}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      unoptimized
                    />
                  </div>
                </Link>
                <CardContent className="p-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.categoryTags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <Link href={`/work/${project.slug}`}>
                    <h2 className="mt-2 font-semibold text-foreground hover:text-accent transition-colors">
                      {project.title}
                    </h2>
                  </Link>
                  <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{project.summary}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
                        aria-label="GitHub"
                      >
                        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                          <Github className="h-3.5 w-3.5 shrink-0" /> GitHub
                        </span>
                      </a>
                    )}
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
                        aria-label="Live demo"
                      >
                        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                          <ExternalLink className="h-3.5 w-3.5 shrink-0" /> Demo
                        </span>
                      </a>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}
