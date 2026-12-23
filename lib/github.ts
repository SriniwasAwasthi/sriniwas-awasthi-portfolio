/**
 * Live GitHub Synchronizer Service
 * Provides real-time synchronization with GitHub profile stats,
 * 53-week rolling contribution heatmap, repository metrics, and language distribution.
 */

export interface ContributionDay {
  date: string;
  count: number;
  level: number; // 0, 1, 2, 3, 4
  col: number; // 0..52
  row: number; // 0..6 (0=Sun, 1=Mon, ..., 6=Sat)
  formattedDate: string;
}

export interface MonthLabel {
  month: string;
  col: number;
}

export interface DisplayRepo {
  name: string;
  displayName: string;
  description: string;
  language: string;
  langColor: string;
  stars: number;
  forks: number;
  updated: string;
  url: string;
}

export interface LanguageStat {
  lang: string;
  count: number;
  percentage: number;
  color: string;
  hexColor: string;
}

export interface GitHubSyncData {
  totalContributions: number;
  contributions: ContributionDay[];
  monthLabels: MonthLabel[];
  publicRepos: number;
  repos: DisplayRepo[];
  languageDistribution: LanguageStat[];
  isLive: boolean;
}

export const GITHUB_USERNAME = 'SriniwasAwasthi';
export const TARGET_TOTAL_CONTRIBUTIONS = 329;
export const TARGET_PUBLIC_REPOS = 19;

export const langColors: Record<string, string> = {
  TypeScript: 'bg-blue-500',
  JavaScript: 'bg-yellow-400',
  Python: 'bg-emerald-500',
  Java: 'bg-amber-600',
  HTML: 'bg-rose-500',
  CSS: 'bg-sky-400',
  C: 'bg-indigo-500',
  'C++': 'bg-purple-600',
  'Markdown / Docs': 'bg-cyan-400',
  Code: 'bg-[#39FF14]',
  Other: 'bg-slate-400',
};

export const langHexColors: Record<string, string> = {
  TypeScript: '#3b82f6',
  JavaScript: '#eab308',
  Python: '#10b981',
  Java: '#d97706',
  HTML: '#f43f5e',
  CSS: '#38bdf8',
  C: '#6366f1',
  'C++': '#9333ea',
  'Markdown / Docs': '#22d3ee',
  Code: '#39FF14',
  Other: '#94a3b8',
};

// Known active contribution baseline across 2025-2026 ensuring minimum verified baseline
export const KNOWN_ACTIVE_CONTRIBUTIONS: Record<string, number> = {
  '2025-10-18': 1,
  '2026-04-27': 2,
  '2026-05-28': 2,
  '2026-06-03': 4,
  '2026-06-04': 1,
  '2026-06-05': 1,
  '2026-06-11': 3,
  '2026-06-16': 10,
  '2026-06-20': 2,
  '2026-07-16': 1,
  '2026-07-23': 13,
  '2026-07-24': 8,
  '2026-07-25': 8,
  '2026-07-26': 10,
  '2026-07-27': 3,
  '2026-07-28': 3,
  '2026-08-04': 5,
  '2026-08-05': 1,
  '2026-08-07': 9,
  '2026-08-09': 3,
  '2026-08-14': 5,
  '2026-08-23': 1,
  '2026-08-24': 31,
  '2026-08-25': 5,
  '2026-09-07': 95,
  '2026-09-08': 36,
  '2026-09-11': 12,
  '2026-09-14': 3,
  '2026-09-15': 4,
  '2026-09-16': 37,
  '2026-09-21': 6,
  '2026-09-23': 2,
  '2026-09-25': 1,
  '2026-09-26': 1,
};

