import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

interface HelpModalProps {
  open: boolean;
  onClose: () => void;
}

const KEY_GROUPS = [
  {
    title: 'Sections & panes',
    items: [
      { keys: '1 - 4', desc: 'Jump to About, Projects, Experience, or Stack' },
      { keys: 'h / ←', desc: 'Focus the pane to the left' },
      { keys: 'l / →', desc: 'Focus the pane to the right' },
      { keys: '0', desc: 'Focus the Explorer sidebar (desktop)' },
    ],
  },
  {
    title: 'Motion & selection',
    items: [
      { keys: 'j / ↓', desc: 'Move selection down or scroll inspector down' },
      { keys: 'k / ↑', desc: 'Move selection up or scroll inspector up' },
      { keys: 'g g', desc: 'Jump to the top of the current list or pane' },
      { keys: 'G', desc: 'Jump to the bottom of the current list or pane' },
      { keys: 'Enter', desc: 'Open, inspect, or copy the highlighted item' },
    ],
  },
  {
    title: 'View controls',
    items: [
      { keys: '[ / ]', desc: 'Switch Project inspector tab (Overview, Architecture, Snippet)' },
      { keys: 'f', desc: 'Cycle category filter (Projects and Stack)' },
      { keys: 'y', desc: 'Yank current project repo URL or email address' },
      { keys: 'Esc', desc: 'Exit insert mode, close modal, or clear active filter' },
    ],
  },
  {
    title: 'Search & commands',
    items: [
      { keys: '/', desc: 'Filter Projects inline, or open global fuzzy search' },
      { keys: ':  or  Ctrl+K', desc: 'Open the command palette' },
      { keys: 't', desc: 'Cycle Tokyo Night theme flavor (night, storm, moon, day)' },
      { keys: '?', desc: 'Toggle this keyboard shortcuts sheet' },
    ],
  },
];

export function HelpModal({ open, onClose }: HelpModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (open) {
      requestAnimationFrame(() => closeBtnRef.current?.focus());
    }
  }, [open]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Keyboard shortcuts"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--tn-backdrop)] p-3 sm:p-6"
    >
      <div className="relative flex max-h-[84vh] w-full max-w-3xl flex-col border border-[var(--tn-yellow)] bg-[var(--tn-bg)]">
        <div className="pointer-events-none absolute -top-[8px] left-3 bg-[var(--tn-bg)] px-1.5 text-[11px] leading-none font-medium text-[var(--tn-yellow)]">
          Keybindings
        </div>

        <div className="flex items-center justify-between border-b border-[var(--tn-border-subtle)] bg-[var(--tn-bg-surface)] px-4 py-2.5">
          <h2 className="text-xs font-semibold text-[var(--tn-fg)]">Keyboard navigation reference</h2>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close shortcuts"
            className="inline-flex cursor-pointer items-center gap-1.5 px-2 py-1 text-xs text-[var(--tn-fg-muted)] hover:text-[var(--tn-fg)]"
          >
            <span>Esc</span>
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="tui-scroll grid grid-cols-1 gap-6 overflow-y-auto p-5 md:grid-cols-2">
          {KEY_GROUPS.map((group) => (
            <section key={group.title} className="space-y-2.5">
              <h3 className="text-xs font-semibold text-[var(--tn-magenta)]">{group.title}</h3>
              <dl className="space-y-2 text-xs">
                {group.items.map((item) => (
                  <div
                    key={item.keys}
                    className="grid grid-cols-[104px_1fr] items-baseline gap-2.5"
                  >
                    <dt className="font-medium text-[var(--tn-cyan)] whitespace-nowrap">
                      {item.keys}
                    </dt>
                    <dd className="leading-relaxed text-[var(--tn-fg-secondary)]">{item.desc}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>

        <div className="border-t border-[var(--tn-border-subtle)] bg-[var(--tn-bg-surface)] px-4 py-2 text-[11px] text-[var(--tn-fg-muted)]">
          Try commands like <span className="text-[var(--tn-fg)]">:theme storm</span>,{' '}
          <span className="text-[var(--tn-fg)]">:copy email</span>,{' '}
          <span className="text-[var(--tn-fg)]">:copy github</span>, or{' '}
          <span className="text-[var(--tn-fg)]">:resume</span> inside the command palette.
        </div>
      </div>
    </div>
  );
}
