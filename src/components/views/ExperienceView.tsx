import { useEffect, useRef, type RefObject } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import { EXPERIENCE } from '../../data/portfolio';
import type { PaneId } from '../../types';
import { TuiPane } from '../TuiPane';

interface ExperienceViewProps {
  selectedId: string;
  focusedPane: PaneId;
  copiedKey: string | null;
  inspectorScrollRef: RefObject<HTMLDivElement | null>;
  onFocusPane: (pane: PaneId) => void;
  onSelect: (id: string) => void;
  onCopyResume: () => void;
  onDownloadResume: () => void;
}

export function ExperienceView({
  selectedId,
  focusedPane,
  copiedKey,
  inspectorScrollRef,
  onFocusPane,
  onSelect,
  onCopyResume,
  onDownloadResume,
}: ExperienceViewProps) {
  const rowRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const selectedIdx = Math.max(
    0,
    EXPERIENCE.findIndex((item) => item.id === selectedId),
  );
  const selected = EXPERIENCE[selectedIdx] ?? EXPERIENCE[0];

  useEffect(() => {
    rowRefs.current[selected.id]?.scrollIntoView({ block: 'nearest' });
  }, [selected.id]);

  const isPrimaryFocused = focusedPane === 'primary';
  const isInspectorFocused = focusedPane === 'inspector';

  const inspectorFooter = (
    <div className="flex flex-wrap items-center gap-2 bg-[var(--tn-bg-surface)] px-4 py-2 text-xs">
      <button
        type="button"
        onClick={onCopyResume}
        className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 border border-[var(--tn-border)] bg-[var(--tn-bg)] px-3 py-1 text-xs font-medium text-[var(--tn-fg)] transition-colors hover:border-[var(--tn-blue)] hover:text-[var(--tn-blue)] whitespace-nowrap"
      >
        {copiedKey === 'resume' ? (
          <Check className="h-3.5 w-3.5 text-[var(--tn-green)]" aria-hidden="true" />
        ) : (
          <Copy className="h-3 w-3 text-[var(--tn-fg-muted)]" aria-hidden="true" />
        )}
        <span>Copy resume text</span>
      </button>
      <button
        type="button"
        onClick={onDownloadResume}
        className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 border border-[var(--tn-border)] bg-[var(--tn-bg)] px-3 py-1 text-xs font-medium text-[var(--tn-fg)] transition-colors hover:border-[var(--tn-blue)] hover:text-[var(--tn-blue)] whitespace-nowrap"
      >
        <Download className="h-3 w-3 text-[var(--tn-fg-muted)]" aria-hidden="true" />
        <span>Download resume.txt</span>
      </button>
    </div>
  );

  return (
    <div className="grid min-h-0 flex-1 grid-cols-1 gap-2.5 md:grid-cols-[360px_1fr] xl:grid-cols-[400px_1fr]">
      <TuiPane
        title="experience.log"
        paneKey="1"
        meta={`${selectedIdx + 1}/${EXPERIENCE.length}`}
        focused={isPrimaryFocused}
        onFocus={() => onFocusPane('primary')}
        className="max-h-[260px] md:max-h-none"
        bodyClassName="py-1"
      >
        <div role="listbox" aria-label="Career timeline">
          {EXPERIENCE.map((entry, idx) => {
            const isSelected = entry.id === selected.id;
            const isLast = idx === EXPERIENCE.length - 1;
            return (
              <button
                key={entry.id}
                ref={(el) => {
                  rowRefs.current[entry.id] = el;
                }}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onSelect(entry.id);
                  onFocusPane('primary');
                }}
                className={`flex w-full cursor-pointer gap-3 px-3.5 py-3.5 text-left transition-colors duration-100 ${
                  isSelected && isPrimaryFocused
                    ? 'bg-[var(--tn-bg-highlight)]'
                    : isSelected
                      ? 'bg-[var(--tn-bg-surface)]'
                      : 'hover:bg-[var(--tn-bg-surface)]'
                }`}
              >
                {/* ASCII git-log graph column */}
                <div
                  aria-hidden="true"
                  className="flex w-3 shrink-0 flex-col items-center pt-0.5 text-xs leading-none select-none"
                >
                  <span
                    className={
                      isSelected
                        ? 'text-[var(--tn-blue)]'
                        : idx === 0
                          ? 'text-[var(--tn-green)]'
                          : 'text-[var(--tn-teal)]'
                    }
                  >
                    {idx === 0 ? '●' : '○'}
                  </span>
                  {!isLast && <span className="mt-1.5 flex-1 border-r border-[var(--tn-border)]" />}
                </div>

                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-baseline justify-between gap-2 text-[11px]">
                    <span className="text-[var(--tn-orange)]">{entry.hash}</span>
                    <span className="text-[var(--tn-fg-muted)] whitespace-nowrap">
                      {entry.period}
                    </span>
                  </div>
                  <p
                    className={`text-[13px] font-semibold leading-snug ${
                      isSelected ? 'text-[var(--tn-blue)]' : 'text-[var(--tn-fg)]'
                    }`}
                  >
                    {entry.organization}
                  </p>
                  <p className="truncate text-xs text-[var(--tn-fg-secondary)]">{entry.role}</p>
                  <p className="text-[11px] text-[var(--tn-fg-muted)]">
                    {entry.kind} · {entry.duration}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </TuiPane>

      <TuiPane
        title={`Entry · ${selected.hash}`}
        paneKey="2"
        meta={selected.period}
        focused={isInspectorFocused}
        onFocus={() => onFocusPane('inspector')}
        footer={inspectorFooter}
        scrollRef={inspectorScrollRef}
        bodyClassName="p-4 sm:p-6"
      >
        <div className="max-w-[72ch] space-y-6">
          <header className="space-y-2 border-b border-[var(--tn-border-subtle)] pb-4">
            <h1 className="text-xl font-bold tracking-tight text-[var(--tn-fg)]">
              {selected.organization}
            </h1>
            <p className="text-sm font-medium text-[var(--tn-cyan)]">{selected.role}</p>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[var(--tn-fg-muted)]">
              <span>{selected.period}</span>
              <span aria-hidden="true">·</span>
              <span>{selected.duration}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[var(--tn-magenta)]">{selected.scope}</span>
            </div>
          </header>

          {selected.progression && selected.progression.length >= 2 && (
            <div className="border border-[var(--tn-border-subtle)] bg-[var(--tn-bg-dark)] px-4 py-3 text-xs">
              <p className="mb-1.5 text-[11px] text-[var(--tn-fg-muted)]">Progression</p>
              <div className="flex flex-wrap items-center gap-2 text-[var(--tn-fg)]">
                <span className="text-[var(--tn-teal)]">{selected.progression[0]}</span>
                <span aria-hidden="true" className="text-[var(--tn-blue)]">
                  ────────▶
                </span>
                <span className="font-semibold text-[var(--tn-blue)]">
                  {selected.progression[1]}
                </span>
              </div>
            </div>
          )}

          <p className="text-[13px] leading-relaxed text-[var(--tn-fg)]">{selected.summary}</p>

          <section className="space-y-2.5">
            <h2 className="text-xs font-semibold text-[var(--tn-teal)]">Highlights</h2>
            <ul className="space-y-2.5 text-[13px] leading-relaxed text-[var(--tn-fg-secondary)]">
              {selected.achievements.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span aria-hidden="true" className="shrink-0 text-[var(--tn-blue)]">
                    -
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-1.5 border-t border-[var(--tn-border-subtle)] pt-4">
            <h2 className="text-xs font-semibold text-[var(--tn-fg)]">Stack &amp; focus</h2>
            <p className="text-xs leading-relaxed text-[var(--tn-fg-muted)]">
              {selected.stack.join('  ·  ')}
            </p>
          </section>
        </div>
      </TuiPane>
    </div>
  );
}
