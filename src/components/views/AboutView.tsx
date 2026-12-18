import { useEffect, useRef, type RefObject } from 'react';
import { ArrowRight, ArrowUpRight, Check, Copy, Download, Mail } from 'lucide-react';
import { DIRECT_LINKS, PROFILE, PROJECTS } from '../../data/portfolio';
import type { PaneId, SectionId } from '../../types';
import { TuiPane } from '../TuiPane';

interface AboutViewProps {
  focusedPane: PaneId;
  selectedFeaturedIndex: number;
  selectedLinkIndex: number;
  copiedKey: string | null;
  primaryScrollRef: RefObject<HTMLDivElement | null>;
  inspectorScrollRef: RefObject<HTMLDivElement | null>;
  onFocusPane: (pane: PaneId) => void;
  onSelectFeaturedIndex: (index: number) => void;
  onSelectLinkIndex: (index: number) => void;
  onOpenProject: (projectId: string) => void;
  onNavigate: (section: SectionId) => void;
  onCopy: (key: string, value: string, label: string) => void;
  onDownloadResume: () => void;
  onOpenHelp: () => void;
  onOpenSearch: () => void;
  onOpenCommands: () => void;
  onBannerClick: () => void;
}

const BANNER_LINE_COLORS = [
  'text-[var(--tn-blue)]',
  'text-[var(--tn-blue)]',
  'text-[var(--tn-cyan)]',
  'text-[var(--tn-cyan)]',
  'text-[var(--tn-magenta)]',
  'text-[var(--tn-magenta)]',
];

const FEATURED_PROJECTS = PROJECTS.slice(0, 4);

function langAccent(lang: string): string {
  if (lang.includes('Rust')) return 'text-[var(--tn-orange)]';
  if (lang.includes('Go')) return 'text-[var(--tn-cyan)]';
  if (lang.includes('Cython') || lang.includes('Python')) return 'text-[var(--tn-green)]';
  if (lang.includes('JavaScript')) return 'text-[var(--tn-yellow)]';
  return 'text-[var(--tn-magenta)]';
}

