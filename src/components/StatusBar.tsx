import type { SectionId, VimMode } from '../types';

interface StatusBarProps {
  mode: VimMode;
  locationLabel: string;
  positionLabel: string;
  activeSection: SectionId;
  pendingKey: string | null;
  onOpenSearch: () => void;
  onOpenCommands: () => void;
  onOpenHelp: () => void;
  onCycleFilter: () => void;
  onCycleTheme: () => void;
}

const MODE_STYLES: Record<VimMode, string> = {
  NORMAL: 'bg-[var(--tn-blue)] text-[var(--tn-on-accent)]',
  INSERT: 'bg-[var(--tn-green)] text-[var(--tn-on-accent)]',
  COMMAND: 'bg-[var(--tn-magenta)] text-[var(--tn-on-accent)]',
  HELP: 'bg-[var(--tn-yellow)] text-[var(--tn-on-accent)]',
};

export function StatusBar({
  mode,
  locationLabel,
  positionLabel,
  activeSection,
  pendingKey,
  onOpenSearch,
  onOpenCommands,
  onOpenHelp,
  onCycleFilter,
  onCycleTheme,
}: StatusBarProps) {
  const showFilterHint = activeSection === 'projects' || activeSection === 'stack';

  return (
    <footer className="hidden h-7 shrink-0 items-center justify-between gap-4 border border-[var(--tn-border)] bg-[var(--tn-bg-surface)] text-[11px] sm:flex">
      {/* Left: real interaction mode + current buffer & row cursor */}
      <div className="flex h-full min-w-0 items-center">
        <span
          className={`flex h-full items-center px-2.5 font-bold tracking-wider whitespace-nowrap ${MODE_STYLES[mode]}`}
        >
          {mode}
        </span>
        <span className="truncate px-3 text-[var(--tn-fg)]">{locationLabel}</span>
        {positionLabel && (
          <span className="border-l border-[var(--tn-border-subtle)] px-2.5 text-[var(--tn-fg-muted)] whitespace-nowrap">
            {positionLabel}
          </span>
        )}
        {pendingKey && (
          <span className="border-l border-[var(--tn-border-subtle)] px-2.5 text-[var(--tn-yellow)] whitespace-nowrap">
            {pendingKey}…
          </span>
        )}
      </div>

      {/* Right: actionable context-aware keyhints */}
      <div className="flex h-full items-center gap-1 overflow-hidden pr-1.5">
        <span className="hidden items-center gap-1 px-1.5 text-[var(--tn-fg-muted)] whitespace-nowrap xl:inline-flex">
          <kbd className="text-[var(--tn-cyan)]">j/k</kbd>
          <span>move</span>
        </span>
        <span className="hidden items-center gap-1 px-1.5 text-[var(--tn-fg-muted)] whitespace-nowrap xl:inline-flex">
          <kbd className="text-[var(--tn-cyan)]">h/l</kbd>
          <span>pane</span>
        </span>
        {showFilterHint && (
          <button
            type="button"
            onClick={onCycleFilter}
            className="hidden cursor-pointer items-center gap-1 px-1.5 py-0.5 text-[var(--tn-fg-muted)] transition-colors hover:bg-[var(--tn-bg-highlight)] hover:text-[var(--tn-fg)] whitespace-nowrap md:inline-flex"
          >
            <kbd className="text-[var(--tn-cyan)]">f</kbd>
            <span>filter</span>
          </button>
        )}
        <button
          type="button"
          onClick={onOpenSearch}
          className="inline-flex cursor-pointer items-center gap-1 px-1.5 py-0.5 text-[var(--tn-fg-muted)] transition-colors hover:bg-[var(--tn-bg-highlight)] hover:text-[var(--tn-fg)] whitespace-nowrap"
        >
          <kbd className="text-[var(--tn-cyan)]">/</kbd>
          <span>find</span>
        </button>
        <button
          type="button"
          onClick={onOpenCommands}
          className="inline-flex cursor-pointer items-center gap-1 px-1.5 py-0.5 text-[var(--tn-fg-muted)] transition-colors hover:bg-[var(--tn-bg-highlight)] hover:text-[var(--tn-fg)] whitespace-nowrap"
        >
          <kbd className="text-[var(--tn-cyan)]">:</kbd>
          <span>cmd</span>
        </button>
        <button
          type="button"
          onClick={onCycleTheme}
          className="hidden cursor-pointer items-center gap-1 px-1.5 py-0.5 text-[var(--tn-fg-muted)] transition-colors hover:bg-[var(--tn-bg-highlight)] hover:text-[var(--tn-fg)] whitespace-nowrap lg:inline-flex"
        >
          <kbd className="text-[var(--tn-cyan)]">t</kbd>
          <span>theme</span>
        </button>
        <button
          type="button"
          onClick={onOpenHelp}
          className="inline-flex cursor-pointer items-center gap-1 px-1.5 py-0.5 text-[var(--tn-fg-muted)] transition-colors hover:bg-[var(--tn-bg-highlight)] hover:text-[var(--tn-fg)] whitespace-nowrap"
        >
          <kbd className="text-[var(--tn-yellow)]">?</kbd>
          <span>help</span>
        </button>
      </div>
    </footer>
  );
}
