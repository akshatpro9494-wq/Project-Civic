import { NavLink } from 'react-router-dom';
import { BookOpen, FolderKanban, Home, MessageSquare, Puzzle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '@/app/routes';
import { GlassNavigation } from '@/components/glass';
import { cn } from '@/utils/cn';

const MOBILE_ITEMS = [
  { to: ROUTES.HOME, key: 'nav.home', Icon: Home, end: true },
  { to: ROUTES.ASSISTANT, key: 'nav.assistant', Icon: MessageSquare, end: false },
  { to: ROUTES.RESOURCES, key: 'nav.resources', Icon: BookOpen, end: false },
  { to: ROUTES.EXTENSIONS, key: 'nav.extensions', Icon: Puzzle, end: false },
  { to: ROUTES.MY_REPORTS, key: 'nav.myReports', Icon: FolderKanban, end: false },
] as const;

export function MobileNav() {
  const { t } = useTranslation();

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 px-3 pb-3 pointer-events-none">
      <div className="pointer-events-auto max-w-md mx-auto">
        <GlassNavigation ariaLabel={t('nav.mobileNavLabel')} className="px-1.5 py-1.5">
          <ul className="grid grid-cols-5 gap-1 list-none m-0 p-0">
            {MOBILE_ITEMS.map(({ to, key, Icon, end }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    cn(
                      'flex flex-col items-center justify-center gap-0.5 min-h-11 rounded-[var(--cf-radius-pill)] px-1 py-1 text-[11px] font-medium no-underline transition-colors',
                      isActive
                        ? 'bg-[var(--cf-bg-surface)] text-[var(--cf-text-primary)] shadow-[var(--cf-shadow-sm)]'
                        : 'text-[var(--cf-text-secondary)] hover:text-[var(--cf-text-primary)]',
                    )
                  }
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="truncate max-w-full">{t(key)}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </GlassNavigation>
      </div>
    </div>
  );
}
