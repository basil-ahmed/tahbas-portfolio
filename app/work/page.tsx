import { Metadata } from 'next';
import { WorkClient } from '@/components/work/WorkClient';
import { projects } from '@/content/projects';

export const metadata: Metadata = {
  title: 'Work',
  description: 'Full-stack and AI automation projects we\'ve shipped for clients in the UAE, GCC, and globally.',
};

export default function WorkPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">Work</h1>
        <p className="mt-2 text-muted-foreground">
          Full-stack applications, AI automations, and internal tools — filter by category or sort by featured and recent.
        </p>
      </div>
      <WorkClient projects={projects} />
    </div>
  );
}
