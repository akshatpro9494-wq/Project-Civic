import type { ReactNode } from 'react';
import { AlertCircle, CheckCircle2, Info, Loader2, ShieldAlert } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface AlertProps {
  tone?: 'info' | 'success' | 'warning' | 'emergency';
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

const ALERT_STYLES: Record<NonNullable<AlertProps['tone']>, string> = {
  info: 'border-[var(--cf-status-info)]/30 bg-[var(--cf-status-info-bg)] text-[var(--cf-text-primary)]',
  success:
    'border-[var(--cf-status-success)]/30 bg-[var(--cf-status-success-bg)] text-[var(--cf-text-primary)]',
  warning:
    'border-[var(--cf-status-warning)]/30 bg-[var(--cf-status-warning-bg)] text-[var(--cf-text-primary)]',
  emergency:
    'border-[var(--cf-status-emergency)]/40 bg-[var(--cf-status-emergency-bg)] text-[var(--cf-text-primary)]',
};

const ALERT_ICON_COLORS: Record<NonNullable<AlertProps['tone']>, string> = {
  info: 'text-[var(--cf-status-info)]',
  success: 'text-[var(--cf-status-success)]',
  warning: 'text-[var(--cf-status-warning)]',
  emergency: 'text-[var(--cf-status-emergency)]',
};

/**
 * Solid-surface alert banner (never translucent glass, per Civic Fluid material placement rules).
 */
export function Alert({ tone = 'info', title, description, action, className }: AlertProps) {
  const Icon =
    tone === 'success'
      ? CheckCircle2
      : tone === 'warning'
        ? AlertCircle
        : tone === 'emergency'
          ? ShieldAlert
          : Info;

  return (
    <div
      role={tone === 'emergency' || tone === 'warning' ? 'alert' : 'status'}
      className={cn(
        'flex flex-col sm:flex-row sm:items-start gap-3 rounded-[var(--cf-radius-lg)] border p-4',
        ALERT_STYLES[tone],
        className,
      )}
    >
      <Icon aria-hidden="true" className={cn('h-5 w-5 shrink-0 mt-0.5', ALERT_ICON_COLORS[tone])} />
      <div className="flex-1 space-y-1">
        <p className="text-sm font-semibold">{title}</p>
        {description && (
          <p className="text-sm text-[var(--cf-text-secondary)] leading-relaxed">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function LoadingSpinner({ label = 'Loading' }: { label?: string }) {
  return (
    <div role="status" aria-live="polite" className="inline-flex items-center gap-2 text-sm text-[var(--cf-text-secondary)]">
      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}

export interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'cf-surface-card flex flex-col items-center justify-center text-center p-8 sm:p-10 gap-3',
        className,
      )}
    >
      {icon && <div className="text-[var(--cf-text-secondary)]">{icon}</div>}
      <h3 className="text-lg font-semibold text-[var(--cf-text-primary)]">{title}</h3>
      <p className="max-w-md text-sm text-[var(--cf-text-secondary)] leading-relaxed">
        {description}
      </p>
      {action && <div className="pt-2">{action}</div>}
    </div>
  );
}

export interface ErrorStateProps {
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
}

export function ErrorState({ title, description, action, className }: ErrorStateProps) {
  return (
    <Alert
      tone="emergency"
      title={title}
      description={description}
      action={action}
      className={className}
    />
  );
}
