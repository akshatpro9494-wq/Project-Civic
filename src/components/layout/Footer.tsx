import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '@/app/routes';

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="border-t border-[var(--cf-border-default)] bg-[var(--cf-bg-surface)] mt-16 pb-24 md:pb-8">
      <div className="cf-container py-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-base font-bold tracking-tight text-[var(--cf-text-primary)]">
              {t('brand.name')}
            </p>
            <p className="text-xs text-[var(--cf-text-secondary)] max-w-xl">
              {t('brand.disclaimer')}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <Link
              to={ROUTES.HOW_IT_WORKS}
              className="text-[var(--cf-text-secondary)] hover:text-[var(--cf-text-primary)] no-underline"
            >
              {t('nav.howItWorks')}
            </Link>
            <Link
              to={ROUTES.EXTENSIONS}
              className="text-[var(--cf-text-secondary)] hover:text-[var(--cf-text-primary)] no-underline"
            >
              {t('nav.extensions')}
            </Link>
            <Link
              to={ROUTES.PRIVACY}
              className="text-[var(--cf-text-secondary)] hover:text-[var(--cf-text-primary)] no-underline"
            >
              {t('nav.privacy')}
            </Link>
            <Link
              to={ROUTES.SETTINGS}
              className="text-[var(--cf-text-secondary)] hover:text-[var(--cf-text-primary)] no-underline"
            >
              {t('nav.settings')}
            </Link>
            <Link
              to={ROUTES.SIGN_IN}
              className="text-[var(--cf-text-secondary)] hover:text-[var(--cf-text-primary)] no-underline"
            >
              {t('nav.signIn')}
            </Link>
          </nav>
        </div>

        <p className="text-xs text-[var(--cf-text-tertiary)]">{t('footer.copyright')}</p>
      </div>
    </footer>
  );
}
