import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { GlassSurface } from './GlassSurface';

export interface SegmentedOption<T extends string> {
  value: T;
  label: ReactNode;
  ariaLabel?: string;
}

export interface GlassSegmentedControlProps<T extends string> {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  className?: string;
  size?: 'sm' | 'md';
}

/**
 * Accessible Liquid Glass segmented control for mode, theme, and language switching.
 */
export function GlassSegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  className,
  size = 'md',
}: GlassSegmentedControlProps<T>) {
  return (
    <GlassSurface
      role="radiogroup"
      aria-label={ariaLabel}
      variant="subtle"
      className={cn(
        'inline-flex items-center gap-1 p-1 rounded-[var(--cf-radius-pill)]',
        className,
      )}
    >
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={option.ariaLabel}
            onClick={() => onChange(option.value)}
            className={cn(
              'relative rounded-[var(--cf-radius-pill)] font-medium transition-all cursor-pointer select-none',
              'duration-[var(--cf-duration-fast)] ease-[var(--cf-ease-standard)]',
              size === 'sm' ? 'min-h-8 px-3 text-xs' : 'min-h-9 px-4 text-sm',
              selected
                ? 'bg-[var(--cf-bg-surface)] text-[var(--cf-text-primary)] shadow-[var(--cf-shadow-sm)]'
                : 'text-[var(--cf-text-secondary)] hover:text-[var(--cf-text-primary)]',
            )}
          >
            {option.label}
          </button>
        );
      })}
    </GlassSurface>
  );
}