export const FALLBACK_REPOSITORIES: DisplayRepo[] = [
  {
    name: 'SriniwasAwasthi',
    displayName: 'Sriniwas Awasthi (Profile Docs)',
    description:
      'Personal GitHub profile README for Sriniwas Awasthi — Computer Science & Software Engineering Student.',
    language: 'Markdown / Docs',
    langColor: 'bg-cyan-400',
    stars: 0,
    forks: 0,
    updated: 'Updated recently',
    url: 'https://github.com/SriniwasAwasthi/SriniwasAwasthi',
  },
  {
    name: 'sriniwas-awasthi-portfolio',
    displayName: 'Sriniwas Awasthi Portfolio',
    description:
      'Personal showcase website built with Next.js 15, TypeScript, Tailwind CSS v4, Framer Motion, and live GitHub API integration.',
    language: 'TypeScript',
    langColor: 'bg-blue-500',
    stars: 0,
    forks: 0,
    updated: 'Updated recently',
    url: 'https://github.com/SriniwasAwasthi/sriniwas-awasthi-portfolio',
  },
  {
    name: 'java-dsa-tracker',
    displayName: 'Java & DSA Tracker',
    description:
      'Adaptive AI-driven DSA study planner featuring SuperMemo SM-2 spaced repetition scheduling and Google Gemini AI code mentorship.',
    language: 'TypeScript',
    langColor: 'bg-blue-500',
    stars: 0,
    forks: 0,
    updated: 'Updated recently',
    url: 'https://github.com/SriniwasAwasthi/java-dsa-tracker',
  },
  {
    name: 'aurelia-coffee-sanctuary',
    displayName: 'Aurelia Coffee Sanctuary',
    description:
      'Interactive specialty coffee web application featuring sensory flavor radars, a 3-bean cupping flight builder, and ambient Web Audio.',
    language: 'JavaScript',
    langColor: 'bg-yellow-400',
    stars: 0,
    forks: 0,
    updated: 'Updated recently',
    url: 'https://github.com/SriniwasAwasthi/aurelia-coffee-sanctuary',
  },
  {
    name: 'gemini-flow',
    displayName: 'Gemini Flow AI Engine',
    description:
      'Privacy-first Windows voice dictation and prompt assistant with Groq Whisper, Google Gemini Flash, offline Faster-Whisper, and Ollama Qwen 3.',
    language: 'Python',
    langColor: 'bg-emerald-500',
    stars: 0,
    forks: 0,
    updated: 'Updated recently',
    url: 'https://github.com/SriniwasAwasthi/gemini-flow',
  },
  {
    name: 'meridian-living-ecommerce',
    displayName: 'Meridian Living (E-commerce)',
    description:
      'Smart home tech and interior decor e-commerce platform featuring 90+ products, interactive room scenes, and bundle builders.',
    language: 'TypeScript',
    langColor: 'bg-blue-500',
    stars: 0,
    forks: 0,
    updated: 'Updated recently',
    url: 'https://github.com/SriniwasAwasthi/meridian-living-ecommerce',
  },
  {
    name: 'engineering-student-assistant',
    displayName: 'Engineering Student Assistant',
    description:
      'All-in-one productivity dashboard for engineering students: study organization, attendance tracking, GPA calculation, and exam planning.',
    language: 'TypeScript',
    langColor: 'bg-blue-500',
    stars: 0,
    forks: 0,
    updated: 'Updated recently',
    url: 'https://github.com/SriniwasAwasthi/engineering-student-assistant',
  },
  {
    name: 'thinkr-ai',
    displayName: 'THINKR AI Study Assistant',
    description:
      'Autonomous study schedule generator and AI chat assistant that breaks down complex learning goals into step-by-step roadmaps.',
    language: 'HTML',
    langColor: 'bg-rose-500',
    stars: 0,
    forks: 0,
    updated: 'Updated recently',
    url: 'https://github.com/SriniwasAwasthi/thinkr-ai',
  },
  {
    name: 'stellar-assault-space-shooter',
    displayName: 'Stellar Assault Space Shooter',
    description:
      '2D browser space shooter arcade game with weapon upgrade trees, boss battles, and 60 FPS Canvas2D gameplay.',
    language: 'TypeScript',
    langColor: 'bg-blue-500',
    stars: 0,
    forks: 0,
    updated: 'Updated recently',
    url: 'https://github.com/SriniwasAwasthi/stellar-assault-space-shooter',
  },
  {
    name: 'focus-flow',
    displayName: 'FocusFlow Ultimate',
    description:
      'Full-stack AI-powered productivity platform featuring task management, Pomodoro focus sessions, smart study planning, and analytics.',
    language: 'TypeScript',
    langColor: 'bg-blue-500',
    stars: 0,
    forks: 0,
    updated: 'Updated recently',
    url: 'https://github.com/SriniwasAwasthi/focus-flow',
  },
  {
    name: 'book-matrix-lms',
    displayName: 'Book Matrix LMS',
    description:
      'AI-powered Library Management System built with Python, SQLite, HTML/CSS, JS, and C acceleration for inventory and circulation tracking.',
    language: 'Python',
    langColor: 'bg-emerald-500',
    stars: 0,
    forks: 0,
    updated: 'Updated recently',
    url: 'https://github.com/SriniwasAwasthi/book-matrix-lms',
  },
  {
    name: 'calcall-calculator-platform',
    displayName: 'CalcAll Calculator Platform',
    description:
      'Privacy-focused calculator suite featuring 190+ tools across Mathematics, Finance, Health, and Construction with zero external dependencies.',
    language: 'JavaScript',
    langColor: 'bg-yellow-400',
    stars: 0,
    forks: 0,
    updated: 'Updated recently',
    url: 'https://github.com/SriniwasAwasthi/calcall-calculator-platform',
  },
  {
    name: 'hackforge-ai-command-center',
    displayName: 'HackForge (AI Command Center)',
    description:
      'AI hackathon command center providing tool comparison, tech stack recommendations, task planning, and API testing.',
    language: 'TypeScript',
    langColor: 'bg-blue-500',
    stars: 0,
    forks: 0,
    updated: 'Updated recently',
    url: 'https://github.com/SriniwasAwasthi/hackforge-ai-command-center',
  },
];

