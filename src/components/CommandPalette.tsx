import { useEffect, useMemo, useRef, useState } from 'react';
import { X } from 'lucide-react';

export interface PaletteAction {
  id: string;
  label: string;
  detail: string;
  group: string;
  keywords?: string;
  command?: string;
  hidden?: boolean;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  initialMode: 'find' | 'command';
  actions: PaletteAction[];
  onClose: () => void;
  onUnknownCommand?: (raw: string) => void;
}

function scoreAction(rawQuery: string, action: PaletteAction): number {
  const q = rawQuery.trim().replace(/^:/, '').toLowerCase();
  if (!q) return action.hidden ? -1 : 100;

  const haystack = `${action.command ?? ''} ${action.label} ${action.detail} ${action.group} ${action.keywords ?? ''}`.toLowerCase();
  const labelLower = action.label.toLowerCase();
  const cmdLower = (action.command ?? '').toLowerCase();

  if (cmdLower === q) return action.hidden ? 950 : 1050;
  if (labelLower === q) return action.hidden ? 900 : 1000;
  if (action.hidden) {
    // Only surface hidden easter eggs on direct command/keyword substring matches
    const hiddenText = `${cmdLower} ${(action.keywords ?? '').toLowerCase()}`;
    if (cmdLower.startsWith(q)) return 420;
    if (q.length >= 2 && hiddenText.includes(q)) return 260;
    return -1;
  }
  if (cmdLower.startsWith(q)) return 850;
  if (labelLower.startsWith(q)) return 800;

  const subIdx = haystack.indexOf(q);
  if (subIdx !== -1) return 600 - subIdx * 0.5;

  // Subsequence fuzzy match
  let qi = 0;
  let score = 0;
  let streak = 0;
  for (let hi = 0; hi < haystack.length && qi < q.length; hi++) {
    if (haystack[hi] === q[qi]) {
      const isBoundary = hi === 0 || /[\s/._:-]/.test(haystack[hi - 1]);
      streak += 1;
      score += 12 + streak * 4 + (isBoundary ? 10 : 0);
      qi += 1;
    } else {
      streak = 0;
    }
  }

  return qi === q.length ? score : -1;
}

