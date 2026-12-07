import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

export interface StatusBadgeProps {
  children: ReactNode;
  tone?: 'neutral' | 'info' | 'success' | 'warning' | 'emergency';
  className?: string;
}

const TONE_CLASSES: Record<NonNullable<StatusBadgeProps['tone']>, string> = {
  neutral: 'bg-[var(--cf-bg-surface-muted)] text-[var(--cf-text-secondary)]',
  info: 'bg-[var(--cf-status-info-bg)] text-[var(--cf-status-info)]',
  success: 'bg-[var(--cf-status-success-bg)] text-[var(--cf-status-success)]',
  warning: 'bg-[var(--cf-status-warning-bg)] text-[var(--cf-status-warning)]',
  emergency: 'bg-[var(--cf-status-emergency-bg)] text-[var(--cf-status-emergency)]',
};

export function StatusBadge({ children, tone = 'neutral', className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-[var(--cf-radius-pill)] px-3 py-1 text-xs font-medium',
        TONE_CLASSES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeading({ eyebrow, title, description, className }: SectionHeadingProps) {
  return (
    <div className={cn('space-y-2', className)}>
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--cf-color-accent)]">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--cf-text-primary)] leading-[var(--cf-leading-snug)]">
        {title}
      </h2>
      {description && (
        <p className="max-w-2xl text-base text-[var(--cf-text-secondary)] leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
