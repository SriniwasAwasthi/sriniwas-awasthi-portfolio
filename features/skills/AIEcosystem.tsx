'use client';

import * as React from 'react';
import { Brain, Cpu, Workflow, MessageSquare, ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/animations/Reveal';

const aiWorkflows = [
  {
    title: 'Hybrid Cloud & Offline Speech Routing',
    description:
      'Routes voice audio between Groq Whisper Large V3 Turbo, Google Gemini 2.5 Flash, and local Faster-Whisper INT8 / Moonshine ONNX + Ollama Qwen 3 1.7B fallbacks.',
    icon: MessageSquare,
    badge: 'Gemini Flow',
    repoLabel: 'Inspect gemini-flow',
    repoUrl: 'https://github.com/SriniwasAwasthi/gemini-flow',
  },
  {
    title: 'Structured JSON-Schema AI Code Mentorship',
    description:
      'Uses typed Google Gemini prompt contracts to evaluate Big-O time and space complexity alongside SuperMemo SM-2 spaced repetition review intervals.',
    icon: Brain,
    badge: 'Java DSA Tracker',
    repoLabel: 'Inspect java-dsa-tracker',
    repoUrl: 'https://github.com/SriniwasAwasthi/java-dsa-tracker',
  },
  {
    title: 'Adaptive Study Roadmap Synthesis',
    description:
      'Converts open-ended exam syllabi into structured daily study milestones, spaced review triggers, and interactive topic quizzes with LocalStorage persistence.',
    icon: Workflow,
    badge: 'THINKR AI',
    repoLabel: 'Inspect thinkr-ai',
    repoUrl: 'https://github.com/SriniwasAwasthi/thinkr-ai',
  },
  {
    title: 'AI Tool Comparison & Hackathon Command Center',
    description:
      'Aggregates tech stack recommendations, API scratchpad testing, prompt storage, and task planning inside a unified TypeScript developer workspace.',
    icon: Cpu,
    badge: 'HackForge',
    repoLabel: 'Inspect hackforge',
    repoUrl: 'https://github.com/SriniwasAwasthi/hackforge-ai-command-center',
  },
];

export function AIEcosystem() {
  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null);

  return (
    <section
      id="applied-ai"
      aria-labelledby="applied-ai-heading"
      className="relative py-24 px-6 md:px-12 lg:px-24 bg-card/10 border-t border-border/20 overflow-hidden"
    >
      {/* Absolute floating glow shape */}
      <div className="absolute right-0 top-1/4 w-[30rem] h-[30rem] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <Reveal delay={0.1}>
          <div className="flex flex-col mb-16">
            <span className="text-xs font-bold tracking-widest text-[#39FF14] uppercase font-mono mb-2 neon-text-glow">
              03 // Applied AI Workflows
            </span>
            <div className="flex items-center gap-4">
              <h2 id="applied-ai-heading" className="text-3xl md:text-4xl font-heading font-extrabold tracking-tight">
                Applied AI &amp; Intelligent Workflows
              </h2>
              <div className="h-[1px] bg-[#39FF14]/20 flex-grow max-w-[200px] hidden sm:block" />
            </div>
            <p className="text-sm text-muted-foreground max-w-2xl mt-4 leading-relaxed font-sans">
              Shipped applied AI implementations backed by public source repositories—covering hybrid cloud/local voice routing, structured prompt schemas, and developer tooling.
            </p>
          </div>
        </Reveal>

        {/* AI Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {aiWorkflows.map((item, index) => {
            const Icon = item.icon;
            const isHovered = hoveredIndex === index;

            return (
              <Reveal key={item.title} delay={0.1 * (index + 1)}>
                <div
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className={`p-6 md:p-8 rounded-xl border border-border/60 bg-card/30 backdrop-blur-sm transition-all duration-300 relative group overflow-hidden flex flex-col justify-between h-full ${
                    isHovered
                      ? 'border-primary/30 bg-card/65 shadow-md shadow-primary/5'
                      : 'hover:border-border'
                  }`}
                >
                  <div>
                    {/* Glowing background highlights */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent transition-opacity duration-500 pointer-events-none ${
                        isHovered ? 'opacity-100' : 'opacity-0'
                      }`}
                    />

                    {/* Card Header */}
                    <div className="flex items-start justify-between mb-5">
                      <div
                        className={`p-3 rounded-lg border transition-colors ${
                          isHovered
                            ? 'bg-primary/10 border-primary/20 text-primary'
                            : 'bg-secondary/40 border-border/60 text-muted-foreground'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono font-bold tracking-wider uppercase px-2.5 py-1 rounded bg-secondary/80 text-[#39FF14] border border-[#39FF14]/25">
                        {item.badge}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-base md:text-lg font-heading font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-5">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-border/30">
                    <a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#39FF14] hover:underline"
                    >
                      <span>{item.repoLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
