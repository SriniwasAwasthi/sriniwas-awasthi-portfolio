'use client';

import React, { useEffect, useRef, useState, ReactNode } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { gsap } from 'gsap';
import { Menu, X, ArrowRight, FileText } from 'lucide-react';
import './PillNav.css';

interface PillNavItem {
  label: string;
  href: string;
  ariaLabel?: string;
}

interface PillNavProps {
  logo: ReactNode | string;
  logoAlt?: string;
  items: PillNavItem[];
  mobileItems?: PillNavItem[];
  activeHref?: string;
  className?: string;
  ease?: string;
  baseColor?: string;
  pillColor?: string;
  hoveredPillTextColor?: string;
  pillTextColor?: string;
  onMobileMenuClick?: () => void;
  initialLoadAnimation?: boolean;
  rightActions?: ReactNode;
}

const PillNav = ({
  logo,
  logoAlt = 'Logo',
  items,
  mobileItems,
  activeHref,
  className = '',
  ease = 'power3.easeOut',
  baseColor = '#fff',
  pillColor = '#120F17',
  hoveredPillTextColor = '#120F17',
  pillTextColor,
  onMobileMenuClick,
  rightActions,
}: PillNavProps) => {
  const resolvedPillTextColor = pillTextColor ?? baseColor;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const circleRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const tlRefs = useRef<(gsap.core.Timeline | null)[]>([]);
  const activeTweenRefs = useRef<(gsap.core.Tween | null)[]>([]);
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const layout = () => {
      circleRefs.current.forEach((circle) => {
        if (!circle?.parentElement) return;

        const pill = circle.parentElement;
        const rect = pill.getBoundingClientRect();
        const { width: w, height: h } = rect;
        if (w === 0 || h === 0) return;

        const R = ((w * w) / 4 + h * h) / (2 * h);
        const D = Math.ceil(2 * R) + 2;
        const delta = Math.ceil(R - Math.sqrt(Math.max(0, R * R - (w * w) / 4))) + 1;
        const originY = D - delta;

        circle.style.width = `${D}px`;
        circle.style.height = `${D}px`;
        circle.style.bottom = `-${delta}px`;

        gsap.set(circle, {
          xPercent: -50,
          scale: 0,
          transformOrigin: `50% ${originY}px`,
        });

        const label = pill.querySelector('.pill-label');
        const hoverLabel = pill.querySelector('.pill-label-hover');

        if (label) gsap.set(label, { y: 0 });
        if (hoverLabel) gsap.set(hoverLabel, { y: h, opacity: 1 });

        const index = circleRefs.current.indexOf(circle);
        if (index === -1) return;

        tlRefs.current[index]?.kill();
        const tl = gsap.timeline({ paused: true });

        tl.to(circle, { scale: 1.2, xPercent: -50, duration: 2, ease, overwrite: 'auto' }, 0);

        if (label) {
          tl.to(label, { y: -h, duration: 2, ease, overwrite: 'auto' }, 0);
        }

        if (hoverLabel) {
          gsap.set(hoverLabel, { y: h, opacity: 1 });
          tl.to(hoverLabel, { y: 0, opacity: 1, duration: 2, ease, overwrite: 'auto' }, 0);
        }

        tlRefs.current[index] = tl;
      });
    };

    layout();

    const onResize = () => layout();
    window.addEventListener('resize', onResize);

    if (document.fonts?.ready) {
      document.fonts.ready.then(layout).catch(() => {});
    }

    return () => {
      window.removeEventListener('resize', onResize);
      tlRefs.current.forEach((tl) => tl?.kill());
      activeTweenRefs.current.forEach((tw) => tw?.kill());
    };
  }, [items, ease]);

  const handleEnter = (i: number) => {
    const tl = tlRefs.current[i];
    if (!tl) return;
    activeTweenRefs.current[i]?.kill();
    activeTweenRefs.current[i] = tl.tweenTo(tl.duration(), {
      duration: 0.3,
      ease,
      overwrite: 'auto',
    });
  };

  const handleLeave = (i: number) => {
    const tl = tlRefs.current[i];
    if (!tl) return;
    activeTweenRefs.current[i]?.kill();
    activeTweenRefs.current[i] = tl.tweenTo(0, {
      duration: 0.2,
      ease,
      overwrite: 'auto',
    });
  };

  const openMobileMenu = () => {
    setIsMobileMenuOpen(true);
    onMobileMenuClick?.();
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    if (isMobileMenuOpen) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  };

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobileMenuOpen) {
        closeMobileMenu();
        hamburgerRef.current?.focus();
      }
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024 && isMobileMenuOpen) {
        closeMobileMenu();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [isMobileMenuOpen]);

  const isExternalLink = (href: string) =>
    href.startsWith('http://') ||
    href.startsWith('https://') ||
    href.startsWith('//') ||
    href.startsWith('mailto:') ||
    href.startsWith('tel:') ||
    href.startsWith('#');

  const isRouterLink = (href: string) => Boolean(href && !isExternalLink(href));

  const cssVars = {
    ['--base']: baseColor,
    ['--pill-bg']: pillColor,
    ['--hover-text']: hoveredPillTextColor,
    ['--pill-text']: resolvedPillTextColor,
  } as React.CSSProperties;

  const renderLogoContent = () => {
    if (typeof logo === 'string') {
      return (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img src={logo} alt={logoAlt} className="w-full h-full object-cover" />
      );
    }
    return logo;
  };

  const mobileDrawerPortal =
    mounted && isMobileMenuOpen
      ? createPortal(
          <div className="mobile-drawer-root" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
            <div
              className="mobile-menu-backdrop"
              onClick={closeMobileMenu}
              aria-hidden="true"
            />

            <div className="mobile-menu-popover is-open" ref={mobileMenuRef}>
              <div className="mobile-menu-header">
                <span className="text-xs font-mono font-bold tracking-widest uppercase text-[#39FF14] flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#39FF14] animate-pulse" />
                  Navigation
                </span>
                <button
                  type="button"
                  onClick={closeMobileMenu}
                  aria-label="Close navigation menu"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#39FF14]/40 bg-[#060806] text-[#39FF14] hover:border-[#39FF14] hover:bg-[#39FF14]/15 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <ul className="mobile-menu-list">
                {(mobileItems ?? items).map((item, i) => {
                  const isActive = activeHref === item.href;
                  const itemLabel = item.label.toUpperCase();
                  return (
                    <li key={item.href || `mobile-item-${i}`}>
                      {isRouterLink(item.href) ? (
                        <Link
                          href={item.href}
                          className={`mobile-menu-link${isActive ? ' is-active' : ''}`}
                          onClick={closeMobileMenu}
                        >
                          <span className="flex items-center gap-2.5">
                            <span className="text-xs font-mono text-[#39FF14]/80">
                              0{i + 1}
                            </span>
                            <span className="font-heading font-extrabold tracking-wider">{itemLabel}</span>
                          </span>
                          {isActive && (
                            <span className="w-2 h-2 rounded-full bg-[#39FF14] shadow-[0_0_8px_#39FF14]" />
                          )}
                        </Link>
                      ) : (
                        <a
                          href={item.href}
                          className={`mobile-menu-link${isActive ? ' is-active' : ''}`}
                          onClick={closeMobileMenu}
                        >
                          <span className="flex items-center gap-2.5">
                            <span className="text-xs font-mono text-[#39FF14]/80">
                              0{i + 1}
                            </span>
                            <span className="font-heading font-extrabold tracking-wider">{itemLabel}</span>
                          </span>
                          {isActive && (
                            <span className="w-2 h-2 rounded-full bg-[#39FF14] shadow-[0_0_8px_#39FF14]" />
                          )}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>

              <div className="mobile-menu-actions">
                <a
                  href="/Sriniwas_Awasthi_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Sriniwas_Awasthi_Resume.pdf"
                  className="mobile-action-btn mobile-action-resume"
                  onClick={closeMobileMenu}
                >
                  <FileText className="w-3.5 h-3.5" />
                  Resume
                </a>
                <a
                  href="#contact"
                  className="mobile-action-btn mobile-action-contact"
                  onClick={closeMobileMenu}
                >
                  Contact
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <div className="pill-nav-container w-full">
      <nav className={`pill-nav ${className}`} aria-label="Primary" style={cssVars}>
        {items?.[0] && isRouterLink(items[0].href) ? (
          <Link
            className="pill-logo"
            href={items[0].href}
            aria-label="Sriniwas Awasthi - Home"
          >
            {renderLogoContent()}
          </Link>
        ) : (
          <a
            className="pill-logo"
            href={items?.[0]?.href || '#'}
            aria-label="Sriniwas Awasthi - Home"
          >
            {renderLogoContent()}
          </a>
        )}

        <div className="pill-nav-items desktop-only">
          <ul className="pill-list" role="menubar">
            {items.map((item, i) => (
              <li key={item.href || `item-${i}`} role="none">
                {isRouterLink(item.href) ? (
                  <Link
                    role="menuitem"
                    href={item.href}
                    className={`pill${activeHref === item.href ? ' is-active' : ''}`}
                    aria-label={item.ariaLabel || item.label}
                    onMouseEnter={() => handleEnter(i)}
                    onMouseLeave={() => handleLeave(i)}
                    onClick={() => handleLeave(i)}
                  >
                    <span
                      className="hover-circle"
                      aria-hidden="true"
                      ref={(el) => {
                        circleRefs.current[i] = el;
                      }}
                    />
                    <span className="label-stack">
                      <span className="pill-label">{item.label}</span>
                      <span className="pill-label-hover" aria-hidden="true">
                        {item.label}
                      </span>
                    </span>
                  </Link>
                ) : (
                  <a
                    role="menuitem"
                    href={item.href}
                    className={`pill${activeHref === item.href ? ' is-active' : ''}`}
                    aria-label={item.ariaLabel || item.label}
                    onMouseEnter={() => handleEnter(i)}
                    onMouseLeave={() => handleLeave(i)}
                    onClick={() => handleLeave(i)}
                  >
                    <span
                      className="hover-circle"
                      aria-hidden="true"
                      ref={(el) => {
                        circleRefs.current[i] = el;
                      }}
                    />
                    <span className="label-stack">
                      <span className="pill-label">{item.label}</span>
                      <span className="pill-label-hover" aria-hidden="true">
                        {item.label}
                      </span>
                    </span>
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>

        {rightActions && (
          <div className="pill-right-actions desktop-only flex items-center gap-2.5 shrink-0">
            {rightActions}
          </div>
        )}

        <button
          type="button"
          className="mobile-menu-button mobile-only"
          onClick={toggleMobileMenu}
          aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMobileMenuOpen}
          ref={hamburgerRef}
        >
          {isMobileMenuOpen ? (
            <X className="w-5 h-5 text-[#39FF14] transition-all duration-200" />
          ) : (
            <Menu className="w-5 h-5 text-[#39FF14] transition-all duration-200" />
          )}
        </button>
      </nav>

      {mobileDrawerPortal}
    </div>
  );
};

export default PillNav;
