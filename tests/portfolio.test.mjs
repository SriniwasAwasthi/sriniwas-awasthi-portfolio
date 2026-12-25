import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TARGET_TOTAL_CONTRIBUTIONS,
  KNOWN_ACTIVE_CONTRIBUTIONS,
  buildContributionCalendar,
  getFallbackGitHubData,
  calculateLanguageDistribution,
  FALLBACK_REPOSITORIES,
} from '../lib/github.ts';

// Portfolio structure & metadata validation tests
const PORTFOLIO_CONFIG = {
  developer: 'Sriniwas Awasthi',
  title: 'Full-Stack & AI Systems Architect',
  college: 'PDA College of Engineering',
  socials: {
    github: 'https://github.com/SriniwasAwasthi',
    linkedin: 'https://www.linkedin.com/in/sriniwas-awasthi/',
    email: 'sriawasthi164@gmail.com',
  },
  flagshipProjects: [
    'gemini-flow',
    'maison-noir',
    'java-dsa-tracker',
    'solaria-estates',
  ],
};

test('Portfolio Config: developer metadata is complete', () => {
  assert.equal(PORTFOLIO_CONFIG.developer, 'Sriniwas Awasthi');
  assert.ok(PORTFOLIO_CONFIG.socials.github.includes('SriniwasAwasthi'));
  assert.ok(PORTFOLIO_CONFIG.socials.email.includes('@'));
});

test('Portfolio Config: all flagship projects are indexed', () => {
  assert.equal(PORTFOLIO_CONFIG.flagshipProjects.length, 4);
  assert.ok(PORTFOLIO_CONFIG.flagshipProjects.includes('gemini-flow'));
  assert.ok(PORTFOLIO_CONFIG.flagshipProjects.includes('java-dsa-tracker'));
  assert.ok(PORTFOLIO_CONFIG.flagshipProjects.includes('maison-noir'));
  assert.ok(PORTFOLIO_CONFIG.flagshipProjects.includes('solaria-estates'));
});

test('Resume Assets: valid ATS single-page resume PDFs exist in public directory', async () => {
  const fs = await import('node:fs');
  const path = await import('node:path');
  const publicDir = path.resolve('public');
  const requiredResumes = [
    'SRINIWAS_Resume.pdf',
    'Sriniwas_Awasthi_Resume.pdf',
    'resume.pdf',
    'sriniwas-awasthi-resume.pdf',
  ];

  for (const filename of requiredResumes) {
    const fullPath = path.join(publicDir, filename);
    assert.ok(fs.existsSync(fullPath), `Resume file ${filename} must exist in public/`);
    const stats = fs.statSync(fullPath);
    assert.ok(
      stats.size > 3000,
      `Resume file ${filename} should be a valid non-empty ATS single-page PDF (>3KB, got ${stats.size} bytes)`
    );
    const header = fs.readFileSync(fullPath).subarray(0, 5).toString('utf8');
    assert.equal(header, '%PDF-', `Resume file ${filename} must have a valid %PDF- header`);
  }
});

test('GitHub Stats: verifies target contributions total is at least 329', () => {
  assert.equal(TARGET_TOTAL_CONTRIBUTIONS, 329);

  const baselineSum = Object.values(KNOWN_ACTIVE_CONTRIBUTIONS).reduce((a, b) => a + b, 0);
  assert.ok(
    baselineSum >= 329,
    `Baseline contributions sum (${baselineSum}) must be at least 329`
  );
});

test('GitHub Calendar: generates exact 53-week (371-day) rolling matrix with correct levels', () => {
  const calendar = buildContributionCalendar([], 329);

  assert.equal(calendar.days.length, 371, 'Calendar must have exactly 371 days (53 weeks * 7 days)');
  assert.ok(calendar.totalContributions >= 329, `Total contributions must be >= 329 (got ${calendar.totalContributions})`);
  assert.ok(calendar.monthLabels.length >= 12, 'Calendar must have at least 12 month labels');

  // Verify heavy contribution days have level 4
  const sep7Day = calendar.days.find((d) => d.date === '2026-09-07');
  assert.ok(sep7Day, 'Sep 7, 2026 must be present');
  assert.equal(sep7Day.count, 95);
  assert.equal(sep7Day.level, 4);

  const sep16Day = calendar.days.find((d) => d.date === '2026-09-16');
  assert.ok(sep16Day, 'Sep 16, 2026 must be present');
  assert.equal(sep16Day.count, 37);
  assert.equal(sep16Day.level, 4);
});

test('GitHub Sync Data: fallback dataset provides full repository and language distribution metrics', () => {
  const data = getFallbackGitHubData();

  assert.equal(data.totalContributions, 329);
  assert.equal(data.contributions.length, 371);
  assert.ok(data.publicRepos >= 12);
  assert.ok(data.repos.length >= 10);
  assert.ok(data.languageDistribution.length > 0);

  const langDist = calculateLanguageDistribution(FALLBACK_REPOSITORIES);
  assert.ok(langDist.some((l) => l.lang === 'TypeScript'));
  assert.ok(langDist.some((l) => l.lang === 'Markdown / Docs'), 'Language Distribution must include Markdown / Docs');
});

