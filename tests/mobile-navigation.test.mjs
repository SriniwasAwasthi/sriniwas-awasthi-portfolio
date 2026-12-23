import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { siteConfig } from '../config/site.ts';

test('Mobile Navigation: verifies required 6 sections exist with correct labels and anchors', () => {
  const expectedSections = [
    { label: 'HOME', href: '#home' },
    { label: 'ABOUT', href: '#about' },
    { label: 'SKILLS', href: '#skills' },
    { label: 'PROJECTS', href: '#projects' },
    { label: 'GITHUB', href: '#github' },
    { label: 'CONTACT', href: '#contact' },
  ];

  assert.equal(siteConfig.navItems.length, 6, 'Should have exactly 6 navigation items');

  expectedSections.forEach((expected, idx) => {
    const item = siteConfig.navItems[idx];
    assert.equal(
      item.label.toUpperCase(),
      expected.label,
      `Nav item ${idx} label should match ${expected.label}`
    );
    assert.equal(
      item.href,
      expected.href,
      `Nav item ${idx} href should match ${expected.href}`
    );
  });
});

test('Mobile Navigation Drawer: portals above page sections and avoids tablet collisions', () => {
  const pillNavTsx = fs.readFileSync(path.resolve('components/layout/PillNav.tsx'), 'utf8');
  assert.ok(pillNavTsx.includes('createPortal'), 'Mobile drawer must portal to document.body to prevent backdrop occlusion');
  assert.ok(pillNavTsx.includes('aria-label="Close navigation menu"'), 'Mobile drawer must expose accessible Close button');

  const pillNavCss = fs.readFileSync(path.resolve('components/layout/PillNav.css'), 'utf8');
  assert.ok(pillNavCss.includes('max-width: 1023px'), 'Tablet viewports (<1024px) must use mobile drawer to avoid navbar collisions');
  assert.ok(pillNavCss.includes('min-width: 44px') && pillNavCss.includes('flex-shrink: 0'), 'Logo must never collapse below 44px');
  assert.ok(pillNavCss.includes(':focus-visible'), 'Nav items must render visible keyboard focus rings');
});
