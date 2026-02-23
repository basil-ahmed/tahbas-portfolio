export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export const faqs: FAQ[] = [
  {
    id: '1',
    question: 'What does a typical project cost?',
    answer: 'Project-based work typically starts from AED 45,000 for an MVP or focused automation. Larger builds and retainers are scoped after discovery. We’ll give you a clear range before you commit.',
  },
  {
    id: '2',
    question: 'How long does an MVP take?',
    answer: 'Most MVPs ship in 8–14 weeks from kickoff, depending on scope and integrations. We break work into milestones so you see progress every week.',
  },
  {
    id: '3',
    question: 'Do you work with clients outside the UAE?',
    answer: 'Yes. We work with clients in the GCC and globally. Communication is async-friendly and we align on time zones for calls.',
  },
  {
    id: '4',
    question: 'What if we need changes after launch?',
    answer: 'We plan for a short post-launch support window in every project. After that, we can agree on a retainer or ad-hoc support. We also hand over code and docs so your team or another agency can maintain.',
  },
  {
    id: '5',
    question: 'Do you use no-code or low-code tools?',
    answer: 'We use them where they fit (e.g. Airtable, Zapier for simple flows). For core product and custom logic we build with code so you get performance, control, and no vendor lock-in.',
  },
];