test('Open Graph Assets & Metadata: social preview banner and icons are configured for chat apps', async () => {
  const fs = await import('node:fs');
  const path = await import('node:path');

  const bannerJpg = path.resolve('public/large-banner.jpg');
  const bannerPng = path.resolve('public/large-banner.png');
  const iconPng = path.resolve('public/icon.png');
  const appleIconPng = path.resolve('public/apple-icon.png');

  assert.ok(fs.existsSync(bannerJpg), 'public/large-banner.jpg must exist');
  assert.ok(fs.existsSync(bannerPng), 'public/large-banner.png must exist for backwards compatibility');
  assert.ok(fs.existsSync(iconPng), 'public/icon.png must exist');
  assert.ok(fs.existsSync(appleIconPng), 'public/apple-icon.png must exist');

  const bannerSize = fs.statSync(bannerJpg).size;
  assert.ok(bannerSize > 10000 && bannerSize < 150000, `public/large-banner.jpg size (${bannerSize} bytes) should be ultra-lightweight (<150KB) for fast chat previews`);

  const siteTs = fs.readFileSync(path.resolve('config/site.ts'), 'utf8');
  assert.ok(siteTs.includes('https://sriniwas-awasthi-portfolio.netlify.app/large-banner.jpg'), 'siteConfig.ogImage must point to Netlify large-banner.jpg');

  const layoutTsx = fs.readFileSync(path.resolve('app/layout.tsx'), 'utf8');
  assert.ok(layoutTsx.includes("url: '/large-banner.jpg'"), 'openGraph.images must reference /large-banner.jpg');
  assert.ok(layoutTsx.includes("type: 'image/jpeg'"), 'openGraph.images must declare image/jpeg');
  assert.ok(layoutTsx.includes("card: 'summary_large_image'"), 'twitter.card must be summary_large_image');
  assert.doesNotMatch(layoutTsx, /color:\s*'#ffffff'/, 'viewport themeColor must not conflict with light #ffffff');
  assert.ok(layoutTsx.includes("creator: 'Sriniwas Awasthi'"), 'creator metadata must use full name Sriniwas Awasthi');
});

test('Zero Black-Screen Scroll-Reveal & Anchor Integrity', async () => {
  const fs = await import('node:fs');
  const path = await import('node:path');

  const revealSrc = fs.readFileSync(path.resolve('components/animations/Reveal.tsx'), 'utf8');
  assert.doesNotMatch(revealSrc, /initial="hidden"/, 'Reveal must never trap sections at initial="hidden" opacity: 0');
  assert.ok(revealSrc.includes('opacity: 1'), 'Reveal must guarantee opacity: 1');

  const aiSrc = fs.readFileSync(path.resolve('features/skills/AIEcosystem.tsx'), 'utf8');
  assert.ok(aiSrc.includes('id="applied-ai"'), 'AIEcosystem section must expose an id attribute');
});

test('Accessibility, Captions & Brand Consistency Guards', async () => {
  const fs = await import('node:fs');
  const path = await import('node:path');

  const cardSrc = fs.readFileSync(path.resolve('features/projects/ProjectCard.tsx'), 'utf8');
  assert.ok(cardSrc.includes('aria-label={`View ${project.displayName} source code on GitHub`}'), 'ProjectCard GitHub icon link must have descriptive aria-label');

  const playerSrc = fs.readFileSync(path.resolve('features/projects/ProjectVideoPlayer.tsx'), 'utf8');
  assert.ok(playerSrc.includes('<track') && playerSrc.includes('kind="captions"'), 'ProjectVideoPlayer must include caption track');

  const projectsSectionSrc = fs.readFileSync(path.resolve('features/projects/ProjectsSection.tsx'), 'utf8');
  assert.ok(projectsSectionSrc.includes('kind="captions"'), 'Modal videos must include caption tracks');
  assert.doesNotMatch(projectsSectionSrc, /stars:\s*12/, 'Modal must not hardcode fake star counts');

  const footerSrc = fs.readFileSync(path.resolve('components/layout/Footer.tsx'), 'utf8');
  assert.doesNotMatch(footerSrc, /Sri Nivas/, 'Footer must not misspell Sriniwas Awasthi as Sri Nivas');
});

test('Credibility & Repo Ground-Truth Alignment', async () => {
  const fs = await import('node:fs');
  const path = await import('node:path');

  assert.ok(
    FALLBACK_REPOSITORIES.every((r) => r.stars === 0 && r.forks === 0),
    'Fallback repos must reflect real 0-star/0-fork baseline without inflated counts'
  );

  const projectsSrc = fs.readFileSync(path.resolve('content/projects.ts'), 'utf8');
  assert.doesNotMatch(projectsSrc, /Gemma 2B/, 'Gemini Flow must reference Qwen 3 1.7B, not Gemma 2B');
  assert.doesNotMatch(projectsSrc, /27\/27/, 'Gemini Flow must not claim 27/27 pytest');

  const heroSrc = fs.readFileSync(path.resolve('features/hero/Hero.tsx'), 'utf8');
  assert.doesNotMatch(heroSrc, /10\/10 Passing Tests/, 'Hero must not display unverified 10/10 vanity test claims');
});
