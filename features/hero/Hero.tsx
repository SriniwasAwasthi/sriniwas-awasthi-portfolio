'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Check,
  FileText,
  Layers,
  Cpu,
} from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { cn, copyToClipboard } from '@/lib/utils';
import { siteConfig } from '@/config/site';
import DecryptedText from '@/components/animations/DecryptedText';
import { fetchLiveGitHubStats, TARGET_PUBLIC_REPOS } from '@/lib/github';

const flagshipHighlights = [
  {
    name: 'Gemini Flow',
    stack: 'Python 3.10+ · PyQt6 · Whisper / Gemini 2.5',
    detail: '16 kHz DSP ring buffer + 100+ unittest modules',
    href: '#projects',
  },
  {
    name: 'Java DSA Journey Tracker',
    stack: 'TypeScript 5.8 · React 19 · Express · SM-2',
    detail: 'SuperMemo SM-2 scheduler + Node unit tests',
    href: '#projects',
  },
  {
    name: 'Maison Noir & Solaria',
    stack: 'React 19 · Web Audio API · Canvas2D',
    detail: 'Procedural audio synth & 150-frame scroller',
    href: '#projects',
  },
];

export function Hero() {
  const [copied, setCopied] = React.useState(false);
  const [publicReposCount, setPublicReposCount] = React.useState<number>(TARGET_PUBLIC_REPOS);
  const [contributionsCount, setContributionsCount] = React.useState<number>(436);

  React.useEffect(() => {
    let active = true;
    fetchLiveGitHubStats()
      .then((data) => {
        if (!active) return;
        if (data.publicRepos > 0) {
          setPublicReposCount(data.publicRepos);
        }
        if (data.totalContributions > 0) {
          setContributionsCount(data.totalContributions);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const copyEmail = async () => {
    const emailAddress = siteConfig.links.email.replace('mailto:', '');
    const success = await copyToClipboard(emailAddress);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-6 overflow-hidden md:px-12 lg:px-24"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center w-full z-10">
        {/* Left Side Content */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          <div className="mb-3 cursor-pointer">
            <DecryptedText
              text="Hey there!"
              animateOn="inViewHover"
              revealDirection="center"
              parentClassName="text-4xl sm:text-5xl md:text-6xl font-welcome text-[#5cff3d] block"
              className="text-[#5cff3d] font-bold neon-text-glow"
              encryptedClassName="text-[#5cff3d]/40"
              sequential
              speed={40}
            />
          </div>

          {/* Single Clear Internship Availability Badge */}
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-[#5cff3d]/35 bg-[#5cff3d]/10 text-xs font-semibold tracking-wide text-[#5cff3d] backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#5cff3d] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#5cff3d]"></span>
              </span>
              <span className="font-bold">Available for Summer &amp; Fall 2027 Internships</span>
              <span className="hidden sm:inline-block text-[#5cff3d]/50 shrink-0">•</span>
              <span className="hidden sm:inline-block font-mono text-xs text-[#5cff3d]/90 shrink-0">
                Bangalore · Hyderabad · Pune · Remote
              </span>
            </div>
          </div>

          {/* Degree & Institution */}
          <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase mb-2 font-heading">
            B.E. Computer Science &amp; Engineering · Expected June 2028 · P.D.A College of Engineering, Kalaburagi
          </p>

          {/* Main Headline */}
          <h1
            id="hero-heading"
            className="text-4xl sm:text-5xl md:text-6xl font-heading font-extrabold tracking-tight mb-4 leading-none"
          >
            <span className="text-[#5cff3d] neon-text-glow">Sriniwas Awasthi</span>
          </h1>

          {/* Supporting Headline — unambiguous student/intern level + stack */}
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground/90 mb-5">
            CS Undergraduate (2028) &amp; Full-Stack Builder | TypeScript, Java &amp; Applied AI
          </h2>

          {/* Value Prop */}
          <p className="text-base text-muted-foreground max-w-xl mb-8 leading-relaxed">
            Building full-stack TypeScript/Next.js web applications, Python/PyQt6 desktop AI tooling, and Java/C++ algorithmic study systems backed by automated tests and public repositories.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4 mb-8 w-full sm:w-auto">
            <Link
              href="#projects"
              className={cn(
                buttonVariants({ size: 'lg' }),
                'w-full sm:w-auto rounded-full bg-[#39FF14] text-[#030503] hover:bg-[#7CFF6B] text-sm font-extrabold tracking-wide shadow-[0_0_16px_rgba(57,255,20,0.22)] hover:shadow-[0_0_24px_rgba(57,255,20,0.38)] transition-all duration-300 cursor-pointer justify-center',
              )}
            >
              View Case Studies
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>

            <a
              href="/Sriniwas_Awasthi_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="Sriniwas_Awasthi_Resume.pdf"
              className={cn(
                buttonVariants({ variant: 'outline', size: 'lg' }),
                'w-full sm:w-auto rounded-full text-sm font-semibold tracking-wide border border-[#39FF14]/30 hover:border-[#39FF14] hover:bg-[#39FF14]/10 hover:text-[#39FF14] transition-all duration-300 cursor-pointer justify-center backdrop-blur-md gap-2',
              )}
            >
              <FileText className="w-4 h-4 text-[#39FF14]" />
              Resume (PDF)
            </a>

            <Link
              href="#contact"
              className={cn(
                buttonVariants({ variant: 'outline', size: 'lg' }),
                'w-full sm:w-auto rounded-full text-sm font-semibold tracking-wide border border-[#39FF14]/30 hover:border-[#39FF14] hover:bg-[#39FF14]/10 hover:text-[#39FF14] transition-all duration-300 cursor-pointer justify-center backdrop-blur-md',
              )}
            >
              Contact Me
            </Link>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-5">
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors duration-200"
              aria-label="GitHub Profile"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors duration-200"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors duration-200 font-medium border border-border/40 hover:border-border px-3 py-1.5 rounded-full cursor-pointer bg-background/30 backdrop-blur-sm"
              aria-label="Copy Email Address"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Side - Featured Work & Live GitHub Highlights */}
        <div className="lg:col-span-5 w-full flex justify-center">
          <div
            className="w-full max-w-md bg-card/90 border border-[#39FF14]/25 rounded-2xl overflow-hidden shadow-xl backdrop-blur-md"
            aria-label="Selected Work and Activity"
          >
            {/* Card Header */}
            <div className="flex items-center justify-between px-5 py-3.5 bg-secondary/40 border-b border-border/70">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-foreground">
                <Layers className="w-4 h-4 text-[#39FF14]" />
                <span>Selected Work &amp; Activity</span>
              </div>
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-mono text-[#39FF14] hover:underline"
              >
                <span>@SriniwasAwasthi</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Verified Snapshot Metrics */}
            <div className="grid grid-cols-3 divide-x divide-border/60 border-b border-border/60 bg-[#050805]">
              <div className="p-4 text-center">
                <span className="text-xl font-heading font-extrabold text-[#39FF14] block">
                  {publicReposCount}
                </span>
                <span className="text-xs font-mono text-muted-foreground">Public Repos</span>
              </div>
              <div className="p-4 text-center">
                <span className="text-xl font-heading font-extrabold text-foreground block">
                  {contributionsCount}
                </span>
                <span className="text-xs font-mono text-muted-foreground">1Y Commits</span>
              </div>
              <div className="p-4 text-center">
                <span className="text-xl font-heading font-extrabold text-foreground block">
                  2028
                </span>
                <span className="text-xs font-mono text-muted-foreground">B.E. CSE</span>
              </div>
            </div>

            {/* Flagship Systems Summary */}
            <div className="p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-muted-foreground uppercase tracking-wider">
                <Cpu className="w-3.5 h-3.5 text-[#39FF14]" />
                <span>Featured Flagship Systems</span>
              </div>

              <div className="space-y-2.5">
                {flagshipHighlights.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="block p-3 rounded-xl border border-border/50 bg-[#090d09]/90 hover:border-[#39FF14]/50 transition-colors group"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-heading font-bold text-foreground group-hover:text-[#39FF14] transition-colors">
                        {item.name}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-[#39FF14] transition-colors shrink-0" />
                    </div>
                    <p className="text-xs font-mono text-[#7CFF6B] mt-0.5">{item.stack}</p>
                    <p className="text-xs text-muted-foreground mt-1">{item.detail}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