export function AboutView({
  focusedPane,
  selectedFeaturedIndex,
  selectedLinkIndex,
  copiedKey,
  primaryScrollRef,
  inspectorScrollRef,
  onFocusPane,
  onSelectFeaturedIndex,
  onSelectLinkIndex,
  onOpenProject,
  onNavigate,
  onCopy,
  onDownloadResume,
  onOpenHelp,
  onOpenSearch,
  onOpenCommands,
  onBannerClick,
}: AboutViewProps) {
  const rowRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (focusedPane === 'primary') {
      rowRefs.current[selectedFeaturedIndex]?.scrollIntoView({ block: 'nearest' });
    }
  }, [focusedPane, selectedFeaturedIndex]);

  const isPrimaryFocused = focusedPane === 'primary';
  const isInspectorFocused = focusedPane === 'inspector';
  const emailCopied = copiedKey === 'hero-email';

  return (
    <div className="grid min-h-0 flex-1 grid-cols-1 gap-2.5 xl:grid-cols-[1fr_320px]">
      <TuiPane
        title="about.md"
        paneKey="1"
        meta={`selected ${selectedFeaturedIndex + 1}/${FEATURED_PROJECTS.length}`}
        focused={isPrimaryFocused}
        onFocus={() => onFocusPane('primary')}
        scrollRef={primaryScrollRef}
        bodyClassName="p-4 sm:p-6"
      >
        <div className="mx-auto max-w-[82ch] space-y-6">
          {/* Hero: ASCII display emblem + accessible heading */}
          <div className="space-y-4">
            <h1 className="text-2xl font-bold tracking-tight text-[var(--tn-fg)] sm:sr-only">
              {PROFILE.name} - {PROFILE.role}
            </h1>

            <pre
              aria-hidden="true"
              onClick={onBannerClick}
              className="tui-scroll hidden cursor-default select-none overflow-x-auto text-[clamp(5.2px,0.56vw,7.8px)] leading-[1.15] font-bold sm:block"
            >
              {PROFILE.asciiBanner.map((line, idx) => (
                <div key={idx} className={BANNER_LINE_COLORS[idx] ?? 'text-[var(--tn-blue)]'}>
                  {line}
                </div>
              ))}
            </pre>

            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[var(--tn-fg-muted)]">
              <span className="font-medium text-[var(--tn-fg)]">{PROFILE.role}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[var(--tn-teal)]">{PROFILE.specialty}</span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.yearsExperience}</span>
            </div>

            <div className="max-w-[70ch] space-y-3">
              <p className="text-sm leading-relaxed text-[var(--tn-fg)] sm:text-[15px]">
                {PROFILE.headline}
              </p>
              <p className="text-[13px] leading-relaxed text-[var(--tn-fg-secondary)]">
                {PROFILE.bio}
              </p>
            </div>

            {/* Direct actions (no contact form) */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 bg-[var(--tn-blue)] px-4 py-2 text-xs font-semibold text-[var(--tn-on-accent)] transition-opacity duration-150 hover:opacity-90 whitespace-nowrap"
              >
                <span>Explore projects ({PROJECTS.length})</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 border border-[var(--tn-border)] bg-[var(--tn-bg-surface)] px-4 py-2 text-xs font-medium text-[var(--tn-fg)] transition-colors duration-150 hover:border-[var(--tn-blue)] hover:text-[var(--tn-blue)] whitespace-nowrap"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => onCopy('hero-email', PROFILE.email, 'email')}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 border border-[var(--tn-border)] bg-[var(--tn-bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--tn-fg)] transition-colors duration-150 hover:border-[var(--tn-blue)] hover:text-[var(--tn-blue)] whitespace-nowrap"
              >
                {emailCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--tn-green)]" aria-hidden="true" />
                    <span className="text-[var(--tn-green)]">Email copied</span>
                  </>
                ) : (
                  <>
                    <Mail className="h-3.5 w-3.5 text-[var(--tn-fg-muted)]" aria-hidden="true" />
                    <span>Copy email</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 px-2.5 py-2 text-xs text-[var(--tn-fg-muted)] transition-colors duration-150 hover:text-[var(--tn-fg)] whitespace-nowrap"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Resume (.txt)</span>
              </button>
            </div>
          </div>

          {/* 3-column capability strip */}
          <div className="grid grid-cols-1 gap-4 border-t border-[var(--tn-border-subtle)] pt-5 sm:grid-cols-3">
            {PROFILE.capabilities.map((cap) => (
              <div key={cap.title} className="space-y-1.5">
                <h2 className="text-xs font-semibold text-[var(--tn-fg)]">{cap.title}</h2>
                <p className="text-[11px] text-[var(--tn-cyan)]">{cap.metric}</p>
                <p className="text-xs leading-relaxed text-[var(--tn-fg-muted)]">{cap.detail}</p>
              </div>
            ))}
          </div>

          {/* Interactive featured projects table */}
          <div className="space-y-2.5 border-t border-[var(--tn-border-subtle)] pt-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="space-y-0.5">
                <h2 className="text-xs font-semibold text-[var(--tn-fg)]">Selected work</h2>
                <p className="text-[11px] text-[var(--tn-fg-muted)]">
                  {PROFILE.projectsDisclaimer}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="inline-flex cursor-pointer items-center gap-1 text-[11px] text-[var(--tn-blue)] underline-offset-2 hover:underline whitespace-nowrap"
              >
                <span>All {PROJECTS.length} projects</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </button>
            </div>

            <div className="border border-[var(--tn-border-subtle)]">
              <div
                aria-hidden="true"
                className="grid grid-cols-[1fr_auto] gap-3 border-b border-[var(--tn-border-subtle)] bg-[var(--tn-bg-surface)] px-3 py-1.5 text-[11px] text-[var(--tn-fg-muted)] sm:grid-cols-[128px_1fr_108px_92px]"
              >
                <span>Project</span>
                <span className="hidden sm:inline">What it is</span>
                <span className="hidden sm:inline">Kind</span>
                <span className="text-right">Built with</span>
              </div>

              <div role="listbox" aria-label="Featured projects">
                {FEATURED_PROJECTS.map((project, idx) => {
                  const isSelected = idx === selectedFeaturedIndex;
                  return (
                    <button
                      key={project.id}
                      ref={(el) => {
                        rowRefs.current[idx] = el;
                      }}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onMouseEnter={() => onSelectFeaturedIndex(idx)}
                      onClick={() => onOpenProject(project.id)}
                      className={`grid w-full cursor-pointer grid-cols-[1fr_auto] items-center gap-3 border-b border-[var(--tn-border-subtle)] px-3 py-2.5 text-left text-xs transition-colors duration-100 last:border-b-0 sm:grid-cols-[128px_1fr_108px_92px] ${
                        isSelected && isPrimaryFocused
                          ? 'bg-[var(--tn-bg-highlight)] text-[var(--tn-fg)]'
                          : isSelected
                            ? 'bg-[var(--tn-bg-surface)] text-[var(--tn-fg)]'
                            : 'text-[var(--tn-fg-secondary)] hover:bg-[var(--tn-bg-surface)]'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-1.5 font-medium">
                        <span
                          aria-hidden="true"
                          className={`w-2.5 shrink-0 ${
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
                      <span className="hidden truncate text-[var(--tn-fg-muted)] sm:inline">
                        {project.tagline}
                      </span>
                      <span className="hidden truncate text-[11px] text-[var(--tn-fg-muted)] sm:inline">
                        {project.status}
                      </span>
                      <span
                        className={`text-right text-[11px] whitespace-nowrap ${langAccent(project.primaryLang)}`}
                      >
                        {project.primaryLang}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </TuiPane>

      {/* Secondary pane: current focus, email & GitHub links, shortcuts, principles */}
      <TuiPane
        title="Now & Links"
        paneKey="2"
        focused={isInspectorFocused}
        onFocus={() => onFocusPane('inspector')}
        scrollRef={inspectorScrollRef}
        bodyClassName="p-4 space-y-5"
      >
        <section className="space-y-2">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-xs font-semibold text-[var(--tn-fg)]">Find me</h2>
            <span className="text-[11px] text-[var(--tn-fg-muted)]">Enter copies</span>
          </div>
          <div className="space-y-1.5">
            {DIRECT_LINKS.map((link, idx) => {
              const isSelected = idx === selectedLinkIndex && isInspectorFocused;
              const isCopied = copiedKey === `about-${link.id}`;
              return (
                <div
                  key={link.id}
                  onMouseEnter={() => onSelectLinkIndex(idx)}
                  className={`flex items-center justify-between gap-2 border px-2.5 py-2 text-xs transition-colors duration-100 ${
                    isSelected
                      ? 'border-[var(--tn-blue)] bg-[var(--tn-bg-highlight)]'
                      : 'border-[var(--tn-border-subtle)] bg-[var(--tn-bg-surface)]'
                  }`}
                >
                  <a
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    className="min-w-0 flex-1 space-y-0.5"
                  >
                    <span className="flex items-center gap-1 text-[11px] text-[var(--tn-magenta)]">
                      <span>{link.label}</span>
                      {link.external && <ArrowUpRight className="h-3 w-3" aria-hidden="true" />}
                    </span>
                    <span className="block truncate text-[var(--tn-cyan)] underline-offset-2 hover:underline">
                      {link.display}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onCopy(`about-${link.id}`, link.copyValue, link.label)}
                    aria-label={`Copy ${link.label}`}
                    title={`Copy ${link.label}`}
                    className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center border border-transparent text-[var(--tn-fg-muted)] transition-colors hover:border-[var(--tn-border)] hover:text-[var(--tn-fg)]"
                  >
                    {isCopied ? (
                      <Check className="h-3.5 w-3.5 text-[var(--tn-green)]" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        <section className="space-y-2.5 border-t border-[var(--tn-border-subtle)] pt-4">
          <h2 className="text-xs font-semibold text-[var(--tn-fg)]">Currently</h2>
          <dl className="space-y-2.5 text-xs">
            {PROFILE.currently.map((item) => (
              <div key={item.label} className="space-y-0.5">
                <dt className="text-[11px] text-[var(--tn-magenta)]">{item.label}</dt>
                <dd className="leading-relaxed text-[var(--tn-fg-secondary)]">{item.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="space-y-2 border-t border-[var(--tn-border-subtle)] pt-4">
          <h2 className="text-xs font-semibold text-[var(--tn-fg)]">Navigation keys</h2>
          <dl className="grid grid-cols-[64px_1fr] gap-y-1.5 text-xs">
            <dt className="text-[var(--tn-cyan)]">1 - 4</dt>
            <dd className="text-[var(--tn-fg-secondary)]">Switch section</dd>
            <dt className="text-[var(--tn-cyan)]">j / k</dt>
            <dd className="text-[var(--tn-fg-secondary)]">Move selection or scroll</dd>
            <dt className="text-[var(--tn-cyan)]">h / l</dt>
            <dd className="text-[var(--tn-fg-secondary)]">Move pane focus</dd>
            <dt className="text-[var(--tn-cyan)]">y</dt>
            <dd className="text-[var(--tn-fg-secondary)]">Yank email or repo URL</dd>
            <dt className="text-[var(--tn-cyan)]">
              <button
                type="button"
                onClick={onOpenSearch}
                className="cursor-pointer underline-offset-2 hover:underline"
              >
                /
              </button>
            </dt>
            <dd className="text-[var(--tn-fg-secondary)]">Fuzzy search</dd>
            <dt className="text-[var(--tn-cyan)]">
              <button
                type="button"
                onClick={onOpenCommands}
                className="cursor-pointer underline-offset-2 hover:underline"
              >
                :
              </button>
            </dt>
            <dd className="text-[var(--tn-fg-secondary)]">Command palette</dd>
            <dt className="text-[var(--tn-yellow)]">
              <button
                type="button"
                onClick={onOpenHelp}
                className="cursor-pointer underline-offset-2 hover:underline"
              >
                ?
              </button>
            </dt>
            <dd className="text-[var(--tn-fg-secondary)]">All shortcuts</dd>
          </dl>
        </section>

        <section className="space-y-2 border-t border-[var(--tn-border-subtle)] pt-4">
          <h2 className="text-xs font-semibold text-[var(--tn-fg)]">Field notes</h2>
          <ul className="space-y-1.5 text-xs leading-relaxed text-[var(--tn-fg-muted)]">
            {PROFILE.principles.map((principle) => (
              <li key={principle} className="flex gap-2">
                <span aria-hidden="true" className="text-[var(--tn-fg-gutter)]">
                  -
                </span>
                <span>{principle}</span>
              </li>
            ))}
          </ul>
        </section>
      </TuiPane>
    </div>
  );
}
