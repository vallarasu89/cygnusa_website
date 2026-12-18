import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const template = fs.readFileSync(templatePath, 'utf-8');

const ROUTES = [
  {
    route: '/about',
    title: 'About Us | CYGNUSA Technologies',
    description:
      'Learn about CYGNUSA Technologies, our leadership, ISO 27001/20000-1/9001 certifications, and global delivery model.',
  },
  {
    route: '/services',
    title: 'Services | CYGNUSA Technologies',
    description:
      'Explore CYGNUSA Technologies services: Virtual CTO, Managed IT & Cloud, Cybersecurity, Software Engineering, AI Automation, and Staff Augmentation.',
  },
  {
    route: '/solutions',
    title: 'Solutions | CYGNUSA Technologies',
    description:
      'Enterprise cloud infrastructure, digital transformation, application modernization, and AI solutions by CYGNUSA Technologies.',
  },
  {
    route: '/products',
    title: 'Products | CYGNUSA Technologies',
    description:
      'Explore CYGNUSA Technologies proprietary enterprise products including Flipintro and WorkForce.',
  },
  {
    route: '/industries',
    title: 'Industries | CYGNUSA Technologies',
    description:
      'Industry-specific IT, cloud, and digital transformation solutions for Manufacturing, Energy, Aviation, Retail, and SMBs.',
  },
  {
    route: '/case-studies',
    title: 'Case Studies | CYGNUSA Technologies',
    description:
      'Real-world enterprise software, cloud, and digital transformation case studies delivered by CYGNUSA Technologies.',
  },
  {
    route: '/insights',
    title: 'Insights | CYGNUSA Technologies',
    description:
      'Executive perspectives, technology articles, and industry insights from CYGNUSA Technologies.',
  },
  {
    route: '/partners',
    title: 'Partners | CYGNUSA Technologies',
    description:
      'Explore CYGNUSA Technologies certified technology alliances across Microsoft, AWS, Google Cloud, and cybersecurity leaders.',
  },
  {
    route: '/careers',
    title: 'Careers | CYGNUSA Technologies',
    description:
      'Join CYGNUSA Technologies. Explore open engineering, cloud, cybersecurity, and advisory roles.',
  },
  {
    route: '/contact',
    title: 'Contact Us | CYGNUSA Technologies',
    description:
      'Get in touch with CYGNUSA Technologies for IT consulting, cloud, cybersecurity, and software engineering inquiries.',
  },
  {
    route: '/estimate',
    title: 'Project Estimator | CYGNUSA Technologies',
    description:
      'Scope your software, cloud, or digital transformation project with CYGNUSA Technologies.',
  },
  {
    route: '/privacy-policy',
    title: 'Privacy Policy | CYGNUSA Technologies',
    description: 'Privacy Policy for CYGNUSA Technologies Private Limited.',
  },
  {
    route: '/terms',
    title: 'Terms of Service | CYGNUSA Technologies',
    description: 'Terms of Service for CYGNUSA Technologies Private Limited.',
  },
];

for (const { route, title, description } of ROUTES) {
  const canonical = `https://www.cygnusa.in${route}`;
  let html = template
    .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
    .replace(
      /<meta name="description"[\s\S]*?content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${description}" />`
    )
    .replace(
      /<link rel="canonical" href="[^"]*"\s*\/?>/,
      `<link rel="canonical" href="${canonical}" />\n  <link rel="alternate" hreflang="en" href="${canonical}" />\n  <link rel="alternate" hreflang="x-default" href="${canonical}" />`
    )
    .replace(
      '<div id="root"></div>',
      `<div id="root"><main class="sr-only"><h1>${title.replace(' | CYGNUSA Technologies', '')}</h1><p>${description}</p></main></div>`
    );

  const outDir = path.join(distDir, route.slice(1));
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
}

console.log(`Prerendered ${ROUTES.length} static route HTML files in dist/.`);
