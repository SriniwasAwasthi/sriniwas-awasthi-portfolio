'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { Reveal } from '@/components/animations/Reveal';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code2,
  Layers,
  ArrowUpRight,
  ShieldCheck,
  Check,
} from 'lucide-react';

interface VerifiedSkill {
  name: string;
  category: string;
  description: string;
  proof: string;
  proofLink?: string;
}

const skillCategories = [
  {
    id: 'languages',
    title: 'Core Languages',
    icon: Code2,
    description:
      'Building with TypeScript, Python, Java, C/C++, and SQL across web apps, desktop AI tooling, and database systems.',
    skills: [
      {
        name: 'TypeScript & JavaScript',
        category: 'languages',
        description: 'Strict TypeScript 5 contracts, React 19 interfaces, and modern ES6+ browser APIs.',
        proof: 'Maison Noir & Portfolio',
        proofLink: 'https://github.com/SriniwasAwasthi/maison-noir-luxury-coffee',
      },
      {
        name: 'Python 3.10+',
        category: 'languages',
        description: 'Async desktop daemons, PyQt6 GUIs, numpy/scipy DSP filtering, and unittest suites.',
        proof: 'Gemini Flow (100+ Tests)',
        proofLink: 'https://github.com/SriniwasAwasthi/gemini-flow',
      },
      {
        name: 'Java & C++ (DSA)',
        category: 'languages',
        description: 'Object-oriented systems, Collections, and algorithmic problem solving in Trees, Graphs & DP.',
        proof: 'Coursework & GitHub Repos',
        proofLink: 'https://github.com/SriniwasAwasthi',
      },
      {
        name: 'SQL & C Extensions',
        category: 'languages',
        description: 'Normalized relational schemas, SQLite B-tree indexing, and C acceleration modules.',
        proof: 'Book Matrix LMS (SQLite)',
        proofLink: 'https://github.com/SriniwasAwasthi/book-matrix-lms',
      },
    ] as VerifiedSkill[],
  },
  {
    id: 'systems-web',
    title: 'Web & Systems Architecture',
    icon: Layers,
    description:
      'Modern web application engineering, desktop UI integration, and real-time audio/canvas pipelines.',
    skills: [
      {
        name: 'Next.js 15 & React 19',
        category: 'systems-web',
        description: 'App Router architecture, server/client boundaries, API routes, and responsive UI.',
        proof: 'Portfolio & Amber & Herb',
        proofLink: 'https://github.com/SriniwasAwasthi/amber-and-herb',
      },
      {
        name: 'Audio DSP & Web Audio API',
        category: 'systems-web',
        description: 'Procedural Web Audio synthesis and Python 85 Hz Butterworth acoustic noise filtering.',
        proof: 'Gemini Flow & Maison Noir',
        proofLink: 'https://github.com/SriniwasAwasthi/gemini-flow',
      },
      {
        name: 'Tailwind CSS v4',
        category: 'systems-web',
        description: 'Design token styling, responsive breakpoints, and dark-mode accessible UI.',
        proof: 'Maison Noir & Portfolio',
        proofLink: 'https://github.com/SriniwasAwasthi/sriniwas-awasthi-portfolio',
      },
      {
        name: 'Canvas2D & 3D WebGL',
        category: 'systems-web',
        description: '150-frame Canvas2D sequence scrubbing and interactive Three.js product views.',
        proof: 'Solaria & Kixtra Studio',
        proofLink: 'https://github.com/SriniwasAwasthi/solaria-luxury-estates',
      },
    ] as VerifiedSkill[],
  },
  {
    id: 'quality-tooling',
    title: 'Software Quality & Tooling',
    icon: ShieldCheck,
    description:
      'Automated testing suites, static analysis, GitHub Actions CI workflows, and disciplined Git hygiene.',
    skills: [
      {
        name: 'Automated Testing',
        category: 'quality-tooling',
        description: 'Node Test Runner (node --test) and Python unittest verification suites.',
        proof: 'Gemini Flow & Portfolio',
        proofLink: 'https://github.com/SriniwasAwasthi/sriniwas-awasthi-portfolio',
      },
      {
        name: 'GitHub Actions CI/CD',
        category: 'quality-tooling',
        description: 'Automated build checks, linting gates, and Netlify continuous deployment.',
        proof: 'CI Workflows on GitHub',
        proofLink: 'https://github.com/SriniwasAwasthi/java-dsa-tracker',
      },
      {
        name: 'SM-2 & AI Prompt Schemas',
        category: 'quality-tooling',
        description: 'Unit-tested SuperMemo SM-2 scheduling and structured Gemini AI review flows.',
        proof: 'Java DSA Tracker (TS)',
        proofLink: 'https://github.com/SriniwasAwasthi/java-dsa-tracker',
      },
      {
        name: 'Git, Husky & Linters',
        category: 'quality-tooling',
        description: 'ESLint 9, Oxlint, Prettier, Husky pre-commit hooks, and clean Git history.',
        proof: 'Public GitHub Profile',
        proofLink: 'https://github.com/SriniwasAwasthi',
      },
    ] as VerifiedSkill[],
  },
];

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = React.useState<string>('all');

  const filteredCategories =
    activeCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative py-24 px-6 md:px-12 lg:px-24 border-t border-border/20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <Reveal delay={0.1}>
          <div className="flex flex-col mb-12">
            <span className="text-xs font-bold tracking-widest text-[#39FF14] uppercase font-mono mb-2 neon-text-glow">
              02 // Technical Competencies
            </span>
            <div className="flex items-center gap-4">
              <h2 id="skills-heading" className="text-3xl md:text-4xl font-heading font-extrabold tracking-tight">
                Verified Technical Skills
              </h2>
              <div className="h-[1px] bg-[#39FF14]/20 flex-grow max-w-[200px] hidden sm:block" />
            </div>
            <p className="text-sm text-muted-foreground mt-3 max-w-2xl">
              Core languages, systems architecture, and testing tools mapped directly to public GitHub repositories.
            </p>
          </div>
        </Reveal>

        {/* Filter Controls */}
        <Reveal delay={0.2}>
          <div className="flex flex-wrap gap-2.5 mb-10">
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className={cn(
                'relative px-5 py-2 rounded-full text-xs font-bold tracking-wide border transition-all duration-300 cursor-pointer select-none',
                activeCategory === 'all'
                  ? 'bg-[#39FF14] text-[#030503] font-black border-[#39FF14] shadow-[0_0_20px_rgba(57,255,20,0.5)] scale-105'
                  : 'bg-[#060806]/90 text-slate-200 border-[#39FF14]/30 hover:border-[#39FF14] hover:text-[#39FF14] hover:bg-[#39FF14]/10',
              )}
            >
              All Competencies
            </button>
            {skillCategories.map((cat) => (
              <button
                type="button"
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  'relative px-5 py-2 rounded-full text-xs font-bold tracking-wide border transition-all duration-300 cursor-pointer select-none',
                  activeCategory === cat.id
                    ? 'bg-[#39FF14] text-[#030503] font-black border-[#39FF14] shadow-[0_0_20px_rgba(57,255,20,0.5)] scale-105'
                    : 'bg-[#060806]/90 text-slate-200 border-[#39FF14]/30 hover:border-[#39FF14] hover:text-[#39FF14] hover:bg-[#39FF14]/10',
                )}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Skill Groups */}
        <motion.div layout className="space-y-12">
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((cat) => {
              const GroupIcon = cat.icon;

              return (
                <motion.div
                  key={cat.id}
                  layout
                  initial={false}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98, y: -15 }}
                  transition={{ duration: 0.35, ease: 'easeInOut' }}
                  className="border border-[#39FF14]/20 bg-[#060806]/80 rounded-2xl p-6 md:p-8 backdrop-blur-md shadow-[0_0_20px_rgba(57,255,20,0.05)]"
                >
                  {/* Category Title */}
                  <div className="flex items-center gap-3 mb-2 pb-4 border-b border-[#39FF14]/20">
                    <GroupIcon className="w-5 h-5 text-[#39FF14]" />
                    <h3 className="font-heading font-bold text-lg text-foreground">{cat.title}</h3>
                  </div>
                  {/* Category Description */}
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-6">
                    {cat.description}
                  </p>

                  {/* Skills Grid — 2 columns on md/lg, 4 on xl so Evidence links never truncate */}
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
                    {cat.skills.map((skill) => {
                      return (
                        <div
                          key={skill.name}
                          className="flex flex-col justify-between p-5 rounded-xl border border-[#39FF14]/20 bg-[#090B09]/80 transition-all duration-300 hover:border-[#39FF14]/60 hover:bg-[#060806] hover:-translate-y-0.5 hover:shadow-[0_0_25px_rgba(57,255,20,0.15)] group"
                        >
                          <div>
                            <div className="flex items-start justify-between gap-2 mb-2">
                              <h4 className="font-heading font-bold text-sm text-foreground group-hover:text-[#39FF14] transition-colors">
                                {skill.name}
                              </h4>
                            </div>
                            <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                              {skill.description}
                            </p>
                          </div>

                          <div className="pt-3 border-t border-[#39FF14]/15">
                            {skill.proofLink ? (
                              <a
                                href={skill.proofLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-between gap-2 text-xs font-mono text-[#39FF14] hover:underline"
                              >
                                <span className="leading-snug">Evidence: {skill.proof}</span>
                                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                              </a>
                            ) : (
                              <div className="flex items-center gap-1.5 text-xs font-mono text-[#39FF14]">
                                <Check className="w-3 h-3 text-[#39FF14] shrink-0" />
                                <span className="leading-snug">Evidence: {skill.proof}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
