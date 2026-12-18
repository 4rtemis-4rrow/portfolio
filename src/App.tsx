import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CommandPalette, type PaletteAction } from './components/CommandPalette';
import { HelpModal } from './components/HelpModal';
import { MatrixRain } from './components/MatrixRain';
import { Sidebar } from './components/Sidebar';
import { StatusBar } from './components/StatusBar';
import { TopBar } from './components/TopBar';
import { AboutView } from './components/views/AboutView';
import { ExperienceView } from './components/views/ExperienceView';
import { ProjectsView } from './components/views/ProjectsView';
import { StackView } from './components/views/StackView';
import {
  buildPlainTextResume,
  DIRECT_LINKS,
  EXPERIENCE,
  NAV_SECTIONS,
  PROFILE,
  PROJECTS,
  SKILLS,
  THEME_FLAVORS,
} from './data/portfolio';
import type {
  InspectorTab,
  PaneId,
  ProjectCategory,
  SectionId,
  SkillCategory,
  ThemeFlavor,
  VimMode,
} from './types';

const THEME_STORAGE_KEY = 'tn-portfolio-theme';
const PROJECT_CATEGORIES: ProjectCategory[] = ['All', 'Systems', 'Backend', 'Frontend', 'Langs'];
const SKILL_CATEGORIES: SkillCategory[] = ['All', 'Languages', 'Frameworks', 'ORMs', 'Data'];
const INSPECTOR_TABS: InspectorTab[] = ['overview', 'architecture', 'snippet'];
const FEATURED_COUNT = 4;
const QUICK_LINK_COUNT = DIRECT_LINKS.length;
const KONAMI_SEQUENCE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
];

type ToastTone = 'info' | 'warn' | 'error' | 'fun';

interface ToastState {
  message: string;
  tone: ToastTone;
}

const TOAST_BORDER: Record<ToastTone, string> = {
  info: 'border-[var(--tn-blue)]',
  warn: 'border-[var(--tn-yellow)]',
  error: 'border-[var(--tn-red)]',
  fun: 'border-[var(--tn-magenta)]',
};

function readInitialTheme(): ThemeFlavor {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'night' || saved === 'storm' || saved === 'moon' || saved === 'day') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted contexts
  }
  return 'night';
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
}

