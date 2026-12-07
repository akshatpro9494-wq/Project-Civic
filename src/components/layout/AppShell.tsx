import type { ReactNode } from 'react';
import { DesktopNav } from './DesktopNav';
import { Footer } from './Footer';
import { MobileNav } from './MobileNav';

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh flex flex-col bg-[var(--cf-bg-canvas)] text-[var(--cf-text-primary)]">
      <a
        href="#main-content"
        className="cf-sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-[var(--cf-radius-pill)] focus:bg-[var(--cf-color-accent)] focus:text-[var(--cf-color-on-accent)]"
      >
        Skip to content
      </a>
      <DesktopNav />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      <MobileNav />
    </div>
  );
}
