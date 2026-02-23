import { Metadata } from 'next';
import { faqs } from '@/content/faqs';
import { Compass, FileCheck, Layout, Rocket, RefreshCw } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Process',
  description: 'How we deliver: Discovery, scope & plan, build, launch, iterate. Project-based and retainer engagement models.',
};

const steps = [
  {
    name: 'Discovery',
    icon: Compass,
    description: 'We align on goals, users, and ROI. We ask the questions that clarify scope and success criteria so we don\'t build the wrong thing.',
  },
  {
    name: 'Scope & plan',
    icon: FileCheck,
    description: 'Milestones, stack choices, and a clear timeline. You get a written plan and regular check-ins so there are no surprises.',
  },
  {
    name: 'Build',
    icon: Layout,
    description: 'Weekly demos and quality gates. We ship in phases so you can give feedback early and we can adjust without redoing work.',
  },
  {
    name: 'Launch',
    icon: Rocket,
    description: 'Performance and security checklist, deployment, and handover. We document what we build so your team or the next agency can maintain it.',
  },
  {
    name: 'Iterate',
    icon: RefreshCw,
    description: 'Analytics, monitoring, and improvements. We can agree on a support window or retainer for ongoing work.',
  },
];

const engagementModels = [
  {
    name: 'Project-based',
    description: 'Fixed scope and timeline. Best for MVPs, one-off automations, or defined deliverables. We quote after discovery.',
  },
  {
    name: 'Retainer',
    description: 'Ongoing capacity for support, iterations, or multiple small projects. We agree on hours and priorities each month.',
  },
];

export default function ProcessPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-14">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">Process</h1>
        <p className="mt-2 text-muted-foreground">
          Structured delivery so you always know where we are and what comes next.
        </p>
      </header>

      <section className="mb-14">
        <h2 className="text-xl font-semibold text-foreground mb-8">Delivery steps</h2>
        <div className="space-y-8">
          {steps.map((step, i) => (
            <div key={step.name} className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                <step.icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{step.name}</h3>
                <p className="mt-1 text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-14">
        <h2 className="text-xl font-semibold text-foreground mb-6">Engagement models</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {engagementModels.map((model) => (
            <div
              key={model.name}
              className="rounded-xl border border-border bg-card p-6"
            >
              <h3 className="font-semibold text-foreground">{model.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{model.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-foreground mb-6">FAQs</h2>
        <dl className="space-y-6">
          {faqs.map((faq) => (
            <div key={faq.id}>
              <dt className="font-medium text-foreground">{faq.question}</dt>
              <dd className="mt-2 text-sm text-muted-foreground">{faq.answer}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
