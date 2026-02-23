const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://tahbas.com';

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Tahbas',
  url: BASE_URL,
  description: 'UAE-based. Full-stack applications and AI automations for founders, operators, and product teams.',
  address: {
    '@type': 'PostalAddress',
    addressRegion: 'UAE',
  },
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Tahbas',
  url: BASE_URL,
  description: 'Full-stack builds and AI automations — shipped with speed and business clarity.',
  publisher: { '@id': `${BASE_URL}#organization` },
};

export function StructuredData() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema),
        }}
      />
    </>
  );
}
