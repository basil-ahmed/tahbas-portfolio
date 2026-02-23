import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Metadata } from 'next';
import { ArrowLeft, ArrowRight, ExternalLink, Github } from 'lucide-react';
import { getProjectBySlug, projects } from '@/content/projects';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const BOOK_CALL_URL = process.env.NEXT_PUBLIC_BOOK_CALL_URL || '/contact';
const isExternalBookCall = BOOK_CALL_URL.startsWith('http');

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: 'Project' };
  return {
    title: project.title,
    description: project.summary,
    openGraph: { title: project.title, description: project.summary },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const nextProject = currentIndex >= 0 && currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/work"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-8"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Work
      </Link>

      <header className="mb-10">
        <div className="flex flex-wrap gap-2">
          {project.categoryTags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">{project.summary}</p>
        <div className="mt-4 flex flex-wrap gap-4">
          {project.githubUrl && (
            <Button variant="outline" size="sm" asChild>
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <span className="inline-flex items-center gap-2 whitespace-nowrap">
                  <Github className="h-4 w-4 shrink-0" /> GitHub
                </span>
              </a>
            </Button>
          )}
          {project.demoUrl && (
            <Button variant="outline" size="sm" asChild>
              <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                <span className="inline-flex items-center gap-2 whitespace-nowrap">
                  <ExternalLink className="h-4 w-4 shrink-0" /> Live Demo
                </span>
              </a>
            </Button>
          )}
        </div>
      </header>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <section className="mb-10">
          <h2 className="text-xl font-semibold text-foreground">Problem</h2>
          <p className="mt-2 text-muted-foreground">{project.problem}</p>
        </section>
        <section className="mb-10">
          <h2 className="text-xl font-semibold text-foreground">Approach</h2>
          <p className="mt-2 text-muted-foreground">{project.approach}</p>
        </section>
        <section className="mb-10">
          <h2 className="text-xl font-semibold text-foreground">Solution</h2>
          <p className="mt-2 text-muted-foreground">{project.solution}</p>
        </section>

        {project.impactMetrics.length > 0 && (
          <section className="mb-10">
            <h2 className="text-xl font-semibold text-foreground">Impact</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-3">
              {project.impactMetrics.map((m) => (
                <li key={m.label} className="rounded-lg border border-border bg-card p-4">
                  <span className="block text-2xl font-semibold text-accent">{m.value}</span>
                  <span className="text-sm text-muted-foreground">{m.label}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="mb-10">
          <h2 className="text-xl font-semibold text-foreground">Tech Stack</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <Badge key={tech} variant="outline">
                {tech}
              </Badge>
            ))}
          </div>
        </section>

        {project.images.length > 0 && (
          <section className="mb-10">
            <h2 className="text-xl font-semibold text-foreground mb-4">Screenshots</h2>
            <div className="space-y-4">
              {project.images.map((src, i) => (
                <div key={i} className="relative aspect-video w-full overflow-hidden rounded-lg border border-border bg-muted">
                  <Image
                    src={src}
                    alt={`Screenshot ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 896px) 100vw, 896px"
                    unoptimized
                  />
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      <section className="mt-14 rounded-xl border border-border bg-muted/30 p-6 text-center">
        <p className="font-medium text-foreground">Want something similar?</p>
        <p className="mt-1 text-sm text-muted-foreground">We can help you ship a similar product or automation.</p>
        <Button asChild className="mt-4">
          <a
            href={BOOK_CALL_URL}
            {...(isExternalBookCall && { target: '_blank', rel: 'noopener noreferrer' })}
          >
            Contact us
          </a>
        </Button>
      </section>

      <nav className="mt-12 flex items-center justify-between border-t border-border pt-8">
        {prevProject ? (
          <Link
            href={`/work/${prevProject.slug}`}
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> {prevProject.title}
          </Link>
        ) : (
          <span />
        )}
        {nextProject ? (
          <Link
            href={`/work/${nextProject.slug}`}
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          >
            {nextProject.title} <ArrowRight className="h-4 w-4" />
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </div>
  );
}
