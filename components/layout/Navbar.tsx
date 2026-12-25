'use client';

import * as React from 'react';
import { ArrowRight, FileText } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import BorderGlow from '@/components/ui/BorderGlow';
import PillNav from './PillNav';

export function Navbar() {
  const [activeSection, setActiveSection] = React.useState('#home');

  React.useEffect(() => {
    const sectionIds = ['home', 'about', 'skills', 'projects', 'github', 'contact'];

    let rafId: number | null = null;

    const updateActiveSection = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      if (scrollY < 100) {
        setActiveSection('#home');
        return;
      }

      if (scrollY + windowHeight >= documentHeight - 60) {
        setActiveSection('#contact');
        return;
      }

      let currentSection = '#home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= windowHeight * 0.38) {
            currentSection = `#${id}`;
          }
        }
      }

      setActiveSection(currentSection);
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        updateActiveSection();
        rafId = null;
      });
    };

    const handleHashChange = () => {
      if (window.location.hash && sectionIds.includes(window.location.hash.slice(1))) {
        setActiveSection(window.location.hash);
      }
      setTimeout(updateActiveSection, 80);
    };

    updateActiveSection();

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    window.addEventListener('hashchange', handleHashChange);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      window.removeEventListener('hashchange', handleHashChange);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  const logoNode = (
    <div className="flex items-center gap-2 font-heading font-bold text-xl tracking-tight text-foreground select-none whitespace-nowrap shrink-0">
      <span className="bg-primary text-primary-foreground w-8 h-8 rounded-lg flex items-center justify-center font-extrabold shrink-0">
        {siteConfig.shortName}
      </span>
      <span className="hidden sm:inline-block font-bold">
        <span className="text-white">Sri</span>
        <span className="text-[#39FF14]">niwas</span>
      </span>
    </div>
  );

  const rightActions = (
    <>
      {/* Resume Button with BorderGlow */}
      <BorderGlow
        borderRadius={9999}
        glowColor="111 100 54"
        backgroundColor="transparent"
        glowIntensity={1.0}
        glowRadius={24}
        edgeSensitivity={40}
        colors={['#39FF14', '#7CFF6B', '#50FA7B']}
      >
        <a
          href="/Sriniwas_Awasthi_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          download="Sriniwas_Awasthi_Resume.pdf"
          className={cn(
            buttonVariants({ variant: 'outline', size: 'sm' }),
            'gap-1.5 text-xs rounded-full cursor-pointer hover:bg-accent border-0 bg-transparent py-1.5 px-3.5 h-9 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#39FF14]',
          )}
        >
          <FileText className="w-3.5 h-3.5 text-[#39FF14]" />
          Resume
        </a>
      </BorderGlow>

      {/* Contact Button */}
      <a
        href="#contact"
        className="inline-flex items-center justify-center gap-1.5 text-xs rounded-full cursor-pointer bg-[#39FF14] hover:bg-[#7CFF6B] text-[#030503] py-1.5 px-3.5 h-9 font-bold shadow-[0_0_14px_rgba(57,255,20,0.22)] hover:shadow-[0_0_20px_rgba(57,255,20,0.38)] transition-all duration-300 border-0 select-none whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#39FF14]"
      >
        Contact
        <ArrowRight className="w-3.5 h-3.5" />
      </a>
    </>
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] py-3 bg-background/85 backdrop-blur-md border-b border-border/50 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6">
        <PillNav
          logo={logoNode}
          items={siteConfig.navItems}
          mobileItems={siteConfig.navItems}
          activeHref={activeSection}
          rightActions={rightActions}
          ease="power2.easeOut"
          baseColor="var(--background)"
          pillColor="var(--secondary)"
          pillTextColor="var(--muted-foreground)"
          hoveredPillTextColor="var(--foreground)"
          initialLoadAnimation={false}
        />
      </div>
    </header>
  );
}
