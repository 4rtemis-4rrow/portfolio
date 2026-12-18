import { useEffect, useRef, type RefObject } from 'react';
import { ArrowUpRight, Check, Copy, Search, X } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';
import type { InspectorTab, PaneId, Project, ProjectCategory } from '../../types';
import { CodeBlock } from '../CodeBlock';
import { TuiPane } from '../TuiPane';

const CATEGORIES: ProjectCategory[] = ['All', 'Systems', 'Backend', 'Frontend', 'Langs'];

const INSPECTOR_TABS: { id: InspectorTab; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'snippet', label: 'Snippet' },
];

function langAccent(lang: string): string {
  if (lang.includes('Rust')) return 'text-[var(--tn-orange)]';
  if (lang.includes('Go')) return 'text-[var(--tn-cyan)]';
  if (lang.includes('Cython') || lang.includes('Python')) return 'text-[var(--tn-green)]';
  if (lang.includes('JavaScript')) return 'text-[var(--tn-yellow)]';
  return 'text-[var(--tn-magenta)]';
}

interface ProjectsViewProps {
  projects: Project[];
  totalCount: number;
  selectedProject: Project | null;
  category: ProjectCategory;
  searchQuery: string;
  inspectorTab: InspectorTab;
  focusedPane: PaneId;
  copiedKey: string | null;
  searchInputRef: RefObject<HTMLInputElement | null>;
  inspectorScrollRef: RefObject<HTMLDivElement | null>;
  onFocusPane: (pane: PaneId) => void;
  onSelectProject: (id: string) => void;
  onSelectCategory: (category: ProjectCategory) => void;
  onSearchChange: (query: string) => void;
  onSelectInspectorTab: (tab: InspectorTab) => void;
  onCopy: (key: string, value: string, label: string) => void;
  onInputFocusChange: (focused: boolean) => void;
}

