export interface Service {
  id: string;
  title: string;
  description: string;
  whatYouGet: string[];
  typicalTimeline: string;
  outcomes: string[];
}

export const services: Service[] = [
  {
    id: 'fullstack',
    title: 'Full-Stack Web Applications',
    description: 'From MVP to production: web apps that scale. We build with modern stacks (Next.js, TypeScript, proven backends) and ship in clear phases.',
    whatYouGet: [
      'Discovery and scope alignment',
      'Architecture and tech stack proposal',
      'Iterative build with weekly demos',
      'Deployment, monitoring, and handover',
    ],
    typicalTimeline: '8–16 weeks (MVP)',
    outcomes: ['A live, maintainable product', 'Documentation and runbooks', 'Clear path to scale'],
  },
  {
    id: 'ai-automation',
    title: 'AI Automations',
    description: 'Workflows, agents, and integrations that save time and reduce errors. We use LLMs and APIs where they add real value—with clear guardrails.',
    whatYouGet: [
      'Use case and ROI assessment',
      'Pipeline design (APIs, prompts, human-in-the-loop)',
      'Implementation and testing',
      'Monitoring and iteration',
    ],
    typicalTimeline: '2–8 weeks (per workflow)',
    outcomes: ['Automated, repeatable processes', 'Lower operational cost', 'Audit trail and control'],
  },
  {
    id: 'internal-tools',
    title: 'Internal Tools & Dashboards',
    description: 'Dashboards, admin panels, and operational tools that your team will actually use. Built for speed and clarity, not flash.',
    whatYouGet: [
      'Requirements and user flows',
      'Data model and access design',
      'Build with your existing stack where possible',
      'Training and support',
    ],
    typicalTimeline: '4–10 weeks',
    outcomes: ['Single source of truth', 'Faster decisions', 'Less manual work'],
  },
  {
    id: 'payments-operations',
    title: 'Payments & Operations Systems',
    description: 'Ordering, subscriptions, and operations systems that work in the UAE and GCC—multi-currency, local payment options, and compliance-aware.',
    whatYouGet: [
      'Payment and flow design',
      'Integration with Stripe, local gateways, or ERP',
      'Reporting and reconciliation support',
      'Security and compliance considerations',
    ],
    typicalTimeline: '6–14 weeks',
    outcomes: ['Reliable revenue and order flow', 'UAE-friendly UX', 'Clean data for finance'],
  },
  {
    id: 'consulting',
    title: 'Consulting',
    description: 'Architecture review, delivery efficiency, and product strategy. We help you make better technical and product decisions without taking over the build.',
    whatYouGet: [
      'Stakeholder interviews and current-state review',
      'Recommendations (stack, process, roadmap)',
      'Written deliverables and optional follow-up',
    ],
    typicalTimeline: '2–4 weeks (engagement)',
    outcomes: ['Clear direction and priorities', 'Reduced risk', 'Faster execution downstream'],
  },
];