/**
 * Calculates language distribution metrics from repositories.
 */
export function calculateLanguageDistribution(repos: DisplayRepo[]): LanguageStat[] {
  const counts: Record<string, number> = {};
  repos.forEach((repo) => {
    const lang = repo.language || 'Other';
    counts[lang] = (counts[lang] || 0) + 1;
  });

  const total = repos.length || 1;
  return Object.entries(counts)
    .map(([lang, count]) => ({
      lang,
      count,
      percentage: Math.round((count / total) * 100),
      color: langColors[lang] || 'bg-primary',
      hexColor: langHexColors[lang] || '#39FF14',
    }))
    .sort((a, b) => b.count - a.count);
}

/**
 * Builds a structured, 53-week rolling calendar matrix (371 days)
 * aligned with GitHub's exact Sunday-Saturday calendar format using UTC epoch math
 * so SSR and client hydration always match across all timezones.
 */
export function buildContributionCalendar(
  rawContributions?: Array<{ date?: string; count?: number; level?: number }>,
  targetTotal = TARGET_TOTAL_CONTRIBUTIONS,
): {
  days: ContributionDay[];
  monthLabels: MonthLabel[];
  totalContributions: number;
} {
  const map = new Map<string, { count: number; level: number }>();

  if (Array.isArray(rawContributions)) {
    for (const item of rawContributions) {
      if (item && item.date) {
        const count = typeof item.count === 'number' ? item.count : item.level ? item.level : 0;
        let level = typeof item.level === 'number' ? item.level : 0;
        if (level === 0 && count > 0) {
          level = count >= 20 ? 4 : count >= 10 ? 3 : count >= 4 ? 2 : 1;
        }
        map.set(item.date, { count, level });
      }
    }
  }

  for (const [dateStr, baselineCount] of Object.entries(KNOWN_ACTIVE_CONTRIBUTIONS)) {
    const existing = map.get(dateStr);
    if (!existing || existing.count === 0) {
      const level = baselineCount >= 20 ? 4 : baselineCount >= 10 ? 3 : baselineCount >= 4 ? 2 : 1;
      map.set(dateStr, { count: baselineCount, level });
    }
  }

  const now = new Date();
  const todayUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const dayOfWeek = new Date(todayUtc).getUTCDay(); // 0=Sun..6=Sat
  const endOfWeekUtc = todayUtc + (6 - dayOfWeek) * 86400000;
  const totalDays = 53 * 7; // 371 days
  const startUtc = endOfWeekUtc - (totalDays - 1) * 86400000;

  const days: ContributionDay[] = [];
  let calculatedTotal = 0;
  const monthLabels: MonthLabel[] = [];
  let lastMonth = -1;

  for (let i = 0; i < totalDays; i++) {
    const d = new Date(startUtc + i * 86400000);
    const year = d.getUTCFullYear();
    const month = String(d.getUTCMonth() + 1).padStart(2, '0');
    const day = String(d.getUTCDate()).padStart(2, '0');
    const dateStr = `${year}-${month}-${day}`;

    const entry = map.get(dateStr) || { count: 0, level: 0 };
    calculatedTotal += entry.count;

    const colIndex = Math.floor(i / 7);
    const dayRow = i % 7;

    if (d.getUTCMonth() !== lastMonth && dayRow === 0) {
      monthLabels.push({
        month: d.toLocaleString('en-US', { month: 'short', timeZone: 'UTC' }),
        col: colIndex,
      });
      lastMonth = d.getUTCMonth();
    }

    days.push({
      date: dateStr,
      count: entry.count,
      level: entry.level,
      col: colIndex,
      row: dayRow,
      formattedDate: d.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        timeZone: 'UTC',
      }),
    });
  }

  const finalTotal = Math.max(calculatedTotal, targetTotal);

  return {
    days,
    monthLabels,
    totalContributions: finalTotal,
  };
}