export function ProjectsView({
  projects,
  totalCount,
  selectedProject,
  category,
  searchQuery,
  inspectorTab,
  focusedPane,
  copiedKey,
  searchInputRef,
  inspectorScrollRef,
  onFocusPane,
  onSelectProject,
  onSelectCategory,
  onSearchChange,
  onSelectInspectorTab,
  onCopy,
  onInputFocusChange,
}: ProjectsViewProps) {
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    if (selectedProject) {
      itemRefs.current[selectedProject.id]?.scrollIntoView({ block: 'nearest' });
    }
  }, [selectedProject]);

  const isPrimaryFocused = focusedPane === 'primary';
  const isInspectorFocused = focusedPane === 'inspector';
  const selectedIdx = selectedProject
    ? projects.findIndex((p) => p.id === selectedProject.id)
    : -1;

  const listHeader = (
    <div className="space-y-2 p-2.5">
      <p className="px-0.5 text-[11px] leading-snug text-[var(--tn-fg-muted)]">
        {PROFILE.projectsDisclaimer}
      </p>

      {/* Category segmented filter */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-0.5"
      >
        {CATEGORIES.map((cat) => {
          const active = cat === category;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectCategory(cat)}
              className={`cursor-pointer px-2 py-1 text-[11px] font-medium whitespace-nowrap transition-colors duration-100 ${
                active
                  ? 'bg-[var(--tn-bg-highlight)] text-[var(--tn-blue)]'
                  : 'text-[var(--tn-fg-muted)] hover:bg-[var(--tn-bg-surface)] hover:text-[var(--tn-fg)]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Inline filter input */}
      <div className="relative flex items-center border border-[var(--tn-border-subtle)] bg-[var(--tn-bg-dark)] focus-within:border-[var(--tn-blue)]">
        <Search
          className="ml-2.5 h-3.5 w-3.5 shrink-0 text-[var(--tn-fg-gutter)]"
          aria-hidden="true"
        />
        <input
          ref={searchInputRef}
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          onFocus={() => {
            onFocusPane('primary');
            onInputFocusChange(true);
          }}
          onBlur={() => onInputFocusChange(false)}
          placeholder="Filter by name or stack..."
          aria-label="Filter projects"
          className="w-full bg-transparent px-2 py-1.5 text-xs text-[var(--tn-fg)] placeholder:text-[var(--tn-fg-gutter)] focus:outline-none"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            aria-label="Clear filter"
            className="mr-1.5 cursor-pointer p-0.5 text-[var(--tn-fg-muted)] hover:text-[var(--tn-fg)]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );

  const inspectorHeader = selectedProject ? (
    <div className="flex flex-wrap items-center justify-between gap-2 px-3">
      <div role="tablist" aria-label="Project details tabs" className="flex items-center gap-1">
        {INSPECTOR_TABS.map((tab) => {
          const active = tab.id === inspectorTab;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectInspectorTab(tab.id)}
              className={`cursor-pointer border-b-2 px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors duration-100 ${
                active
                  ? 'border-[var(--tn-blue)] text-[var(--tn-blue)]'
                  : 'border-transparent text-[var(--tn-fg-muted)] hover:text-[var(--tn-fg)]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      <span className="hidden text-[11px] text-[var(--tn-fg-muted)] sm:inline">
        [ / ] switch tab
      </span>
    </div>
  ) : undefined;

  const inspectorFooter = selectedProject ? (
    <div className="flex flex-wrap items-center justify-between gap-2 bg-[var(--tn-bg-surface)] px-4 py-2 text-xs">
      <div className="flex flex-wrap items-center gap-2">
        <a
          href={selectedProject.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[34px] items-center gap-1.5 bg-[var(--tn-blue)] px-3 py-1 text-xs font-semibold text-[var(--tn-on-accent)] transition-opacity hover:opacity-90 whitespace-nowrap"
        >
          <span>View on GitHub</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>

        <button
          type="button"
          onClick={() =>
            onCopy(`repo-${selectedProject.id}`, selectedProject.repoUrl, 'repository URL')
          }
          className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 border border-[var(--tn-border)] bg-[var(--tn-bg)] px-3 py-1 text-xs font-medium text-[var(--tn-fg)] transition-colors hover:border-[var(--tn-blue)] hover:text-[var(--tn-blue)] whitespace-nowrap"
        >
          {copiedKey === `repo-${selectedProject.id}` ? (
            <Check className="h-3.5 w-3.5 text-[var(--tn-green)]" aria-hidden="true" />
          ) : (
            <Copy className="h-3 w-3 text-[var(--tn-fg-muted)]" aria-hidden="true" />
          )}
          <span>Copy URL</span>
        </button>

        <button
          type="button"
          onClick={() =>
            onCopy(
              `brief-${selectedProject.id}`,
              `${selectedProject.name} (${selectedProject.primaryLang}) - ${selectedProject.tagline}\n${selectedProject.repoUrl}`,
              'project summary',
            )
          }
          className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 px-2.5 py-1 text-xs text-[var(--tn-fg-muted)] transition-colors hover:text-[var(--tn-fg)] whitespace-nowrap"
        >
          {copiedKey === `brief-${selectedProject.id}` ? (
            <Check className="h-3.5 w-3.5 text-[var(--tn-green)]" aria-hidden="true" />
          ) : (
            <Copy className="h-3 w-3" aria-hidden="true" />
          )}
          <span>Copy summary</span>
        </button>
      </div>

      <span className="hidden truncate text-[11px] text-[var(--tn-fg-muted)] xl:inline">
        {selectedProject.repoUrl.replace('https://', '')}
      </span>
    </div>
  ) : undefined;

  return (
    <div className="grid min-h-0 flex-1 grid-cols-1 gap-2.5 md:grid-cols-[330px_1fr] xl:grid-cols-[380px_1fr]">
      <TuiPane
        title="Projects"
        paneKey="1"
        meta={
          projects.length > 0
            ? `${selectedIdx + 1}/${projects.length}${projects.length !== totalCount ? ` of ${totalCount}` : ''}`
            : `0/${totalCount}`
        }
        focused={isPrimaryFocused}
        onFocus={() => onFocusPane('primary')}
        header={listHeader}
        bodyClassName="divide-y divide-[var(--tn-border-subtle)]"
        className="max-h-[340px] md:max-h-none"
      >
        {projects.length === 0 ? (
          <div className="space-y-3 p-5 text-center text-xs">
            <p className="text-[var(--tn-fg-muted)]">No projects match the current filter.</p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('All');
                onSearchChange('');
              }}
              className="cursor-pointer border border-[var(--tn-border)] px-3 py-1.5 text-xs text-[var(--tn-fg)] hover:border-[var(--tn-blue)] hover:text-[var(--tn-blue)]"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div role="listbox" aria-label="Project list">
            {projects.map((project) => {
              const isSelected = selectedProject?.id === project.id;
              return (
                <button
                  key={project.id}
                  ref={(el) => {
                    itemRefs.current[project.id] = el;
                  }}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onSelectProject(project.id);
                    onFocusPane('primary');
                  }}
                  onDoubleClick={() => {
                    onSelectProject(project.id);
                    onFocusPane('inspector');
                  }}
                  className={`block w-full cursor-pointer space-y-1 px-3 py-2.5 text-left transition-colors duration-100 ${
                    isSelected && isPrimaryFocused
                      ? 'bg-[var(--tn-bg-highlight)]'
                      : isSelected
                        ? 'bg-[var(--tn-bg-surface)]'
                        : 'hover:bg-[var(--tn-bg-surface)]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="flex min-w-0 items-center gap-1.5 text-[13px] font-semibold">
                      <span
                        aria-hidden="true"
                        className={`w-2.5 shrink-0 text-xs ${
                          isSelected ? 'text-[var(--tn-blue)]' : 'text-transparent'
                        }`}
                      >
                        ▸
                      </span>
                      <span
                        className={`truncate ${
                          isSelected ? 'text-[var(--tn-blue)]' : 'text-[var(--tn-fg)]'
                        }`}
                      >
                        {project.name}
                      </span>
                    </span>
                    <span
                      className={`shrink-0 text-[11px] whitespace-nowrap ${langAccent(project.primaryLang)}`}
                    >
                      {project.primaryLang}
                    </span>
                  </div>

                  <p className="truncate pl-4 text-xs text-[var(--tn-fg-secondary)]">
                    {project.tagline}
                  </p>

                  <p className="truncate pl-4 text-[11px] text-[var(--tn-fg-muted)]">
                    {project.status} · {project.stack.slice(0, 3).join(' · ')}
                  </p>
                </button>
              );
            })}
          </div>
        )}
      </TuiPane>

      <TuiPane
        title={selectedProject ? selectedProject.slug : 'Inspector'}
        paneKey="2"
        meta={selectedProject ? `${selectedProject.status} · ${selectedProject.primaryLang}` : undefined}
        focused={isInspectorFocused}
        onFocus={() => onFocusPane('inspector')}
        header={inspectorHeader}
        footer={inspectorFooter}
        scrollRef={inspectorScrollRef}
        bodyClassName="p-4 sm:p-6"
      >
        {!selectedProject ? (
          <p className="text-xs text-[var(--tn-fg-muted)]">
            Select a project from the list to inspect its overview, architecture, and code.
          </p>
        ) : (
          <div className="max-w-[74ch] space-y-6">
            {/* Project heading */}
            <header className="space-y-2">
              <h1 className="text-xl font-bold tracking-tight text-[var(--tn-fg)]">
                {selectedProject.name}
              </h1>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--tn-fg-muted)]">
                <span className={langAccent(selectedProject.primaryLang)}>
                  {selectedProject.primaryLang}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.status}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.category}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.role}</span>
              </div>
              <p className="pt-1 text-sm leading-relaxed text-[var(--tn-fg-secondary)]">
                {selectedProject.tagline}
              </p>
            </header>

            {inspectorTab === 'overview' && (
              <>
                {/* Factual spec strip */}
                <dl className="grid grid-cols-1 gap-3 border-y border-[var(--tn-border-subtle)] py-3.5 sm:grid-cols-3">
                  {selectedProject.specs.map((spec) => (
                    <div key={spec.label} className="space-y-0.5">
                      <dt className="text-[11px] text-[var(--tn-fg-muted)]">{spec.label}</dt>
                      <dd className="text-sm font-semibold text-[var(--tn-fg)]">{spec.value}</dd>
                    </div>
                  ))}
                </dl>

                {/* Motivation & summary */}
                <div className="space-y-3 text-[13px] leading-relaxed">
                  <div className="space-y-1">
                    <h2 className="text-xs font-semibold text-[var(--tn-magenta)]">Why it exists</h2>
                    <p className="text-[var(--tn-fg-secondary)]">{selectedProject.motivation}</p>
                  </div>
                  <div className="space-y-1">
                    <h2 className="text-xs font-semibold text-[var(--tn-blue)]">Overview</h2>
                    <p className="text-[var(--tn-fg)]">{selectedProject.summary}</p>
                  </div>
                </div>

                {/* Key highlights */}
                <div className="space-y-2">
                  <h2 className="text-xs font-semibold text-[var(--tn-teal)]">What stands out</h2>
                  <ul className="space-y-2 text-[13px] leading-relaxed text-[var(--tn-fg-secondary)]">
                    {selectedProject.highlights.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span aria-hidden="true" className="shrink-0 text-[var(--tn-blue)]">
                          -
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Stack list */}
                <div className="space-y-1.5 border-t border-[var(--tn-border-subtle)] pt-4">
                  <h2 className="text-xs font-semibold text-[var(--tn-fg)]">Tech</h2>
                  <p className="text-xs leading-relaxed text-[var(--tn-fg-muted)]">
                    {selectedProject.stack.join('  ·  ')}
                  </p>
                </div>
              </>
            )}

            {inspectorTab === 'architecture' && (
              <div className="space-y-5">
                <div className="space-y-2">
                  <h2 className="text-xs font-semibold text-[var(--tn-cyan)]">System flow</h2>
                  <div className="border border-[var(--tn-border-subtle)] bg-[var(--tn-bg-dark)] p-4">
                    <pre className="tui-scroll overflow-x-auto text-xs leading-relaxed text-[var(--tn-fg)]">
                      {selectedProject.architecture}
                    </pre>
                  </div>
                </div>

                <div className="space-y-2">
                  <h2 className="text-xs font-semibold text-[var(--tn-magenta)]">Design notes</h2>
                  <ul className="space-y-2 text-[13px] leading-relaxed text-[var(--tn-fg-secondary)]">
                    {selectedProject.architectureNotes.map((note) => (
                      <li key={note} className="flex gap-2.5">
                        <span aria-hidden="true" className="shrink-0 text-[var(--tn-cyan)]">
                          -
                        </span>
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {inspectorTab === 'snippet' && (
              <div className="space-y-3">
                <h2 className="text-xs font-semibold text-[var(--tn-green)]">
                  Illustrative excerpt
                </h2>
                <CodeBlock
                  filename={selectedProject.snippet.filename}
                  language={selectedProject.snippet.language}
                  caption={selectedProject.snippet.caption}
                  lines={selectedProject.snippet.lines}
                  copied={copiedKey === `snippet-${selectedProject.id}`}
                  onCopy={(raw) =>
                    onCopy(`snippet-${selectedProject.id}`, raw, selectedProject.snippet.filename)
                  }
                />
              </div>
            )}
          </div>
        )}
      </TuiPane>
    </div>
  );
}
