import { NAV_SECTIONS, PROFILE } from '../data/portfolio';
import type { SectionId } from '../types';

interface TopBarProps {
  activeSection: SectionId;
  onSelectSection: (section: SectionId) => void;
  onOpenCommands: () => void;
  onBrandClick?: () => void;
}

export function TopBar({
  activeSection,
  onSelectSection,
  onOpenCommands,
  onBrandClick,
}: TopBarProps) {
  return (
    <header className="shrink-0 border border-[var(--tn-border)] bg-[var(--tn-bg-surface)]">
      {/* Strict 3-zone single-row top bar */}
      <div className="flex h-10 items-center justify-between gap-8 px-3 sm:px-4">
        {/* Zone 1: Single-element wordmark */}
        <button
          type="button"
          onClick={() => {
            onBrandClick?.();
            onSelectSection('about');
          }}
          className="cursor-pointer text-sm font-semibold tracking-tight text-[var(--tn-fg)] transition-colors duration-150 hover:text-[var(--tn-blue)] whitespace-nowrap shrink-0"
        >
          {PROFILE.handle}
        </button>

        {/* Zone 2: 5 concise single-line section links (desktop & tablet) */}
        <nav
          aria-label="Primary sections"
          role="tablist"
          className="hidden h-full items-center gap-1 md:flex"
        >
          {NAV_SECTIONS.map((section) => {
            const isActive = section.id === activeSection;
            return (
              <button
                key={section.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectSection(section.id)}
                className={`relative flex h-full cursor-pointer items-center gap-1.5 px-3 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[var(--tn-bg-highlight)] text-[var(--tn-blue)]'
                    : 'text-[var(--tn-fg-muted)] hover:bg-[var(--tn-bg)] hover:text-[var(--tn-fg)]'
                }`}
              >
                <span className={isActive ? 'text-[var(--tn-cyan)]' : 'text-[var(--tn-fg-gutter)]'}>
                  {section.key}
                </span>
                <span>{section.label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-[2px] bg-[var(--tn-blue)]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <button
          type="button"
          onClick={onOpenCommands}
          aria-label="Open command palette"
          className="flex cursor-pointer items-center gap-2 border border-[var(--tn-border)] bg-[var(--tn-bg)] px-3 py-1.5 text-xs font-medium text-[var(--tn-fg)] transition-colors duration-150 hover:border-[var(--tn-blue)] hover:text-[var(--tn-blue)] whitespace-nowrap shrink-0"
        >
          <span>Commands</span>
          <span className="hidden text-[11px] text-[var(--tn-fg-muted)] sm:inline">:</span>
        </button>
      </div>

      {/* Compact single-row scrollable tab strip on mobile */}
      <nav
        aria-label="Primary sections mobile"
        className="tui-scroll flex items-center overflow-x-auto border-t border-[var(--tn-border-subtle)] md:hidden"
      >
        {NAV_SECTIONS.map((section) => {
          const isActive = section.id === activeSection;
          return (
            <button
              key={section.id}
              type="button"
              onClick={() => onSelectSection(section.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex h-10 shrink-0 cursor-pointer items-center gap-1.5 border-b-2 px-3.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 ${
                isActive
                  ? 'border-[var(--tn-blue)] bg-[var(--tn-bg-highlight)] text-[var(--tn-blue)]'
                  : 'border-transparent text-[var(--tn-fg-muted)] hover:text-[var(--tn-fg)]'
              }`}
            >
              <span className="text-[var(--tn-fg-gutter)]">{section.key}</span>
              <span>{section.label}</span>
            </button>
          );
        })}
      </nav>
    </header>
  );
}
