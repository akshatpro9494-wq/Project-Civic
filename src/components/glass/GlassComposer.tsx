import type { FormEvent, ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { GlassSurface } from './GlassSurface';

export interface GlassComposerProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  placeholder: string;
  submitLabel: string;
  inputLabel: string;
  disabled?: boolean;
  leadingSlot?: ReactNode;
  trailingSlot?: ReactNode;
  className?: string;
}

/**
 * Liquid Glass problem/message composer for the Homepage hero and Assistant view.
 */
export function GlassComposer({
  value,
  onChange,
  onSubmit,
  placeholder,
  submitLabel,
  inputLabel,
  disabled = false,
  leadingSlot,
  trailingSlot,
  className,
}: GlassComposerProps) {
  return (
    <form onSubmit={onSubmit} className={cn('w-full', className)}>
      <GlassSurface
        variant="strong"
        className="flex flex-col gap-3 rounded-[var(--cf-radius-xl)] p-3 sm:p-4"
      >
        <label htmlFor="cf-composer-input" className="cf-sr-only">
          {inputLabel}
        </label>
        <textarea
          id="cf-composer-input"
          rows={3}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          className={cn(
            'w-full resize-none bg-transparent text-[var(--cf-text-primary)] placeholder:text-[var(--cf-text-tertiary)]',
            'text-base leading-relaxed focus:outline-none',
          )}
        />
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-[var(--cf-border-subtle)]">
          <div className="flex items-center gap-2">{leadingSlot}</div>
          <div className="flex items-center gap-2">
            {trailingSlot}
            <button
              type="submit"
              disabled={disabled || value.trim().length === 0}
              className={cn(
                'min-h-10 px-5 rounded-[var(--cf-radius-pill)] text-sm font-medium cursor-pointer',
                'bg-[var(--cf-color-accent)] text-[var(--cf-color-on-accent)]',
                'hover:bg-[var(--cf-color-accent-hover)] active:scale-[0.98]',
                'transition-all duration-[var(--cf-duration-fast)]',
                'disabled:opacity-45 disabled:cursor-not-allowed disabled:active:scale-100',
              )}
            >
              {submitLabel}
            </button>
          </div>
        </div>
      </GlassSurface>
    </form>
  );
}