export default function App() {
  const [theme, setTheme] = useState<ThemeFlavor>(readInitialTheme);
  const [activeSection, setActiveSection] = useState<SectionId>('about');
  const [focusedPane, setFocusedPane] = useState<PaneId>('primary');

  // Section selection states
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [aboutLinkIndex, setAboutLinkIndex] = useState(0);
  const [projectCategory, setProjectCategory] = useState<ProjectCategory>('All');
  const [projectSearch, setProjectSearch] = useState('');
  const [selectedProjectId, setSelectedProjectId] = useState(PROJECTS[0].id);
  const [inspectorTab, setInspectorTab] = useState<InspectorTab>('overview');
  const [selectedExpId, setSelectedExpId] = useState(EXPERIENCE[0].id);
  const [skillCategory, setSkillCategory] = useState<SkillCategory>('All');
  const [selectedSkillId, setSelectedSkillId] = useState(SKILLS[0].id);

  // Overlays & input state
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteMode, setPaletteMode] = useState<'find' | 'command'>('command');
  const [helpOpen, setHelpOpen] = useState(false);
  const [isInsertMode, setIsInsertMode] = useState(false);
  const [pendingKey, setPendingKey] = useState<string | null>(null);

  // Transient feedback & easter egg effects
  const [toast, setToast] = useState<ToastState | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [matrixActive, setMatrixActive] = useState(false);
  const [barrelRolling, setBarrelRolling] = useState(false);

  // Refs for focus, scrolling & easter egg counters
  const primaryScrollRef = useRef<HTMLDivElement | null>(null);
  const inspectorScrollRef = useRef<HTMLDivElement | null>(null);
  const projectSearchRef = useRef<HTMLInputElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const pendingTimerRef = useRef<number | null>(null);
  const barrelTimerRef = useRef<number | null>(null);
  const quitCountRef = useRef(0);
  const lightModeCountRef = useRef(0);
  const konamiIndexRef = useRef(0);
  const bannerClicksRef = useRef(0);
  const brandPokeRef = useRef<{ count: number; lastAt: number }>({ count: 0, lastAt: 0 });
  const prevThemeRef = useRef<ThemeFlavor>(theme);

  // Sync theme to document root & localStorage
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.classList.toggle('dark', theme !== 'day');
    prevThemeRef.current = theme;
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      if (pendingTimerRef.current) window.clearTimeout(pendingTimerRef.current);
      if (barrelTimerRef.current) window.clearTimeout(barrelTimerRef.current);
    };
  }, []);

  const notify = useCallback((message: string, tone: ToastTone = 'info', durationMs = 3400) => {
    setToast({ message, tone });
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), durationMs);
  }, []);

  const triggerQuitTrap = useCallback(
    (source: 'q' | 'wq' | 'bang' | 'z' = 'q') => {
      quitCountRef.current += 1;
      const attempt = quitCountRef.current;

      if (source === 'wq') {
        notify('Wrote 0 lines, still refusing to quit.', 'warn');
        return;
      }
      if (source === 'bang' && attempt === 1) {
        notify("Adding '!' won't save you. There is no escape.", 'warn');
        return;
      }
      if (attempt === 1) {
        notify("You're in a Vim-flavored portfolio now. There is no escape.", 'warn');
      } else if (attempt === 2) {
        notify("Adding '!' won't save you either. Try reading the projects first.", 'warn');
      } else if (attempt === 3) {
        notify('Have you considered pulling the power cable?', 'warn');
      } else if (attempt === 4) {
        notify('Still trying? Legend says you must star a repo first.', 'fun');
      } else {
        notify(`Quit attempt #${attempt}. Still here. Still not closing the tab.`, 'error');
      }
    },
    [notify],
  );

  const triggerMatrix = useCallback(
    (customMessage?: string) => {
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        notify(customMessage ?? 'Motion is reduced. Imagine sleek Tokyo Night rain falling.', 'fun');
        return;
      }
      setMatrixActive(true);
      if (customMessage) {
        notify(customMessage, 'fun', 4000);
      }
    },
    [notify],
  );

  const triggerBarrelRoll = useCallback(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      notify('Motion is reduced. Imagine a very dignified 360-degree spin.', 'fun');
      return;
    }
    setBarrelRolling(false);
    requestAnimationFrame(() => {
      setBarrelRolling(true);
      notify('Wheee.', 'fun', 2000);
      if (barrelTimerRef.current) window.clearTimeout(barrelTimerRef.current);
      barrelTimerRef.current = window.setTimeout(() => setBarrelRolling(false), 760);
    });
  }, [notify]);

  const handleBannerClick = useCallback(() => {
    bannerClicksRef.current += 1;
    if (bannerClicksRef.current === 3) {
      notify('Yes, all 123 columns are aligned. Please appreciate the symmetry.', 'fun');
    } else if (bannerClicksRef.current === 7) {
      notify('Clicking my name harder does not unlock a secret CV.', 'fun');
    }
  }, [notify]);

  const handleBrandClick = useCallback(() => {
    if (activeSection !== 'about') {
      brandPokeRef.current = { count: 0, lastAt: 0 };
      return;
    }
    const now = Date.now();
    if (now - brandPokeRef.current.lastAt > 2200) {
      brandPokeRef.current = { count: 1, lastAt: now };
      return;
    }
    brandPokeRef.current.count += 1;
    brandPokeRef.current.lastAt = now;
    if (brandPokeRef.current.count === 5) {
      brandPokeRef.current.count = 0;
      notify("You're already on the home page. Stop poking me.", 'fun');
    }
  }, [activeSection, notify]);

  const copyText = useCallback(
    async (key: string, value: string, label: string) => {
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(value);
        } else {
          const area = document.createElement('textarea');
          area.value = value;
          area.setAttribute('readonly', '');
          area.className = 'fixed -left-[9999px] top-0';
          document.body.appendChild(area);
          area.select();
          document.execCommand('copy');
          document.body.removeChild(area);
        }
        setCopiedKey(key);
        if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
        copyTimerRef.current = window.setTimeout(() => setCopiedKey(null), 1800);
        notify(`Copied ${label} to clipboard.`, 'info', 2400);
      } catch {
        notify(`Unable to copy ${label} automatically.`, 'error');
      }
    },
    [notify],
  );

  const downloadResume = useCallback(() => {
    const content = buildPlainTextResume();
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${PROFILE.handle.replace('.', '-')}-resume.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    notify('Downloaded plain-text resume.');
  }, [notify]);

  const applyTheme = useCallback(
    (next: ThemeFlavor) => {
      const previous = prevThemeRef.current;
      prevThemeRef.current = next;
      setTheme(next);
      const label = THEME_FLAVORS.find((f) => f.id === next)?.label ?? next;

      if (next === 'day') {
        lightModeCountRef.current += 1;
        const count = lightModeCountRef.current;
        if (count === 1) {
          notify("tokyonight-day? You're sick for using light mode. Sunglasses recommended.", 'warn', 4200);
        } else if (count === 2) {
          notify('Back in light mode? Bold of you to flashbang yourself twice.', 'warn', 4200);
        } else {
          notify("At this point I'm calling an optometrist. (tokyonight-day)", 'warn', 4200);
        }
        return;
      }

      if (previous === 'day') {
        notify(`Theme set to ${label}. Welcome back to civilization.`, 'fun');
        return;
      }

      notify(`Theme set to ${label}.`);
    },
    [notify],
  );

  const cycleTheme = useCallback(() => {
    const idx = THEME_FLAVORS.findIndex((f) => f.id === theme);
    const next = THEME_FLAVORS[(idx + 1) % THEME_FLAVORS.length];
    applyTheme(next.id);
  }, [theme, applyTheme]);

  // Filtered projects & skills
  const filteredProjects = useMemo(() => {
    const q = projectSearch.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      if (projectCategory !== 'All' && project.category !== projectCategory) return false;
      if (!q) return true;
      return (
        project.name.toLowerCase().includes(q) ||
        project.tagline.toLowerCase().includes(q) ||
        project.primaryLang.toLowerCase().includes(q) ||
        project.status.toLowerCase().includes(q) ||
        project.stack.some((tech) => tech.toLowerCase().includes(q))
      );
    });
  }, [projectCategory, projectSearch]);

  const selectedProject = useMemo(() => {
    if (filteredProjects.length === 0) return null;
    return filteredProjects.find((p) => p.id === selectedProjectId) ?? filteredProjects[0];
  }, [filteredProjects, selectedProjectId]);

  const filteredSkills = useMemo(() => {
    if (skillCategory === 'All') return SKILLS;
    return SKILLS.filter((skill) => skill.category === skillCategory);
  }, [skillCategory]);

  const selectedSkill = useMemo(() => {
    return filteredSkills.find((s) => s.id === selectedSkillId) ?? filteredSkills[0] ?? SKILLS[0];
  }, [filteredSkills, selectedSkillId]);

  const blurNonEditableFocus = useCallback(() => {
    const active = document.activeElement;
    if (active instanceof HTMLElement && !isEditableTarget(active)) {
      active.blur();
    }
  }, []);

  // Navigation helpers
  const navigateToSection = useCallback((section: SectionId, targetPane: PaneId = 'primary') => {
    setActiveSection(section);
    setFocusedPane(targetPane);
    setIsInsertMode(false);
    inspectorScrollRef.current?.scrollTo({ top: 0 });
  }, []);

  const openProject = useCallback((projectId: string) => {
    setProjectCategory('All');
    setProjectSearch('');
    setSelectedProjectId(projectId);
    setInspectorTab('overview');
    setActiveSection('projects');
    setFocusedPane('primary');
    setIsInsertMode(false);
    inspectorScrollRef.current?.scrollTo({ top: 0 });
  }, []);

  const openSkill = useCallback((skillId: string) => {
    const target = SKILLS.find((s) => s.id === skillId);
    if (target) {
      setSkillCategory((prev) => (prev === 'All' || prev === target.category ? prev : 'All'));
    }
    setSelectedSkillId(skillId);
    setActiveSection('stack');
    setFocusedPane('primary');
    setIsInsertMode(false);
    inspectorScrollRef.current?.scrollTo({ top: 0 });
  }, []);

  const openExperience = useCallback((expId: string) => {
    setSelectedExpId(expId);
    setActiveSection('experience');
    setFocusedPane('primary');
    setIsInsertMode(false);
    inspectorScrollRef.current?.scrollTo({ top: 0 });
  }, []);

  const cycleFilter = useCallback(() => {
    if (activeSection === 'projects') {
      setProjectCategory((prev) => {
        const next =
          PROJECT_CATEGORIES[(PROJECT_CATEGORIES.indexOf(prev) + 1) % PROJECT_CATEGORIES.length];
        notify(`Projects filter: ${next}`);
        return next;
      });
    } else if (activeSection === 'stack') {
      setSkillCategory((prev) => {
        const next =
          SKILL_CATEGORIES[(SKILL_CATEGORIES.indexOf(prev) + 1) % SKILL_CATEGORIES.length];
        notify(`Stack filter: ${next}`);
        return next;
      });
    }
  }, [activeSection, notify]);

  const openPalette = useCallback((mode: 'find' | 'command') => {
    setHelpOpen(false);
    setPaletteMode(mode);
    setPaletteOpen(true);
  }, []);

  // Unified command & fuzzy-find actions
  const paletteActions = useMemo<PaletteAction[]>(() => {
    const sectionActions: PaletteAction[] = NAV_SECTIONS.map((s) => ({
      id: `nav-${s.id}`,
      label: `Go to ${s.label}`,
      detail: s.filename,
      group: 'Section',
      command: s.id,
      keywords: `${s.key} ${s.filename} ${s.label}`,
      run: () => navigateToSection(s.id),
    }));

    const commandActions: PaletteAction[] = [
      {
        id: 'cmd-help',
        label: 'Show keyboard shortcuts',
        detail: 'Open the full keybindings reference',
        group: 'Command',
        command: 'help',
        keywords: 'keys shortcuts guide ?',
        run: () => setHelpOpen(true),
      },
      {
        id: 'cmd-copy-email',
        label: 'Copy email address',
        detail: PROFILE.email,
        group: 'Command',
        command: 'copy email',
        keywords: 'mail contact address email',
        run: () => void copyText('cmd-email', PROFILE.email, 'email'),
      },
      {
        id: 'cmd-copy-github',
        label: 'Copy GitHub URL',
        detail: PROFILE.githubDisplay,
        group: 'Command',
        command: 'copy github',
        keywords: 'github 4rtemis-4rrow profile repo git',
        run: () => void copyText('cmd-github', PROFILE.githubUrl, 'GitHub URL'),
      },
      {
        id: 'cmd-copy-resume',
        label: 'Copy resume text',
        detail: 'Plain-text formatted resume',
        group: 'Command',
        command: 'copy resume',
        keywords: 'cv copy clipboard',
        run: () => void copyText('resume', buildPlainTextResume(), 'resume text'),
      },
      {
        id: 'cmd-download-resume',
        label: 'Download resume.txt',
        detail: 'Save a plain-text copy locally',
        group: 'Command',
        command: 'resume',
        keywords: 'cv download export file',
        run: downloadResume,
      },
      {
        id: 'cmd-quit',
        label: 'Quit',
        detail: 'Attempt to exit Vim',
        group: 'Command',
        command: 'q',
        keywords: 'quit exit',
        run: () => triggerQuitTrap('q'),
      },
      // Hidden dry-humor easter eggs (surface only when typed)
      {
        id: 'egg-q-bang',
        label: 'Force quit',
        detail: 'Surely the exclamation mark helps',
        group: 'Command',
        command: 'q!',
        keywords: 'qa qa! qall',
        hidden: true,
        run: () => triggerQuitTrap('bang'),
      },
      {
        id: 'egg-w',
        label: 'Write buffer',
        detail: 'Save changes to portfolio',
        group: 'Command',
        command: 'w',
        keywords: 'write save',
        hidden: true,
        run: () => notify('E45: Read-only buffer. Nice try editing my portfolio.', 'error'),
      },
      {
        id: 'egg-wq',
        label: 'Write and quit',
        detail: 'Optimistic',
        group: 'Command',
        command: 'wq',
        keywords: 'wq! x x! exit',
        hidden: true,
        run: () => triggerQuitTrap('wq'),
      },
      {
        id: 'egg-ai',
        label: 'Enable AI/ML',
        detail: 'Just checking',
        group: 'Command',
        command: 'ai',
        keywords: 'ai ml llm gpt chatgpt machine learning',
        hidden: true,
        run: () => notify('Big data, not AI/ML. Nice try though.', 'fun'),
      },
      {
        id: 'egg-js',
        label: 'Send help (JavaScript)',
        detail: 'Emergency dispatch',
        group: 'Command',
        command: 'js',
        keywords: 'npm node_modules send help',
        hidden: true,
        run: () => notify('Help is on the way. Current status: Promise { <pending> }.', 'fun'),
      },
      {
        id: 'egg-puzzle',
        label: 'Solve puzzle',
        detail: 'Skip the first 6 hours',
        group: 'Command',
        command: 'puzzle',
        keywords: 'puzzle 42 solve two lines',
        hidden: true,
        run: () => notify('Spent 6 hours checking. The answer is still 2 lines.', 'fun'),
      },
      {
        id: 'egg-sudo',
        label: 'sudo rm -rf /',
        detail: 'Definitely a good idea',
        group: 'Command',
        command: 'sudo rm -rf /',
        keywords: 'sudo rm rf root',
        hidden: true,
        run: () =>
          notify('Nice try. Even a boredom-built container runtime isolates better than that.', 'warn'),
      },
      {
        id: 'egg-sandwich',
        label: 'sudo make me a sandwich',
        detail: 'Classic privilege escalation',
        group: 'Command',
        command: 'sudo make me a sandwich',
        keywords: 'sandwich xkcd',
        hidden: true,
        run: () => notify('Okay. (Permission granted via sudoers.)', 'fun'),
      },
      {
        id: 'egg-whoami',
        label: 'whoami',
        detail: 'Print effective user',
        group: 'Command',
        command: 'whoami',
        keywords: 'whoami id',
        hidden: true,
        run: () =>
          notify('mahmoud: puzzle addict, ex-department head, big data (not AI/ML).', 'fun'),
      },
      {
        id: 'egg-emacs',
        label: 'emacs',
        detail: 'Switch editor',
        group: 'Command',
        command: 'emacs',
        keywords: 'emacs org-mode',
        hidden: true,
        run: () => notify('Great operating system, just missing a decent text editor.', 'fun'),
      },
      {
        id: 'egg-nano',
        label: 'nano',
        detail: 'Switch editor',
        group: 'Command',
        command: 'nano',
        keywords: 'nano pico',
        hidden: true,
        run: () => notify('I respect your honesty, even while silently judging it.', 'fun'),
      },
      {
        id: 'egg-vscode',
        label: 'vscode',
        detail: 'Launch IDE',
        group: 'Command',
        command: 'vscode',
        keywords: 'vscode electron code',
        hidden: true,
        run: () =>
          notify('Allocating 4 GB of RAM to open a README... just kidding, this is a TUI.', 'fun'),
      },
      {
        id: 'egg-borrow',
        label: 'Borrow checker',
        detail: 'Mutate portfolio',
        group: 'Command',
        command: 'borrow',
        keywords: 'borrow checker lifetime rustc',
        hidden: true,
        run: () =>
          notify(
            'error[E0502]: cannot borrow `portfolio` as mutable because it is already borrowed as immutable.',
            'error',
            4400,
          ),
      },
      {
        id: 'egg-iferr',
        label: 'Check error',
        detail: 'Idiomatic Go',
        group: 'Command',
        command: 'err',
        keywords: 'iferr if err nil golang',
        hidden: true,
        run: () => notify('if err != nil { return nil, err }  // Peak literature.', 'fun'),
      },
      {
        id: 'egg-segfault',
        label: 'Dereference NULL',
        detail: 'What could go wrong',
        group: 'Command',
        command: 'segfault',
        keywords: 'segfault nullptr core dump',
        hidden: true,
        run: () =>
          notify('Segmentation fault (core dumped). Just kidding, that is reserved for Fridays.', 'error'),
      },
      {
        id: 'egg-asm',
        label: 'syscall exit',
        detail: 'Try exiting in x86_64',
        group: 'Command',
        command: 'asm',
        keywords: 'mov rax syscall x86',
        hidden: true,
        run: () =>
          notify('mov rax, 60; xor rdi, rdi; syscall -- still not exiting though.', 'fun'),
      },
      {
        id: 'egg-bored',
        label: 'bored',
        detail: 'Weekend plans',
        group: 'Command',
        command: 'bored',
        keywords: 'bored docker container',
        hidden: true,
        run: () => notify('Bored? Might write another container runtime later, idk.', 'fun'),
      },
      {
        id: 'egg-crud',
        label: 'todo app',
        detail: 'Find the boring stuff',
        group: 'Command',
        command: 'crud',
        keywords: 'crud todo boring',
        hidden: true,
        run: () =>
          notify('404: Boring todo app not found. Check the interesting projects instead.', 'warn'),
      },
      {
        id: 'egg-blame',
        label: 'git blame',
        detail: 'Find the culprit',
        group: 'Command',
        command: 'git blame',
        keywords: 'blame git log',
        hidden: true,
        run: () => notify('It was definitely me, six months ago. What was I thinking.', 'fun'),
      },
      {
        id: 'egg-sl',
        label: 'sl',
        detail: 'Classic typo',
        group: 'Command',
        command: 'sl',
        keywords: 'steam locomotive',
        hidden: true,
        run: () => notify("Choo choo! You meant 'ls', didn't you?", 'fun'),
      },
      {
        id: 'egg-coffee',
        label: 'coffee',
        detail: 'HTCPCP request',
        group: 'Command',
        command: 'coffee',
        keywords: 'coffee espresso tea brew',
        hidden: true,
        run: () => notify("418 I'm a teapot. Please switch to espresso.", 'fun'),
      },
      {
        id: 'egg-vimtutor',
        label: 'vimtutor',
        detail: 'Crash course',
        group: 'Command',
        command: 'vimtutor',
        keywords: 'tutor tutorial',
        hidden: true,
        run: () =>
          notify('Step 1: Learn h/j/k/l. Step 2: Refuse to touch a mouse ever again.', 'fun'),
      },
      {
        id: 'egg-matrix',
        label: 'matrix',
        detail: 'Enter the mainframe',
        group: 'Command',
        command: 'matrix',
        keywords: 'matrix rain neo',
        hidden: true,
        run: () => triggerMatrix(),
      },
      {
        id: 'egg-barrel',
        label: 'do a barrel roll',
        detail: 'Hold onto your panes',
        group: 'Command',
        command: 'do a barrel roll',
        keywords: 'barrel roll spin flip',
        hidden: true,
        run: triggerBarrelRoll,
      },
    ];

    const themeActions: PaletteAction[] = THEME_FLAVORS.map((flavor) => ({
      id: `theme-${flavor.id}`,
      label: flavor.label,
      detail: 'Switch Tokyo Night palette flavor',
      group: 'Theme',
      command: `theme ${flavor.id}`,
      keywords: `colorscheme ${flavor.id} dark light`,
      run: () => applyTheme(flavor.id),
    }));

    const projectActions: PaletteAction[] = PROJECTS.map((project) => ({
      id: `project-${project.id}`,
      label: project.name,
      detail: `${project.primaryLang} · ${project.tagline}`,
      group: 'Project',
      keywords: `${project.slug} ${project.status} ${project.stack.join(' ')}`,
      run: () => openProject(project.id),
    }));

    const expActions: PaletteAction[] = EXPERIENCE.map((entry) => ({
      id: `exp-${entry.id}`,
      label: `${entry.organization} - ${entry.role}`,
      detail: entry.period,
      group: 'Experience',
      keywords: `${entry.kind} ${entry.scope} ${entry.stack.join(' ')}`,
      run: () => openExperience(entry.id),
    }));

    const skillActions: PaletteAction[] = SKILLS.map((skill) => ({
      id: `skill-${skill.id}`,
      label: skill.name,
      detail: skill.roleLabel,
      group: 'Skill',
      keywords: `${skill.category} ${(skill.ecosystem ?? []).join(' ')}`,
      run: () => openSkill(skill.id),
    }));

    return [
      ...sectionActions,
      ...projectActions,
      ...commandActions,
      ...themeActions,
      ...expActions,
      ...skillActions,
    ];
  }, [
    applyTheme,
    copyText,
    downloadResume,
    navigateToSection,
    notify,
    openExperience,
    openProject,
    openSkill,
    triggerBarrelRoll,
    triggerMatrix,
    triggerQuitTrap,
  ]);

  // Move helper for vertical selection / scrolling
  const moveVertical = useCallback(
    (delta: number) => {
      if (focusedPane === 'explorer') {
        const idx = NAV_SECTIONS.findIndex((s) => s.id === activeSection);
        const next = Math.max(0, Math.min(NAV_SECTIONS.length - 1, idx + delta));
        setActiveSection(NAV_SECTIONS[next].id);
        return;
      }

      if (activeSection === 'about') {
        if (focusedPane === 'primary') {
          setFeaturedIndex((prev) => Math.max(0, Math.min(FEATURED_COUNT - 1, prev + delta)));
        } else {
          setAboutLinkIndex((prev) => Math.max(0, Math.min(QUICK_LINK_COUNT - 1, prev + delta)));
        }
        return;
      }

      if (activeSection === 'projects') {
        if (focusedPane === 'primary') {
          if (filteredProjects.length === 0) return;
          const idx = selectedProject
            ? filteredProjects.findIndex((p) => p.id === selectedProject.id)
            : 0;
          const next = Math.max(0, Math.min(filteredProjects.length - 1, idx + delta));
          setSelectedProjectId(filteredProjects[next].id);
          inspectorScrollRef.current?.scrollTo({ top: 0 });
        } else {
          inspectorScrollRef.current?.scrollBy({ top: delta * 96, behavior: 'smooth' });
        }
        return;
      }

      if (activeSection === 'experience') {
        if (focusedPane === 'primary') {
          const idx = EXPERIENCE.findIndex((item) => item.id === selectedExpId);
          const next = Math.max(0, Math.min(EXPERIENCE.length - 1, idx + delta));
          setSelectedExpId(EXPERIENCE[next].id);
          inspectorScrollRef.current?.scrollTo({ top: 0 });
        } else {
          inspectorScrollRef.current?.scrollBy({ top: delta * 96, behavior: 'smooth' });
        }
        return;
      }

      if (activeSection === 'stack') {
        if (focusedPane === 'primary') {
          const idx = filteredSkills.findIndex((s) => s.id === selectedSkill.id);
          const next = Math.max(0, Math.min(filteredSkills.length - 1, idx + delta));
          setSelectedSkillId(filteredSkills[next].id);
        } else {
          inspectorScrollRef.current?.scrollBy({ top: delta * 96, behavior: 'smooth' });
        }
      }
    },
    [
      activeSection,
      filteredProjects,
      filteredSkills,
      focusedPane,
      selectedExpId,
      selectedProject,
      selectedSkill,
    ],
  );

  const jumpEdge = useCallback(
    (edge: 'top' | 'bottom') => {
      if (focusedPane === 'explorer') {
        setActiveSection(NAV_SECTIONS[edge === 'top' ? 0 : NAV_SECTIONS.length - 1].id);
        return;
      }

      if (activeSection === 'about') {
        if (focusedPane === 'primary') {
          setFeaturedIndex(edge === 'top' ? 0 : FEATURED_COUNT - 1);
          primaryScrollRef.current?.scrollTo({
            top: edge === 'top' ? 0 : primaryScrollRef.current.scrollHeight,
            behavior: 'smooth',
          });
        } else {
          setAboutLinkIndex(edge === 'top' ? 0 : QUICK_LINK_COUNT - 1);
        }
        return;
      }

      if (activeSection === 'projects') {
        if (focusedPane === 'primary' && filteredProjects.length > 0) {
          setSelectedProjectId(
            filteredProjects[edge === 'top' ? 0 : filteredProjects.length - 1].id,
          );
        } else if (inspectorScrollRef.current) {
          inspectorScrollRef.current.scrollTo({
            top: edge === 'top' ? 0 : inspectorScrollRef.current.scrollHeight,
            behavior: 'smooth',
          });
        }
        return;
      }

      if (activeSection === 'experience') {
        if (focusedPane === 'primary') {
          setSelectedExpId(EXPERIENCE[edge === 'top' ? 0 : EXPERIENCE.length - 1].id);
        } else if (inspectorScrollRef.current) {
          inspectorScrollRef.current.scrollTo({
            top: edge === 'top' ? 0 : inspectorScrollRef.current.scrollHeight,
            behavior: 'smooth',
          });
        }
        return;
      }

      if (activeSection === 'stack') {
        if (focusedPane === 'primary' && filteredSkills.length > 0) {
          setSelectedSkillId(filteredSkills[edge === 'top' ? 0 : filteredSkills.length - 1].id);
        } else if (inspectorScrollRef.current) {
          inspectorScrollRef.current.scrollTo({
            top: edge === 'top' ? 0 : inspectorScrollRef.current.scrollHeight,
            behavior: 'smooth',
          });
        }
      }
    },
    [activeSection, filteredProjects, filteredSkills, focusedPane],
  );

  const activateSelection = useCallback(() => {
    if (focusedPane === 'explorer') {
      setFocusedPane('primary');
      return;
    }

    if (activeSection === 'about') {
      if (focusedPane === 'primary') {
        const target = PROJECTS[featuredIndex];
        if (target) openProject(target.id);
      } else {
        const link = DIRECT_LINKS[aboutLinkIndex];
        if (link) void copyText(`about-${link.id}`, link.copyValue, link.label);
      }
      return;
    }

    if (activeSection === 'projects' && focusedPane === 'primary' && selectedProject) {
      setFocusedPane('inspector');
      return;
    }

    if (activeSection === 'experience' && focusedPane === 'primary') {
      setFocusedPane('inspector');
      return;
    }

    if (activeSection === 'stack' && focusedPane === 'primary') {
      const firstProjectId = selectedSkill.projectIds[0];
      if (firstProjectId) {
        openProject(firstProjectId);
      } else {
        setFocusedPane('inspector');
      }
    }
  }, [
    aboutLinkIndex,
    activeSection,
    copyText,
    featuredIndex,
    focusedPane,
    openProject,
    selectedProject,
    selectedSkill,
  ]);

  // Global keyboard handler
  useEffect(() => {
    function clearPending() {
      setPendingKey(null);
      if (pendingTimerRef.current) {
        window.clearTimeout(pendingTimerRef.current);
        pendingTimerRef.current = null;
      }
    }

    function handleKeyDown(e: KeyboardEvent) {
      // Ctrl/Cmd+K always toggles the command palette
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setHelpOpen(false);
        setPaletteMode('command');
        setPaletteOpen((prev) => !prev);
        return;
      }

      if (paletteOpen) return;
      if (helpOpen) {
        if (e.key === 'Escape' || e.key === '?') {
          e.preventDefault();
          setHelpOpen(false);
        }
        return;
      }

      // Editable inputs: only intercept Escape to exit insert mode
      if (isEditableTarget(e.target)) {
        if (e.key === 'Escape') {
          e.preventDefault();
          (e.target as HTMLElement).blur();
          setIsInsertMode(false);
        }
        return;
      }

      // Ctrl+C with no selected text: classic Vim reminder
      if (e.ctrlKey && !e.metaKey && !e.altKey && e.key.toLowerCase() === 'c') {
        const selectedText = window.getSelection()?.toString() ?? '';
        if (!selectedText && !isEditableTarget(e.target)) {
          notify(
            'Type :qa! and press <Enter> to abandon... wait, no, that will not work either.',
            'warn',
          );
        }
        return;
      }

      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const key = e.key;

      // Track Konami code sequence silently
      const expected = KONAMI_SEQUENCE[konamiIndexRef.current];
      if (key === expected || key.toLowerCase() === expected) {
        konamiIndexRef.current += 1;
        if (konamiIndexRef.current === KONAMI_SEQUENCE.length) {
          konamiIndexRef.current = 0;
          e.preventDefault();
          triggerMatrix('Cheat code accepted: +30 lives, still zero AI/ML.');
          return;
        }
      } else if (konamiIndexRef.current === 2 && key === 'ArrowUp') {
        konamiIndexRef.current = 2;
      } else {
        konamiIndexRef.current = key === KONAMI_SEQUENCE[0] ? 1 : 0;
      }

      // Resolve two-key Vim sequences ('gg', 'dd', 'ZZ', 'ZQ')
      if (pendingKey === 'g') {
        clearPending();
        if (key === 'g') {
          e.preventDefault();
          jumpEdge('top');
          return;
        }
      } else if (pendingKey === 'd') {
        clearPending();
        if (key === 'd') {
          e.preventDefault();
          notify("E21: Cannot make changes, 'modifiable' is off. Hands off the resume.", 'error');
          return;
        }
      } else if (pendingKey === 'Z') {
        clearPending();
        if (key === 'Z' || key === 'Q') {
          e.preventDefault();
          triggerQuitTrap('z');
          return;
        }
      }

      // Direct section switching (1-4)
      const matchedSection = NAV_SECTIONS.find((s) => s.key === key);
      if (matchedSection) {
        e.preventDefault();
        blurNonEditableFocus();
        navigateToSection(matchedSection.id);
        return;
      }

      if (key === '0' && window.innerWidth >= 1024) {
        e.preventDefault();
        blurNonEditableFocus();
        setFocusedPane('explorer');
        return;
      }

      if (key === 'j' || key === 'ArrowDown') {
        e.preventDefault();
        blurNonEditableFocus();
        moveVertical(1);
        return;
      }

      if (key === 'k' || key === 'ArrowUp') {
        e.preventDefault();
        blurNonEditableFocus();
        moveVertical(-1);
        return;
      }

      if (key === 'h' || key === 'ArrowLeft') {
        e.preventDefault();
        blurNonEditableFocus();
        const hasSidebar = window.innerWidth >= 1024;
        setFocusedPane((prev) => {
          if (prev === 'inspector') return 'primary';
          if (prev === 'primary' && hasSidebar) return 'explorer';
          return prev;
        });
        return;
      }

      if (key === 'l' || key === 'ArrowRight') {
        e.preventDefault();
        blurNonEditableFocus();
        setFocusedPane((prev) => {
          if (prev === 'explorer') return 'primary';
          if (prev === 'primary') return 'inspector';
          return prev;
        });
        return;
      }

      if (key === 'g' || key === 'd' || key === 'Z') {
        e.preventDefault();
        blurNonEditableFocus();
        setPendingKey(key);
        pendingTimerRef.current = window.setTimeout(() => setPendingKey(null), 550);
        return;
      }

      if (key === 'u') {
        e.preventDefault();
        notify('Already at oldest change (2019, intern year).', 'fun');
        return;
      }

      if (key === 'i') {
        e.preventDefault();
        notify('-- INSERT -- denied. Read-only buffer (press / to search or : for commands).', 'warn');
        return;
      }

      if (key === 'G') {
        e.preventDefault();
        blurNonEditableFocus();
        jumpEdge('bottom');
        return;
      }

      if (key === 'Enter') {
        const active = document.activeElement;
        if (active instanceof HTMLButtonElement || active instanceof HTMLAnchorElement) {
          return;
        }
        e.preventDefault();
        activateSelection();
        return;
      }

      if (key === 'y') {
        e.preventDefault();
        if (activeSection === 'projects' && selectedProject) {
          void copyText(`repo-${selectedProject.id}`, selectedProject.repoUrl, 'repository URL');
        } else {
          void copyText('yank-email', PROFILE.email, 'email');
        }
        return;
      }

      if (key === 'f' && (activeSection === 'projects' || activeSection === 'stack')) {
        e.preventDefault();
        cycleFilter();
        return;
      }

      if ((key === ']' || key === '[') && activeSection === 'projects') {
        e.preventDefault();
        setInspectorTab((prev) => {
          const idx = INSPECTOR_TABS.indexOf(prev);
          const dir = key === ']' ? 1 : -1;
          return INSPECTOR_TABS[(idx + dir + INSPECTOR_TABS.length) % INSPECTOR_TABS.length];
        });
        return;
      }

      if (key === '/') {
        e.preventDefault();
        if (activeSection === 'projects' && projectSearchRef.current) {
          projectSearchRef.current.focus();
        } else {
          openPalette('find');
        }
        return;
      }

      if (key === ':') {
        e.preventDefault();
        openPalette('command');
        return;
      }

      if (key === '?') {
        e.preventDefault();
        setHelpOpen(true);
        return;
      }

      if (key === 't') {
        e.preventDefault();
        cycleTheme();
        return;
      }

      if (key === 'Escape') {
        clearPending();
        if (activeSection === 'projects' && (projectSearch || projectCategory !== 'All')) {
          setProjectSearch('');
          setProjectCategory('All');
          notify('Cleared project filters.');
        } else if (activeSection === 'stack' && skillCategory !== 'All') {
          setSkillCategory('All');
          notify('Cleared stack filter.');
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    activateSelection,
    activeSection,
    blurNonEditableFocus,
    copyText,
    cycleFilter,
    cycleTheme,
    helpOpen,
    jumpEdge,
    moveVertical,
    navigateToSection,
    notify,
    openPalette,
    paletteOpen,
    pendingKey,
    projectCategory,
    projectSearch,
    selectedProject,
    skillCategory,
    triggerMatrix,
    triggerQuitTrap,
  ]);

  // Derived real statusline values
  const mode: VimMode = paletteOpen
    ? 'COMMAND'
    : helpOpen
      ? 'HELP'
      : isInsertMode
        ? 'INSERT'
        : 'NORMAL';

  const activeNav = NAV_SECTIONS.find((s) => s.id === activeSection) ?? NAV_SECTIONS[0];
  const locationLabel =
    activeSection === 'projects' && selectedProject
      ? `projects/${selectedProject.slug}`
      : activeNav.filename;

  const positionLabel = useMemo(() => {
    if (focusedPane === 'explorer') {
      const idx = NAV_SECTIONS.findIndex((s) => s.id === activeSection) + 1;
      return `explorer ${idx}/${NAV_SECTIONS.length}`;
    }
    if (activeSection === 'about') {
      return focusedPane === 'inspector'
        ? `link ${aboutLinkIndex + 1}/${QUICK_LINK_COUNT}`
        : `selected ${featuredIndex + 1}/${FEATURED_COUNT}`;
    }
    if (activeSection === 'projects') {
      const idx = selectedProject
        ? filteredProjects.findIndex((p) => p.id === selectedProject.id) + 1
        : 0;
      return `${idx}/${filteredProjects.length}`;
    }
    if (activeSection === 'experience') {
      const idx = EXPERIENCE.findIndex((e) => e.id === selectedExpId) + 1;
      return `${idx}/${EXPERIENCE.length}`;
    }
    const idx = filteredSkills.findIndex((s) => s.id === selectedSkill.id) + 1;
    return `${idx}/${filteredSkills.length}`;
  }, [
    aboutLinkIndex,
    activeSection,
    featuredIndex,
    filteredProjects,
    filteredSkills,
    focusedPane,
    selectedExpId,
    selectedProject,
    selectedSkill,
  ]);

  return (
    <div
      className={`flex min-h-dvh w-full flex-col gap-2 bg-[var(--tn-bg-dark)] p-2 text-[var(--tn-fg)] sm:p-3 md:h-dvh md:overflow-hidden ${
        barrelRolling ? 'tui-barrel-roll' : ''
      }`}
    >
      <TopBar
        activeSection={activeSection}
        onSelectSection={(section) => navigateToSection(section)}
        onOpenCommands={() => openPalette('command')}
        onBrandClick={handleBrandClick}
      />

      <div className="grid min-h-0 flex-1 grid-cols-1 gap-2.5 pt-0.5 lg:grid-cols-[248px_1fr]">
        <Sidebar
          activeSection={activeSection}
          selectedProjectId={selectedProject?.id ?? PROJECTS[0].id}
          focused={focusedPane === 'explorer'}
          theme={theme}
          onFocus={() => setFocusedPane('explorer')}
          onSelectSection={(section) => navigateToSection(section, 'primary')}
          onSelectProject={openProject}
          onCycleTheme={cycleTheme}
          onCopyEmail={() => void copyText('sidebar-email', PROFILE.email, 'email')}
        />

        <main className="flex min-h-0 min-w-0 flex-1 flex-col">
          {activeSection === 'about' && (
            <AboutView
              focusedPane={focusedPane}
              selectedFeaturedIndex={featuredIndex}
              selectedLinkIndex={aboutLinkIndex}
              copiedKey={copiedKey}
              primaryScrollRef={primaryScrollRef}
              inspectorScrollRef={inspectorScrollRef}
              onFocusPane={setFocusedPane}
              onSelectFeaturedIndex={setFeaturedIndex}
              onSelectLinkIndex={setAboutLinkIndex}
              onOpenProject={openProject}
              onNavigate={(section) => navigateToSection(section)}
              onCopy={(key, value, label) => void copyText(key, value, label)}
              onDownloadResume={downloadResume}
              onOpenHelp={() => setHelpOpen(true)}
              onOpenSearch={() => openPalette('find')}
              onOpenCommands={() => openPalette('command')}
              onBannerClick={handleBannerClick}
            />
          )}

          {activeSection === 'projects' && (
            <ProjectsView
              projects={filteredProjects}
              totalCount={PROJECTS.length}
              selectedProject={selectedProject}
              category={projectCategory}
              searchQuery={projectSearch}
              inspectorTab={inspectorTab}
              focusedPane={focusedPane}
              copiedKey={copiedKey}
              searchInputRef={projectSearchRef}
              inspectorScrollRef={inspectorScrollRef}
              onFocusPane={setFocusedPane}
              onSelectProject={(id) => {
                setSelectedProjectId(id);
                inspectorScrollRef.current?.scrollTo({ top: 0 });
              }}
              onSelectCategory={setProjectCategory}
              onSearchChange={setProjectSearch}
              onSelectInspectorTab={(tab) => {
                setInspectorTab(tab);
                inspectorScrollRef.current?.scrollTo({ top: 0 });
              }}
              onCopy={(key, value, label) => void copyText(key, value, label)}
              onInputFocusChange={setIsInsertMode}
            />
          )}

          {activeSection === 'experience' && (
            <ExperienceView
              selectedId={selectedExpId}
              focusedPane={focusedPane}
              copiedKey={copiedKey}
              inspectorScrollRef={inspectorScrollRef}
              onFocusPane={setFocusedPane}
              onSelect={(id) => {
                setSelectedExpId(id);
                inspectorScrollRef.current?.scrollTo({ top: 0 });
              }}
              onCopyResume={() => void copyText('resume', buildPlainTextResume(), 'resume text')}
              onDownloadResume={downloadResume}
            />
          )}

          {activeSection === 'stack' && (
            <StackView
              skills={filteredSkills}
              totalCount={SKILLS.length}
              selectedSkill={selectedSkill}
              category={skillCategory}
              focusedPane={focusedPane}
              inspectorScrollRef={inspectorScrollRef}
              onFocusPane={setFocusedPane}
              onSelectSkill={setSelectedSkillId}
              onSelectCategory={setSkillCategory}
              onJumpToSkill={openSkill}
              onOpenProject={openProject}
            />
          )}
        </main>
      </div>

      <StatusBar
        mode={mode}
        locationLabel={locationLabel}
        positionLabel={positionLabel}
        activeSection={activeSection}
        pendingKey={pendingKey}
        onOpenSearch={() => openPalette('find')}
        onOpenCommands={() => openPalette('command')}
        onOpenHelp={() => setHelpOpen(true)}
        onCycleFilter={cycleFilter}
        onCycleTheme={cycleTheme}
      />

      <CommandPalette
        open={paletteOpen}
        initialMode={paletteMode}
        actions={paletteActions}
        onClose={() => setPaletteOpen(false)}
        onUnknownCommand={(raw) => {
          if (/^w?q+a*!*$/i.test(raw)) {
            triggerQuitTrap(raw.includes('w') ? 'wq' : 'bang');
            return;
          }
          notify(`E492: Not an editor command: ${raw}`, 'error');
        }}
      />

      <HelpModal open={helpOpen} onClose={() => setHelpOpen(false)} />

      <MatrixRain active={matrixActive} onDone={() => setMatrixActive(false)} />

      {/* Quiet transient toast notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed right-3 bottom-12 z-40 max-w-md border bg-[var(--tn-bg-surface)] px-3 py-2 text-xs leading-relaxed text-[var(--tn-fg)] ${TOAST_BORDER[toast.tone]}`}
        >
          <button
            type="button"
            onClick={() => setToast(null)}
            className="cursor-pointer text-left"
          >
            {toast.message}
          </button>
        </div>
      )}
    </div>
  );
}
