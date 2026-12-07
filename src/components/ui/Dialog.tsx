import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  className?: string;
}

/**
 * Accessible modal dialog built on the native HTML <dialog> element.
 */
export function Dialog({ open, onClose, title, children, className }: DialogProps) {
  const ref = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-labelledby="cf-dialog-title"
      className={cn(
        'm-auto max-w-lg w-[calc(100%-2rem)] rounded-[var(--cf-radius-xl)] border border-[var(--cf-border-default)]',
        'bg-[var(--cf-bg-surface)] p-6 text-[var(--cf-text-primary)] shadow-[var(--cf-shadow-lg)]',
        'backdrop:bg-black/40',
        className,
      )}
    >
      <div className="flex items-start justify-between gap-4 mb-4">
        <h2 id="cf-dialog-title" className="text-lg font-semibold">
          {title}
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-[var(--cf-bg-hover)] cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      {children}
    </dialog>
  );
}
