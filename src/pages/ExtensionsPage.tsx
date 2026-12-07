import { Link } from 'react-router-dom';
import { Compass, Download, Globe, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '@/app/routes';
import { Alert } from '@/components/feedback';
import { GlassButton } from '@/components/glass';
import { SectionHeading, StatusBadge } from '@/components/ui';
import type { BrowserTarget } from '@/types';

const BROWSER_TARGETS: Array<{ id: BrowserTarget; badge: string }> = [
  { id: 'opera_gx', badge: 'MV3 • Opera GX' },
  { id: 'chrome', badge: 'MV3 • Chrome' },
  { id: 'edge', badge: 'MV3 • Edge' },
];

export function ExtensionsPage() {
  const { t } = useTranslation();

  return (
    <div className="cf-container py-10 sm:py-14 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <SectionHeading
          eyebrow={t('extensions.eyebrow')}
          title={t('extensions.title')}
          description={t('extensions.subtitle')}
        />
        <Link to={ROUTES.EXTENSIONS_SETUP} className="no-underline shrink-0">
          <GlassButton>{t('extensions.setupGuide')}</GlassButton>
        </Link>
      </div>

      <Alert
        tone="warning"
        title={t('extensions.statusUnavailable')}
        description={t('extensions.statusNote')}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {BROWSER_TARGETS.map(({ id, badge }) => (
          <article key={id} className="cf-surface-card p-6 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="h-10 w-10 rounded-[var(--cf-radius-md)] bg-[var(--cf-color-accent-subtle)] text-[var(--cf-color-accent)] flex items-center justify-center">
                  {id === 'opera_gx' ? (
                    <Compass className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <Globe className="h-5 w-5" aria-hidden="true" />
                  )}
                </div>
                <StatusBadge tone="neutral">{badge}</StatusBadge>
              </div>
              <h2 className="text-lg font-semibold text-[var(--cf-text-primary)]">
                {t(`extensions.targets.${id}.name`)}
              </h2>
              <p className="text-sm text-[var(--cf-text-secondary)] leading-relaxed">
                {t(`extensions.targets.${id}.description`)}
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-[var(--cf-border-subtle)]">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[var(--cf-text-secondary)]">
                  {t('extensions.connectionLabel')}
                </span>
                <span className="font-medium text-[var(--cf-text-primary)]">
                  {t('extensions.connectionUnavailable')}
                </span>
              </div>
              <button
                type="button"
                disabled
                className="w-full min-h-10 inline-flex items-center justify-center gap-2 rounded-[var(--cf-radius-pill)] border border-[var(--cf-border-default)] bg-[var(--cf-bg-surface-muted)] text-sm font-medium text-[var(--cf-text-secondary)] cursor-not-allowed opacity-75"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                {t('extensions.downloadUnavailable')}
              </button>
            </div>
          </article>
        ))}
      </div>

      <div className="cf-surface-card p-6 flex items-start gap-4">
        <ShieldCheck
          className="h-6 w-6 text-[var(--cf-status-success)] shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <div className="space-y-1">
          <h3 className="text-base font-semibold text-[var(--cf-text-primary)]">
            {t('extensions.safetyNoteTitle')}
          </h3>
          <p className="text-sm text-[var(--cf-text-secondary)] leading-relaxed">
            {t('extensions.safetyNoteBody')}
          </p>
        </div>
      </div>
    </div>
  );
}
