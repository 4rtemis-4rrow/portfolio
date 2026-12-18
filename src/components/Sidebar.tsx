import { ArrowUpRight } from 'lucide-react';
import { NAV_SECTIONS, PROFILE, PROJECTS, THEME_FLAVORS } from '../data/portfolio';
import type { SectionId, ThemeFlavor } from '../types';
import { TuiPane } from './TuiPane';

interface SidebarProps {
  activeSection: SectionId;
  selectedProjectId: string;
  focused: boolean;
  theme: ThemeFlavor;
  onFocus: () => void;
  onSelectSection: (section: SectionId) => void;
  onSelectProject: (projectId: string) => void;
  onCycleTheme: () => void;
  onCopyEmail: () => void;
}

const ANSI_SWATCHES = [
  'bg-[var(--tn-red)]',
  'bg-[var(--tn-orange)]',
  'bg-[var(--tn-yellow)]',
  'bg-[var(--tn-green)]',
  'bg-[var(--tn-teal)]',
  'bg-[var(--tn-cyan)]',
  'bg-[var(--tn-blue)]',
  'bg-[var(--tn-magenta)]',
];

export function Sidebar({
  activeSection,
  selectedProjectId,
  focused,
  theme,
  onFocus,
  onSelectSection,
  onSelectProject,
  onCycleTheme,
  onCopyEmail,
}: SidebarProps) {
  const themeLabel = THEME_FLAVORS.find((f) => f.id === theme)?.label ?? 'tokyonight-night';
  const activeIdx = NAV_SECTIONS.findIndex((s) => s.id === activeSection) + 1;

  return (
    <aside className="hidden min-h-0 flex-col gap-2.5 lg:flex" aria-label="Workspace sidebar">
      <TuiPane
        title="Explorer"
        paneKey="0"
        meta={`${activeIdx}/${NAV_SECTIONS.length}`}
        focused={focused}
        onFocus={onFocus}
        className="flex-1"
        bodyClassName="py-1.5"
      >
        <div className="px-3 pb-1.5 text-[11px] text-[var(--tn-fg-gutter)]">~/4rtemis-4rrow</div>
        <ul role="tree" aria-label="Portfolio buffers" className="text-[13px]">
          {NAV_SECTIONS.map((section) => {
            const isActive = section.id === activeSection;
            const showProjectsTree = section.id === 'projects' && activeSection === 'projects';

            return (
              <li
                key={section.id}
                role="treeitem"
                aria-selected={isActive}
                aria-expanded={showProjectsTree || undefined}
              >
                <button
                  type="button"
                  onClick={() => onSelectSection(section.id)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-2 px-3 py-1.5 text-left transition-colors duration-100 ${
                    isActive
                      ? 'bg-[var(--tn-bg-highlight)] font-medium text-[var(--tn-blue)]'
                      : 'text-[var(--tn-fg-secondary)] hover:bg-[var(--tn-bg-surface)] hover:text-[var(--tn-fg)]'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <span
                      aria-hidden="true"
                      className={`w-2.5 shrink-0 text-xs ${
                        isActive ? 'text-[var(--tn-cyan)]' : 'text-transparent'
                      }`}
                    >
                      ▸
                    </span>
                    <span
                      className={`truncate ${
                        section.isDir && !isActive ? 'text-[var(--tn-cyan)]' : ''
                      }`}
                    >
                      {section.filename}
                    </span>
                  </span>
                  <span className="shrink-0 text-[11px] text-[var(--tn-fg-gutter)]">
                    {section.isDir ? PROJECTS.length : section.key}
                  </span>
                </button>

                {showProjectsTree && (
                  <ul role="group" className="pb-1">
                    {PROJECTS.map((project, idx) => {
                      const isLast = idx === PROJECTS.length - 1;
                      const isSelected = project.id === selectedProjectId;
                      return (
                        <li key={project.id}>
                          <button
                            type="button"
                            onClick={() => onSelectProject(project.id)}
                            className={`flex w-full cursor-pointer items-center gap-1.5 py-1 pr-3 pl-6 text-left text-xs transition-colors duration-100 ${
                              isSelected
                                ? 'font-medium text-[var(--tn-fg)]'
                                : 'text-[var(--tn-fg-muted)] hover:text-[var(--tn-fg)]'
                            }`}
                          >
                            <span aria-hidden="true" className="text-[var(--tn-fg-gutter)]">
                              {isLast ? '└─' : '├─'}
                            </span>
                            <span className="truncate">{project.slug}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </TuiPane>

      <TuiPane title="Profile" className="shrink-0" bodyClassName="p-3 space-y-2.5">
        <dl className="space-y-1.5 text-xs">
          <div className="flex items-baseline justify-between gap-2">
            <dt className="shrink-0 text-[var(--tn-fg-muted)]">name</dt>
            <dd className="truncate text-[var(--tn-fg)]">{PROFILE.name}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <dt className="shrink-0 text-[var(--tn-fg-muted)]">role</dt>
            <dd className="truncate text-[var(--tn-fg)]">{PROFILE.shortRole}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <dt className="shrink-0 text-[var(--tn-fg-muted)]">data</dt>
            <dd className="truncate text-[var(--tn-teal)]">{PROFILE.shortSpecialty}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <dt className="shrink-0 text-[var(--tn-fg-muted)]">focus</dt>
            <dd className="truncate text-[var(--tn-fg)]">{PROFILE.focus}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-2 border-t border-[var(--tn-border-subtle)] pt-1.5">
            <dt className="shrink-0 text-[var(--tn-fg-muted)]">github</dt>
            <dd className="min-w-0">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex max-w-full items-center gap-0.5 truncate text-[var(--tn-cyan)] underline-offset-2 hover:underline"
              >
                <span className="truncate">{PROFILE.githubHandle}</span>
                <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
              </a>
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <dt className="shrink-0 text-[var(--tn-fg-muted)]">mail</dt>
            <dd className="min-w-0">
              <button
                type="button"
                onClick={onCopyEmail}
                title={`Copy ${PROFILE.email}`}
                className="block max-w-full cursor-pointer truncate text-right text-[var(--tn-cyan)] underline-offset-2 hover:underline"
              >
                {PROFILE.email}
              </button>
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <dt className="shrink-0 text-[var(--tn-fg-muted)]">theme</dt>
            <dd className="min-w-0">
              <button
                type="button"
                onClick={onCycleTheme}
                title="Cycle Tokyo Night flavor (press t)"
                className="block max-w-full cursor-pointer truncate text-right text-[var(--tn-magenta)] underline-offset-2 hover:underline"
              >
                {themeLabel}
              </button>
            </dd>
          </div>
        </dl>

        {/* Neofetch-style 8-color ANSI palette bar (click to cycle flavor) */}
        <button
          type="button"
          onClick={onCycleTheme}
          title="Cycle Tokyo Night theme flavor"
          aria-label={`Current theme ${themeLabel}. Click to cycle theme flavor.`}
          className="grid h-2.5 w-full cursor-pointer grid-cols-8 overflow-hidden transition-opacity hover:opacity-85"
        >
          {ANSI_SWATCHES.map((swatch) => (
            <span key={swatch} aria-hidden="true" className={swatch} />
          ))}
        </button>
      </TuiPane>
    </aside>
  );
}
