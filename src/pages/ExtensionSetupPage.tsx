import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '@/app/routes';
import { GlassButton } from '@/components/glass';
import { SectionHeading } from '@/components/ui';

export function ExtensionSetupPage() {
  const { t } = useTranslation();
  const steps = t('extensions.setup.steps', { returnObjects: true }) as string[];

  return (
    <div className="cf-container py-10 sm:py-14 max-w-3xl space-y-8">
      <Link to={ROUTES.EXTENSIONS} className="inline-block no-underline">
        <GlassButton size="sm">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t('nav.extensions')}
        </GlassButton>
      </Link>

      <SectionHeading
        eyebrow={t('extensions.eyebrow')}
        title={t('extensions.setup.title')}
        description={t('extensions.setup.subtitle')}
      />

      <ol className="cf-surface-card p-6 sm:p-8 space-y-4 list-decimal list-inside">
        {Array.isArray(steps) &&
          steps.map((step, index) => (
            <li key={index} className="text-sm sm:text-base text-[var(--cf-text-primary)] leading-relaxed">
              {step}
            </li>
          ))}
      </ol>
    </div>
  );
}