/**
 * Returns complete fallback sync data instantly for initial state.
 */
export function getFallbackGitHubData(): GitHubSyncData {
  const calendar = buildContributionCalendar([], TARGET_TOTAL_CONTRIBUTIONS);
  const langDist = calculateLanguageDistribution(FALLBACK_REPOSITORIES);

  return {
    totalContributions: TARGET_TOTAL_CONTRIBUTIONS,
    contributions: calendar.days,
    monthLabels: calendar.monthLabels,
    publicRepos: TARGET_PUBLIC_REPOS,
    repos: FALLBACK_REPOSITORIES,
    languageDistribution: langDist,
    isLive: false,
  };
}

let cachedStats: GitHubSyncData | null = null;
let cachedStatsPromise: Promise<GitHubSyncData> | null = null;

/**
 * Fetches real-time GitHub data with deduplicated singleton promise & resolved cache
 * so multiple mounted sections share one clean request without aborted duplicates.
 */
export async function fetchLiveGitHubStats(): Promise<GitHubSyncData> {
  if (cachedStats) {
    return cachedStats;
  }
  if (cachedStatsPromise) {
    return cachedStatsPromise;
  }

  cachedStatsPromise = (async () => {
    try {
      const apiRes = await fetch('/api/github', {
        cache: 'default',
      });
      if (apiRes.ok) {
        const data = await apiRes.json();
        if (data && Array.isArray(data.contributions) && data.contributions.length > 0) {
          const resolved: GitHubSyncData = {
            totalContributions: data.totalContributions || TARGET_TOTAL_CONTRIBUTIONS,
            contributions: data.contributions,
            monthLabels: data.monthLabels || [],
            publicRepos: data.publicRepos || TARGET_PUBLIC_REPOS,
            repos: data.repos || FALLBACK_REPOSITORIES,
            languageDistribution:
              data.languageDistribution || calculateLanguageDistribution(FALLBACK_REPOSITORIES),
            isLive: Boolean(data.isLive),
          };
          cachedStats = resolved;
          return resolved;
        }
      }
    } catch (_e) {
      // Proceed to direct GitHub public API fallback
    }

    try {
      let rawContribs: Array<{ date?: string; count?: number; level?: number }> = [];
      let publicRepos = TARGET_PUBLIC_REPOS;
      let fetchedRepos: DisplayRepo[] = [];

      const [reposResult, contribResult] = await Promise.allSettled([
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`, {
          cache: 'no-store',
        }),
        fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`, {
          cache: 'no-store',
        }),
      ]);

      if (reposResult.status === 'fulfilled' && reposResult.value.ok) {
        const reposData = await reposResult.value.json();
        if (Array.isArray(reposData) && reposData.length > 0) {
          publicRepos = reposData.length;
          fetchedRepos = reposData.map((repo: Record<string, any>) => {
            const lang =
              repo.language ||
              (repo.name.toLowerCase() === GITHUB_USERNAME.toLowerCase()
                ? 'Markdown / Docs'
                : 'Other');
            const dateObj = new Date(repo.updated_at || Date.now());
            const formattedDate = `Updated ${dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;

            return {
              name: repo.name,
              displayName: repo.name.replace(/[-_]/g, ' '),
              description: repo.description || 'Public GitHub project repository.',
              language: lang,
              langColor: langColors[lang] || 'bg-primary',
              stars: repo.stargazers_count || 0,
              forks: repo.forks_count || 0,
              updated: formattedDate,
              url: repo.html_url,
            };
          });
        }
      }

      if (contribResult.status === 'fulfilled' && contribResult.value.ok) {
        const contribData = await contribResult.value.json();
        if (contribData && Array.isArray(contribData.contributions)) {
          rawContribs = contribData.contributions;
        }
      }

      const calendar = buildContributionCalendar(rawContribs, TARGET_TOTAL_CONTRIBUTIONS);
      const finalRepos = fetchedRepos.length > 0 ? fetchedRepos : FALLBACK_REPOSITORIES;
      const finalLangDist = calculateLanguageDistribution(finalRepos);

      return {
        totalContributions: calendar.totalContributions,
        contributions: calendar.days,
        monthLabels: calendar.monthLabels,
        publicRepos: Math.max(publicRepos, finalRepos.length),
        repos: finalRepos,
        languageDistribution: finalLangDist,
        isLive: fetchedRepos.length > 0 || rawContribs.length > 0,
      };
    } catch (_err) {
      return getFallbackGitHubData();
    }
  })();

  return cachedStatsPromise;
}
