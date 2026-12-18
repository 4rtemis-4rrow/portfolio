import { useEffect, useRef, type RefObject } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PROJECTS, SKILLS } from '../../data/portfolio';
import type { PaneId, SkillCategory, SkillItem } from '../../types';
import { TuiPane } from '../TuiPane';

const CATEGORIES: SkillCategory[] = ['All', 'Languages', 'Frameworks', 'ORMs', 'Data'];

const SECTION_KEY: Record<Exclude<SkillCategory, 'All'>, string> = {
  Languages: '[languages]',
  Frameworks: '[frameworks]',
  ORMs: '[orms]',
  Data: '[data]',
};

interface StackViewProps {
  skills: SkillItem[];
  totalCount: number;
  selectedSkill: SkillItem;
  category: SkillCategory;
  focusedPane: PaneId;
  inspectorScrollRef: RefObject<HTMLDivElement | null>;
  onFocusPane: (pane: PaneId) => void;
  onSelectSkill: (id: string) => void;
  onSelectCategory: (category: SkillCategory) => void;
  onJumpToSkill: (id: string) => void;
  onOpenProject: (projectId: string) => void;
}

export function StackView({
  skills,
  totalCount,
  selectedSkill,
  category,
  focusedPane,
  inspectorScrollRef,
  onFocusPane,
  onSelectSkill,
  onSelectCategory,
  onJumpToSkill,
  onOpenProject,
}: StackViewProps) {
  const rowRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    rowRefs.current[selectedSkill.id]?.scrollIntoView({ block: 'nearest' });
  }, [selectedSkill.id]);

  const isPrimaryFocused = focusedPane === 'primary';
  const isInspectorFocused = focusedPane === 'inspector';
  const selectedIdx = Math.max(
    0,
    skills.findIndex((s) => s.id === selectedSkill.id),
  );

  const groups = (['Languages', 'Frameworks', 'ORMs', 'Data'] as const)
    .map((groupCat) => ({
      category: groupCat,
      header: SECTION_KEY[groupCat],
      items: skills.filter((s) => s.category === groupCat),
    }))
    .filter((g) => g.items.length > 0);

  const relatedProjects = PROJECTS.filter((p) => selectedSkill.projectIds.includes(p.id));
  const parentSkill = selectedSkill.parentSkillId
    ? SKILLS.find((s) => s.id === selectedSkill.parentSkillId) ?? null
    : null;

  const filterHeader = (
    <div className="space-y-2 px-3 py-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          role="tablist"
          aria-label="Filter stack by category"
          className="flex flex-wrap items-center gap-1"
        >
          {CATEGORIES.map((item) => {
            const active = item === category;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(item)}
                className={`cursor-pointer px-2.5 py-1 text-[11px] font-medium whitespace-nowrap transition-colors duration-100 ${
                  active
                    ? 'bg-[var(--tn-bg-highlight)] text-[var(--tn-blue)]'
                    : 'text-[var(--tn-fg-muted)] hover:bg-[var(--tn-bg-surface)] hover:text-[var(--tn-fg)]'
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
        <span className="hidden text-[11px] text-[var(--tn-fg-muted)] sm:inline">
          f cycle filter
        </span>
      </div>

      <p className="border-t border-[var(--tn-border-subtle)] pt-1.5 text-[11px] text-[var(--tn-fg-muted)]">
        <span className="text-[var(--tn-cyan)]">specialization</span>
        <span className="text-[var(--tn-teal)]"> = </span>
        <span className="text-[var(--tn-green)]">&quot;Big Data (not AI/ML)&quot;</span>
      </p>
    </div>
  );

  return (
    <div className="grid min-h-0 flex-1 grid-cols-1 gap-2.5 lg:grid-cols-[1fr_360px]">
      <TuiPane
        title="stack.toml"
        paneKey="1"
        meta={`${selectedIdx + 1}/${skills.length}${skills.length !== totalCount ? ` of ${totalCount}` : ''}`}
        focused={isPrimaryFocused}
        onFocus={() => onFocusPane('primary')}
        header={filterHeader}
        bodyClassName="py-2"
      >
        <div role="listbox" aria-label="Languages, frameworks, ORMs, and data stack" className="space-y-4">
          {groups.map((group) => (
            <div key={group.category}>
              <div className="px-4 pb-1 text-xs font-semibold text-[var(--tn-magenta)]">
                {group.header}
              </div>
              {group.items.map((skill) => {
                const isSelected = skill.id === selectedSkill.id;
                const subSummary = skill.relatedSkillGroups
                  ? skill.relatedSkillGroups
                      .flatMap((g) =>
                        g.skillIds.map((id) => SKILLS.find((s) => s.id === id)?.name ?? id),
                      )
                      .join(', ')
                  : undefined;

                return (
                  <button
                    key={skill.id}
                    ref={(el) => {
                      rowRefs.current[skill.id] = el;
                    }}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      onSelectSkill(skill.id);
                      onFocusPane('primary');
                    }}
                    className={`grid w-full cursor-pointer grid-cols-[1fr_auto] items-baseline gap-3 px-4 py-2 text-left text-xs transition-colors duration-100 sm:grid-cols-[185px_1fr_auto] ${
                      isSelected && isPrimaryFocused
                        ? 'bg-[var(--tn-bg-highlight)]'
                        : isSelected
                          ? 'bg-[var(--tn-bg-surface)]'
                          : 'hover:bg-[var(--tn-bg-surface)]'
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
                        className={`truncate font-medium ${
                          isSelected ? 'text-[var(--tn-blue)]' : 'text-[var(--tn-fg)]'
                        }`}
                      >
                        {skill.name}
                      </span>
                    </span>

                    <span className="hidden truncate text-[11px] text-[var(--tn-fg-muted)] sm:inline">
                      {subSummary ? `${skill.roleLabel} · ${subSummary}` : skill.roleLabel}
                    </span>

                    <span
                      className={`text-right text-[11px] whitespace-nowrap ${
                        skill.depth === 'Specialty'
                          ? 'text-[var(--tn-teal)]'
                          : skill.depth === 'Some experience'
                            ? 'text-[var(--tn-yellow)]'
                            : 'text-[var(--tn-fg-gutter)]'
                      }`}
                    >
                      {skill.depth ?? skill.category}
                    </span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </TuiPane>

      <TuiPane
        title="Details"
        paneKey="2"
        meta={selectedSkill.depth ?? selectedSkill.category}
        focused={isInspectorFocused}
        onFocus={() => onFocusPane('inspector')}
        scrollRef={inspectorScrollRef}
        bodyClassName="p-4 sm:p-5 space-y-5"
      >
        <header className="space-y-2 border-b border-[var(--tn-border-subtle)] pb-4">
          {parentSkill && (
            <button
              type="button"
              onClick={() => onJumpToSkill(parentSkill.id)}
              className="inline-flex cursor-pointer items-center gap-1 text-[11px] text-[var(--tn-blue)] underline-offset-2 hover:underline"
            >
              <ArrowLeft className="h-3 w-3" aria-hidden="true" />
              <span>{parentSkill.name}</span>
            </button>
          )}
          <h1 className="text-lg font-bold tracking-tight text-[var(--tn-fg)]">
            {selectedSkill.name}
          </h1>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--tn-fg-muted)]">
            <span className="text-[var(--tn-cyan)]">{selectedSkill.roleLabel}</span>
            {selectedSkill.depth && (
              <>
                <span aria-hidden="true">·</span>
                <span
                  className={
                    selectedSkill.depth === 'Specialty'
                      ? 'text-[var(--tn-teal)]'
                      : 'text-[var(--tn-yellow)]'
                  }
                >
                  {selectedSkill.depth}
                </span>
              </>
            )}
          </div>
        </header>

        <section className="space-y-1.5">
          <h2 className="text-xs font-semibold text-[var(--tn-fg)]">Notes</h2>
          <p className="text-xs leading-relaxed text-[var(--tn-fg-secondary)]">
            {selectedSkill.notes}
          </p>
        </section>

        {selectedSkill.relatedSkillGroups && selectedSkill.relatedSkillGroups.length > 0 && (
          <section className="space-y-3 border-t border-[var(--tn-border-subtle)] pt-4">
            {selectedSkill.relatedSkillGroups.map((group) => (
              <div key={group.label} className="space-y-1.5">
                <h2 className="text-xs font-semibold text-[var(--tn-magenta)]">{group.label}</h2>
                <div className="space-y-1">
                  {group.skillIds.map((id) => {
                    const target = SKILLS.find((s) => s.id === id);
                    if (!target) return null;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => onJumpToSkill(id)}
                        className="flex min-h-[36px] w-full cursor-pointer items-center justify-between gap-2 border border-[var(--tn-border-subtle)] bg-[var(--tn-bg-surface)] px-3 py-1.5 text-left text-xs text-[var(--tn-fg)] transition-colors hover:border-[var(--tn-blue)] hover:text-[var(--tn-blue)]"
                      >
                        <span className="truncate font-medium">{target.name}</span>
                        <span className="truncate text-[11px] text-[var(--tn-fg-muted)]">
                          {target.roleLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </section>
        )}

        {selectedSkill.ecosystem && selectedSkill.ecosystem.length > 0 && (
          <section className="space-y-1.5 border-t border-[var(--tn-border-subtle)] pt-4">
            <h2 className="text-xs font-semibold text-[var(--tn-fg)]">Also used with</h2>
            <p className="text-xs leading-relaxed text-[var(--tn-fg-muted)]">
              {selectedSkill.ecosystem.join('  ·  ')}
            </p>
          </section>
        )}

        {relatedProjects.length > 0 && (
          <section className="space-y-2 border-t border-[var(--tn-border-subtle)] pt-4">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="text-xs font-semibold text-[var(--tn-fg)]">Featured in</h2>
              <span className="text-[11px] text-[var(--tn-fg-muted)]">
                {relatedProjects.length}
              </span>
            </div>
            <div className="space-y-1">
              {relatedProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onOpenProject(project.id)}
                  className="flex min-h-[38px] w-full cursor-pointer items-center justify-between gap-2 border border-[var(--tn-border-subtle)] bg-[var(--tn-bg-surface)] px-3 py-2 text-left text-xs text-[var(--tn-fg)] transition-colors hover:border-[var(--tn-blue)] hover:text-[var(--tn-blue)]"
                >
                  <span className="truncate font-medium">{project.name}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 text-[var(--tn-fg-muted)]"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
          </section>
        )}
      </TuiPane>
    </div>
  );
}
