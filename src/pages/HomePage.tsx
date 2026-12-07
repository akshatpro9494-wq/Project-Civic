import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  GraduationCap,
  HeartPulse,
  ShieldCheck,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '@/app/routes';
import { GlassButton, GlassComposer } from '@/components/glass';
import { Alert } from '@/components/feedback';
import { SectionHeading } from '@/components/ui';

const CATEGORIES = [
  { key: 'education', Icon: GraduationCap },
  { key: 'health_awareness', Icon: HeartPulse },
  { key: 'public_safety', Icon: ShieldCheck },
  { key: 'civic_issues', Icon: Building2 },
] as const;

export function HomePage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [draft, setDraft] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    navigate(ROUTES.ASSISTANT, { state: { initialDraft: trimmed } });
  };

  return (
    <div className="py-10 sm:py-16 space-y-16 sm:space-y-24">
      {/* Editorial Hero */}
      <section className="cf-container">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--cf-color-accent)]">
            {t('home.heroEyebrow')}
          </p>
          <h1 className="text-[var(--cf-text-hero)] font-bold tracking-tight text-[var(--cf-text-primary)] leading-[var(--cf-leading-tight)]">
            {t('home.heroTitle')}
          </h1>
          <p className="text-base sm:text-lg text-[var(--cf-text-secondary)] leading-relaxed max-w-2xl mx-auto">
            {t('home.heroSubtitle')}
          </p>

          <div className="pt-2 text-left">
            <GlassComposer
              value={draft}
              onChange={setDraft}
              onSubmit={handleSubmit}
              placeholder={t('home.composerPlaceholder')}
              inputLabel={t('home.composerInputLabel')}
              submitLabel={t('home.getAssistance')}
            />
          </div>

          <p className="text-xs text-[var(--cf-text-tertiary)] pt-1">
            {t('brand.disclaimer')}
          </p>
        </div>
      </section>

      {/* Four Focus Categories */}
      <section aria-labelledby="categories-heading" className="cf-container space-y-8">
        <SectionHeading title={t('home.categoriesHeading')} className="max-w-xl" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {CATEGORIES.map(({ key, Icon }) => (
            <article
              key={key}
              className="cf-surface-card p-6 flex items-start gap-4 transition-colors hover:border-[var(--cf-border-strong)]"
            >
              <div className="h-11 w-11 rounded-[var(--cf-radius-md)] bg-[var(--cf-color-accent-subtle)] text-[var(--cf-color-accent)] flex items-center justify-center shrink-0">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-semibold text-[var(--cf-text-primary)]">
                  {t(`home.categories.${key}.title`)}
                </h3>
                <p className="text-sm text-[var(--cf-text-secondary)] leading-relaxed">
                  {t(`home.categories.${key}.description`)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Grievance Bridge Introduction */}
      <section className="cf-container">
        <div className="cf-surface-card p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <SectionHeading
              eyebrow={t('home.bridge.eyebrow')}
              title={t('home.bridge.title')}
              description={t('home.bridge.description')}
            />
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link to={ROUTES.EXTENSIONS} className="no-underline">
                <GlassButton variant="accent">
                  {t('home.bridge.exploreExtensions')}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </GlassButton>
              </Link>
              <Link to={ROUTES.HOW_IT_WORKS} className="no-underline">
                <GlassButton variant="default">{t('home.bridge.learnHowItWorks')}</GlassButton>
              </Link>
            </div>
          </div>

          <div className="lg:max-w-xs w-full">
            <Alert
              tone="info"
              title={t('brand.tagline')}
              description={t('brand.disclaimer')}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
