import { useState, type FormEvent } from 'react';
import { useLocation } from 'react-router-dom';
import { MessageSquarePlus, PanelLeft, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { GlassButton, GlassComposer, GlassIconButton } from '@/components/glass';
import { Alert, EmptyState } from '@/components/feedback';
import { StatusBadge } from '@/components/ui';
import { stage1AIProvider } from '@/services';

interface AssistantLocationState {
  initialDraft?: string;
}

export function AssistantPage() {
  const { t } = useTranslation();
  const location = useLocation();
  const locationState = (location.state as AssistantLocationState | null) ?? null;

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [localDrafts, setLocalDrafts] = useState<string[]>(() =>
    locationState?.initialDraft ? [locationState.initialDraft] : [],
  );
  const [composerValue, setComposerValue] = useState('');
  const [attemptedSend, setAttemptedSend] = useState(false);

  const aiAvailability = stage1AIProvider.getAvailability();

  const handleNewConversation = () => {
    setLocalDrafts([]);
    setComposerValue('');
    setAttemptedSend(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = composerValue.trim();
    if (!trimmed) return;
    setLocalDrafts((prev) => [...prev, trimmed]);
    setComposerValue('');
    setAttemptedSend(true);
  };

  return (
    <div className="cf-container py-6 sm:py-8">
      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6 items-start">
        {/* Conversation Sidebar */}
        <aside
          aria-label={t('assistant.conversationsHeading')}
          className={`${sidebarOpen ? 'block' : 'hidden'} lg:block cf-surface-card p-4 space-y-4`}
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-[var(--cf-text-primary)]">
              {t('assistant.conversationsHeading')}
            </h2>
            <GlassButton size="sm" onClick={handleNewConversation}>
              <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
              {t('assistant.newConversation')}
            </GlassButton>
          </div>

          <div className="rounded-[var(--cf-radius-md)] border border-[var(--cf-border-subtle)] bg-[var(--cf-bg-canvas)] p-3 text-xs text-[var(--cf-text-secondary)]">
            {localDrafts.length > 0
              ? `${localDrafts.length} local draft(s) in current session`
              : t('assistant.emptyTitle')}
          </div>
        </aside>

        {/* Main Conversation Area */}
        <section className="cf-surface-card p-4 sm:p-6 flex flex-col gap-5 min-h-[60dvh]">
          <div className="flex items-center justify-between gap-3 border-b border-[var(--cf-border-subtle)] pb-4">
            <div className="flex items-center gap-3">
              <GlassIconButton
                size="sm"
                label={t('assistant.conversationsHeading')}
                className="lg:hidden"
                onClick={() => setSidebarOpen((prev) => !prev)}
              >
                <PanelLeft className="h-4 w-4" aria-hidden="true" />
              </GlassIconButton>
              <h1 className="text-xl font-semibold text-[var(--cf-text-primary)]">
                {t('assistant.title')}
              </h1>
            </div>
            <StatusBadge tone="warning">
              {aiAvailability.configured ? 'Connected' : t('pending.badge')}
            </StatusBadge>
          </div>

          <Alert
            tone="warning"
            title={t('assistant.unavailableTitle')}
            description={t('assistant.unavailableDescription')}
          />

          {/* Local Session Drafts or Empty State */}
          <div className="flex-1 space-y-3">
            {localDrafts.length === 0 ? (
              <EmptyState
                icon={<Sparkles className="h-7 w-7" aria-hidden="true" />}
                title={t('assistant.emptyTitle')}
                description={t('assistant.emptyDescription')}
                className="border-dashed"
              />
            ) : (
              localDrafts.map((entry, idx) => (
                <div
                  key={`${idx}-${entry.slice(0, 12)}`}
                  className="rounded-[var(--cf-radius-lg)] border border-[var(--cf-border-default)] bg-[var(--cf-bg-canvas)] p-4 space-y-2"
                >
                  {idx === 0 && locationState?.initialDraft === entry && (
                    <StatusBadge tone="info">{t('assistant.draftAttached')}</StatusBadge>
                  )}
                  <p className="text-sm text-[var(--cf-text-primary)] whitespace-pre-wrap leading-relaxed">
                    {entry}
                  </p>
                </div>
              ))
            )}

            {attemptedSend && (
              <p className="text-xs text-[var(--cf-text-secondary)]">
                {aiAvailability.stageNote}
              </p>
            )}
          </div>

          <GlassComposer
            value={composerValue}
            onChange={setComposerValue}
            onSubmit={handleSubmit}
            placeholder={t('assistant.composerPlaceholder')}
            inputLabel={t('assistant.composerPlaceholder')}
            submitLabel={t('assistant.send')}
          />
        </section>
      </div>
    </div>
  );
}
