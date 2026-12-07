import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { GlassSurface } from './GlassSurface';

export interface GlassNavigationProps {
  children: ReactNode;
  ariaLabel: string;
  className?: string;
}

/**
 * Floating Liquid Glass navigation container for desktop top bar and mobile bottom dock.
 */
export function GlassNavigation({ children, ariaLabel, className }: GlassNavigationProps) {
  return (
    <nav aria-label={ariaLabel} className="w-full">
      <GlassSurface
        variant="strong"
        className={cn('rounded-[var(--cf-radius-pill)] px-3 py-2', className)}
      >
        {children}
      </GlassSurface>
    </nav>
  );
}

export interface GlassToolbarProps {
  children: ReactNode;
  ariaLabel: string;
  className?: string;
}

/**
 * Liquid Glass floating toolbar for filter bars and secondary action groups.
 */
export function GlassToolbar({ children, ariaLabel, className }: GlassToolbarProps) {
  return (
    <GlassSurface
      role="toolbar"
      aria-label={ariaLabel}
      variant="default"
      className={cn(
        'inline-flex flex-wrap items-center gap-2 rounded-[var(--cf-radius-lg)] px-3 py-2',
        className,
      )}
    >
      {children}
    </GlassSurface>
  );
}
