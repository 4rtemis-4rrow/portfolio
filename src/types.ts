export type SectionId = 'about' | 'projects' | 'experience' | 'stack';

export type PaneId = 'explorer' | 'primary' | 'inspector';

export type VimMode = 'NORMAL' | 'INSERT' | 'COMMAND' | 'HELP';

export type ThemeFlavor = 'night' | 'storm' | 'moon' | 'day';

export type ProjectCategory = 'All' | 'Systems' | 'Backend' | 'Frontend' | 'Langs';

export type InspectorTab = 'overview' | 'architecture' | 'snippet';

export type SkillCategory = 'All' | 'Languages' | 'Frameworks' | 'ORMs' | 'Data';

export type TokenKind =
  | 'plain'
  | 'keyword'
  | 'type'
  | 'string'
  | 'number'
  | 'func'
  | 'comment'
  | 'operator'
  | 'prop';

export interface CodeToken {
  text: string;
  kind?: TokenKind;
}

export interface Project {
  id: string;
  slug: string;
  name: string;
  category: Exclude<ProjectCategory, 'All'>;
  primaryLang: string;
  role: string;
  status: string;
  tagline: string;
  summary: string;
  motivation: string;
  stack: string[];
  highlights: string[];
  specs: { label: string; value: string }[];
  architecture: string;
  architectureNotes: string[];
  snippet: {
    filename: string;
    language: string;
    caption: string;
    lines: CodeToken[][];
  };
  repoUrl: string;
}

export interface ExperienceEntry {
  id: string;
  hash: string;
  period: string;
  duration: string;
  role: string;
  organization: string;
  kind: string;
  scope: string;
  progression?: string[];
  summary: string;
  achievements: string[];
  stack: string[];
}

export interface SkillGroupRef {
  label: string;
  skillIds: string[];
}

export interface SkillItem {
  id: string;
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  roleLabel: string;
  depth?: string;
  notes: string;
  ecosystem?: string[];
  relatedSkillGroups?: SkillGroupRef[];
  parentSkillId?: string;
  projectIds: string[];
}

export interface DirectLink {
  id: 'email' | 'github';
  label: string;
  display: string;
  href: string;
  copyValue: string;
  external?: boolean;
  note: string;
}

export interface NavSection {
  id: SectionId;
  key: string;
  label: string;
  filename: string;
  isDir?: boolean;
}
