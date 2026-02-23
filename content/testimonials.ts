export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    quote: 'Tahbas delivered our order portal on time and within scope. They understood our business from day one and the result has cut our order errors dramatically.',
    author: 'Omar Al-Rashid',
    role: 'Operations Director',
    company: 'UAE Distributor',
  },
  {
    id: '2',
    quote: 'The AI triage system they built has transformed how we handle support. We reply faster and our team can focus on complex cases instead of tagging.',
    author: 'Sarah Chen',
    role: 'Head of Customer Success',
    company: 'Regional SaaS Co.',
  },
  {
    id: '3',
    quote: 'Clear communication, no surprises. They gave us a dashboard we actually use every day—and the build was smooth from discovery to launch.',
    author: 'Khalid Hassan',
    role: 'COO',
    company: 'Logistics Operator',
  },
];
