import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About',
  description: 'UAE-based, NYU alumni. We build full-stack applications and AI automations with speed, clarity, and measurable outcomes.',
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-12">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">About</h1>
        <p className="mt-2 text-muted-foreground">
          Who we are and what we stand for.
        </p>
      </header>

      <div className="space-y-12">
        <section>
          <h2 className="text-xl font-semibold text-foreground">Our story</h2>
          <p className="mt-4 text-muted-foreground">
            We&apos;re a UAE-based duo and NYU alumni. We started building products and automations for ourselves, then for clients who wanted the same combination: engineering excellence, clear process, and business acumen. We don&apos;t do hype — we do delivery. Our focus is on full-stack applications and AI automations that ship on time and deliver measurable impact for founders, operators, and product teams in the UAE, GCC, and globally.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">Values</h2>
          <ul className="mt-4 space-y-3 text-muted-foreground">
            <li><strong className="text-foreground">Speed with quality.</strong> We move fast but we don&apos;t cut corners. Weekly demos and quality gates keep projects on track.</li>
            <li><strong className="text-foreground">Clarity.</strong> No jargon, no surprises. We communicate in plain language and align on scope and timeline upfront.</li>
            <li><strong className="text-foreground">Measurable outcomes.</strong> We care about ROI, not just features. We help you define success and track it.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">Skills snapshot</h2>
          <p className="mt-4 text-muted-foreground">
            We build with modern stacks: Next.js, TypeScript, React, Node.js, Python, and proven backends (PostgreSQL, Supabase, etc.). We integrate with Stripe, Resend, Slack, Zendesk, and common SaaS APIs. For AI, we use LLMs and automation pipelines where they add real value — with clear guardrails and human-in-the-loop when it matters. We also bring product thinking: we ask the right questions so the solution fits your business, not the other way around.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">Photo</h2>
          <div className="mt-4 aspect-video max-w-md rounded-xl border border-border bg-muted flex items-center justify-center text-muted-foreground text-sm">
            Professional photo placeholder — replace with your team image.
          </div>
        </section>
      </div>
    </div>
  );
}
