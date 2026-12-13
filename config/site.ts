export const siteConfig = {
  name: 'Sriniwas Awasthi',
  title: 'Sriniwas Awasthi — Full-Stack Software Engineer | TypeScript, Java & Applied AI Workflows',
  ogTitle: 'Sriniwas Awasthi | Full-Stack Software Engineer & AI Builder',
  description:
    'Portfolio of Sriniwas Awasthi — Computer Science & Software Engineering Student at P.D.A College of Engineering (Kalaburagi), building high-performance web systems, Java DSA tooling, and applied AI workflows.',
  ogDescription:
    'CS Engineering student building high-performance Next.js, TypeScript, Java, and applied AI systems. Explore flagship projects, GitHub activity, and resume.',
  url: 'https://sriniwas-awasthi-portfolio.netlify.app',
  ogImage: 'https://sriniwas-awasthi-portfolio.netlify.app/large-banner.png',
  googleAnalyticsId: process.env.NEXT_PUBLIC_GA_ID || 'G-4K6M13FVMB',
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
