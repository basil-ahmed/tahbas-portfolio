import { Metadata } from 'next';
import { services } from '@/content/services';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Full-stack web apps, AI automations, internal tools, payments & operations, and consulting. UAE-based delivery.',
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-12 max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">Services</h1>
        <p className="mt-2 text-muted-foreground">
          From MVP to production, and from workflows to strategy — we focus on delivery and measurable outcomes.
        </p>
      </header>

      <div className="space-y-12">
        {services.map((service) => (
          <Card key={service.id} className="overflow-hidden">
            <CardHeader>
              <h2 className="text-xl font-semibold text-foreground">{service.title}</h2>
              <p className="text-muted-foreground">{service.description}</p>
              <p className="text-sm text-muted-foreground">Typical timeline: {service.typicalTimeline}</p>
            </CardHeader>
            <CardContent className="space-y-4 pt-0">
              <div>
                <h3 className="text-sm font-medium text-foreground">What you get</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                  {service.whatYouGet.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-medium text-foreground">Outcomes</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                  {service.outcomes.map((outcome) => (
                    <li key={outcome}>{outcome}</li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