export function CommandPalette({
  open,
  initialMode,
  actions,
  onClose,
  onUnknownCommand,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const rowRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open, initialMode]);

  const filtered = useMemo(() => {
    const scored = actions
      .map((action) => ({ action, score: scoreAction(query, action) }))
      .filter((item) => item.score >= 0);

    if (query.trim()) {
      scored.sort((a, b) => b.score - a.score);
    } else if (initialMode === 'command') {
      // Prioritize navigation & commands when invoked via ':'
      const order: Record<string, number> = {
        Section: 0,
        Command: 1,
        Theme: 2,
        Project: 3,
        Experience: 4,
        Skill: 5,
      };
      scored.sort((a, b) => (order[a.action.group] ?? 9) - (order[b.action.group] ?? 9));
    }

    return scored.map((item) => item.action);
  }, [actions, query, initialMode]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (open) {
      rowRefs.current[selectedIndex]?.scrollIntoView({ block: 'nearest' });
    }
  }, [open, selectedIndex]);

  if (!open) return null;

  const prefix = initialMode === 'command' || query.startsWith(':') ? ':' : '/';
  const title = initialMode === 'command' ? 'Command Palette' : 'Find';

  function executeSelected(index = selectedIndex) {
    const target = filtered[index];
    if (!target) {
      const cleaned = query.trim().replace(/^:/, '');
      if (cleaned && onUnknownCommand) {
        onClose();
        onUnknownCommand(cleaned);
      }
      return;
    }
    onClose();
    target.run();
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      onClose();
      return;
    }

    if (e.key === 'ArrowDown' || (e.ctrlKey && (e.key === 'n' || e.key === 'j'))) {
      e.preventDefault();
      setSelectedIndex((prev) => (filtered.length === 0 ? 0 : (prev + 1) % filtered.length));
      return;
    }

    if (e.key === 'ArrowUp' || (e.ctrlKey && (e.key === 'p' || e.key === 'k'))) {
      e.preventDefault();
      setSelectedIndex((prev) =>
        filtered.length === 0 ? 0 : (prev - 1 + filtered.length) % filtered.length,
      );
      return;
    }

    if (e.key === 'Enter') {
      e.preventDefault();
      executeSelected();
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--tn-backdrop)] px-3 pt-[10vh] sm:pt-[14vh]"
    >
      <div className="relative flex w-full max-w-2xl flex-col border border-[var(--tn-blue)] bg-[var(--tn-bg)]">
        {/* Floating border label */}
        <div className="pointer-events-none absolute -top-[8px] right-3 left-3 flex items-center justify-between text-[11px] leading-none">
          <span className="bg-[var(--tn-bg)] px-1.5 font-medium text-[var(--tn-magenta)]">
            {title}
          </span>
          <span className="bg-[var(--tn-bg)] px-1.5 text-[var(--tn-fg-muted)]">
            {query.trim()
              ? `${filtered.length} matches`
              : `${filtered.length}/${actions.filter((a) => !a.hidden).length}`}
          </span>
        </div>

        {/* Prompt input */}
        <div className="flex items-center gap-2 border-b border-[var(--tn-border)] bg-[var(--tn-bg-dark)] px-3 py-2.5">
          <span aria-hidden="true" className="text-sm font-bold text-[var(--tn-magenta)]">
            {prefix}
          </span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              initialMode === 'command'
                ? 'Type a command (projects, theme storm, resume, copy email)...'
                : 'Search projects, skills, experience, or commands...'
            }
            aria-label={title}
            className="w-full bg-transparent text-xs text-[var(--tn-fg)] placeholder:text-[var(--tn-fg-gutter)] focus:outline-none sm:text-[13px]"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close palette"
            className="cursor-pointer p-1 text-[var(--tn-fg-muted)] hover:text-[var(--tn-fg)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Results list */}
        <div
          role="listbox"
          aria-label="Matching commands"
          className="tui-scroll max-h-[52vh] overflow-y-auto py-1"
        >
          {filtered.length === 0 ? (
            <p className="px-4 py-6 text-center text-xs text-[var(--tn-fg-muted)]">
              No matching commands or items for “{query}”.
            </p>
          ) : (
            filtered.map((action, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={action.id}
                  ref={(el) => {
                    rowRefs.current[idx] = el;
                  }}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => executeSelected(idx)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-4 px-3 py-2 text-left text-xs transition-colors duration-75 ${
                    isSelected
                      ? 'bg-[var(--tn-bg-highlight)] text-[var(--tn-fg)]'
                      : 'text-[var(--tn-fg-secondary)] hover:bg-[var(--tn-bg-surface)]'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <span
                      aria-hidden="true"
                      className={`w-2.5 shrink-0 ${
                        isSelected ? 'text-[var(--tn-blue)]' : 'text-transparent'
                      }`}
                    >
                      ▸
                    </span>
                    <span
                      className={`shrink-0 font-medium ${
                        isSelected ? 'text-[var(--tn-blue)]' : 'text-[var(--tn-fg)]'
                      }`}
                    >
                      {action.label}
                    </span>
                    <span className="truncate text-[var(--tn-fg-muted)]">{action.detail}</span>
                  </span>
                  <span className="shrink-0 text-[11px] text-[var(--tn-fg-gutter)]">
                    {action.command ? `:${action.command}` : action.group}
                  </span>
                </button>
              );
            })
          )}
        </div>

        {/* Footer hints */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--tn-border-subtle)] bg-[var(--tn-bg-surface)] px-3 py-1.5 text-[11px] text-[var(--tn-fg-muted)]">
          <span>
            <kbd className="text-[var(--tn-cyan)]">↑/↓</kbd> or{' '}
            <kbd className="text-[var(--tn-cyan)]">Ctrl+N/P</kbd> move
          </span>
          <div className="flex items-center gap-3">
            <span>
              <kbd className="text-[var(--tn-cyan)]">Enter</kbd> select
            </span>
            <span>
              <kbd className="text-[var(--tn-yellow)]">Esc</kbd> close
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
