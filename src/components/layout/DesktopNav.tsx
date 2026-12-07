import { NavLink, Link } from 'react-router-dom';
import { Settings } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '@/app/routes';
import { GlassNavigation, GlassSegmentedControl } from '@/components/glass';
import { usePreferences } from '@/providers';
import type { AppLocale } from '@/schemas';
import { cn } from '@/utils/cn';

const NAV_ITEMS = [
  { to: ROUTES.HOME, key: 'nav.home', end: true },
  { to: ROUTES.ASSISTANT, key: 'nav.assistant', end: false },
  { to: ROUTES.RESOURCES, key: 'nav.resources', end: false },
  { to: ROUTES.EXTENSIONS, key: 'nav.extensions', end: false },
  { to: ROUTES.MY_REPORTS, key: 'nav.myReports', end: false },
] as const;

export function DesktopNav() {
  const { t } = useTranslation();
  const { preferences, setLocale } = usePreferences();

  return (
    <header className="sticky top-0 z-40 pt-3 pb-2">
      <div className="cf-container">
        <GlassNavigation
          ariaLabel={t('nav.primaryNavLabel')}
          className="flex items-center justify-between gap-4"
        >
          <Link
            to={ROUTES.HOME}
            className="pl-2 text-lg font-bold tracking-tight text-[var(--cf-text-primary)] no-underline shrink-0"
          >
            {t('brand.name')}
          </Link>

          <ul className="hidden md:flex items-center gap-1 list-none m-0 p-0">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    cn(
                      'inline-flex items-center min-h-9 px-3.5 rounded-[var(--cf-radius-pill)] text-sm font-medium no-underline transition-colors',
                      isActive
                        ? 'bg-[var(--cf-bg-surface)] text-[var(--cf-text-primary)] shadow-[var(--cf-shadow-sm)]'
                        : 'text-[var(--cf-text-secondary)] hover:text-[var(--cf-text-primary)]',
                    )
                  }
                >
                  {t(item.key)}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 shrink-0">
            <GlassSegmentedControl<AppLocale>
              size="sm"
              ariaLabel={t('language.label')}
              value={preferences.locale}
              onChange={setLocale}
              options={[
                { value: 'en', label: 'EN', ariaLabel: t('language.en') },
                { value: 'hi', label: 'हिं', ariaLabel: t('language.hi') },
              ]}
            />
            <NavLink
              to={ROUTES.SETTINGS}
              aria-label={t('nav.settings')}
              title={t('nav.settings')}
              className={({ isActive }) =>
                cn(
                  'inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors no-underline',
                  isActive
                    ? 'bg-[var(--cf-bg-surface)] text-[var(--cf-text-primary)] shadow-[var(--cf-shadow-sm)]'
                    : 'text-[var(--cf-text-secondary)] hover:text-[var(--cf-text-primary)] hover:bg-[var(--cf-bg-hover)]',
                )
              }
            >
              <Settings className="h-4 w-4" aria-hidden="true" />
            </NavLink>
          </div>
        </GlassNavigation>
      </div>
    </header>
  );
}
