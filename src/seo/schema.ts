export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'CYGNUSA Technologies Private Limited',
    alternateName: 'CYGNUSA Technologies',
    url: 'https://www.cygnusa.in',
    logo: 'https://www.cygnusa.in/logos/cygnusa-logo.png',
    email: 'sales@cygnusa.in',
    telephone: '+91-9884081174',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Express Estate, Anna Salai',
      addressLocality: 'Chennai',
      addressRegion: 'Tamil Nadu',
      postalCode: '600002',
      addressCountry: 'IN',
    },
    sameAs: [
      'https://www.linkedin.com/company/cygnusa-technologies',
      'https://twitter.com/cygnusatech',
      'https://www.instagram.com/cygnusatech',
    ],
  };
}

export function getWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'CYGNUSA Technologies',
    url: 'https://www.cygnusa.in',
  };
}

export function getServiceSchema(serviceTitle: string, description: string, url: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: serviceTitle,
    provider: {
      '@type': 'Organization',
      name: 'CYGNUSA Technologies',
      url: 'https://www.cygnusa.in',
    },
    description: description,
    url: url,
  };
}

export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function getArticleSchema(article: {
  title: string;
  description: string;
  url: string;
  image?: string;
  datePublished?: string;
  authorName?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    url: article.url,
    image: article.image || 'https://www.cygnusa.in/og-image.jpg',
    datePublished: article.datePublished || '2026-01-01',
    author: {
      '@type': 'Organization',
      name: article.authorName || 'CYGNUSA Technologies',
    },
    publisher: {
      '@type': 'Organization',
      name: 'CYGNUSA Technologies',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.cygnusa.in/logos/cygnusa-logo.png',
      },
    },
  };
}

export function getJobPostingSchema(job: {
  title: string;
  description: string;
  location: string;
  employmentType: string;
  datePosted?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: job.description,
    datePosted: job.datePosted || '2026-12-01',
    employmentType: job.employmentType.toUpperCase().replace(/\s+/g, '_'),
    hiringOrganization: {
      '@type': 'Organization',
      name: 'CYGNUSA Technologies Private Limited',
      sameAs: 'https://www.cygnusa.in',
      logo: 'https://www.cygnusa.in/logos/cygnusa-logo.png',
    },
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: job.location || 'Chennai',
        addressCountry: 'IN',
      },
    },
  };
}
