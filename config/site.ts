export const siteConfig = {
  name: 'Sriniwas Awasthi',
  shortName: 'SA',
  title: 'Sriniwas Awasthi — CS Undergraduate (2028) & Full-Stack Builder | TypeScript, Java & Applied AI',
  ogTitle: 'Sriniwas Awasthi | CS Undergraduate & Full-Stack / Applied AI Builder',
  description:
    'Portfolio of Sriniwas Awasthi — B.E. Computer Science & Engineering student (Class of 2028) at P.D.A College of Engineering, Kalaburagi, building TypeScript/Next.js web systems, Python/PyQt6 AI tooling, and Java/C++ DSA tools.',
  ogDescription:
    'CS Undergraduate (Class of 2028) building TypeScript, Next.js, Python/PyQt6, and applied AI systems. Explore flagship case studies, GitHub activity, and resume.',
  url: 'https://sriniwas-awasthi-portfolio.netlify.app',
  ogImage: 'https://sriniwas-awasthi-portfolio.netlify.app/large-banner.jpg',
  googleAnalyticsId: process.env.NEXT_PUBLIC_GA_ID || 'G-4K6M13FVMB',
  verifiedTestSuitesCount: 4,
  links: {
    github: 'https://github.com/SriniwasAwasthi',
    linkedin: 'https://www.linkedin.com/in/sriniwas-awasthi/',
    email: 'mailto:sriawasthi164@gmail.com',
  },
  navItems: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'GitHub', href: '#github' },
    { label: 'Contact', href: '#contact' },
  ],
};

export type SiteConfig = typeof siteConfig;
