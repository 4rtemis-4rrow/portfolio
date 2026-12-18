import type {
  DirectLink,
  ExperienceEntry,
  NavSection,
  Project,
  SkillItem,
  ThemeFlavor,
} from '../types';

/**
 * Single source of truth for all portfolio content.
 * Edit any entry below to update copy, links, projects, experience, or stack.
 */

export const THEME_FLAVORS: { id: ThemeFlavor; label: string }[] = [
  { id: 'night', label: 'tokyonight-night' },
  { id: 'storm', label: 'tokyonight-storm' },
  { id: 'moon', label: 'tokyonight-moon' },
  { id: 'day', label: 'tokyonight-day' },
];

export const NAV_SECTIONS: NavSection[] = [
  { id: 'about', key: '1', label: 'About', filename: 'about.md' },
  { id: 'projects', key: '2', label: 'Projects', filename: 'projects/', isDir: true },
  { id: 'experience', key: '3', label: 'Experience', filename: 'experience.log' },
  { id: 'stack', key: '4', label: 'Stack', filename: 'stack.toml' },
];

export const PROFILE = {
  handle: 'mahmoud.othman',
  githubHandle: '4rtemis-4rrow',
  name: 'Mahmoud Othman',
  role: 'Fullstack Software Developer',
  shortRole: 'Fullstack / Systems',
  specialty: 'Big Data (not AI/ML)',
  shortSpecialty: 'Big Data (no AI/ML)',
  focus: 'Go · Rust · Python · TS',
  email: 'mahmoud.othman.3579@gmail.com',
  githubUrl: 'https://github.com/4rtemis-4rrow',
  githubDisplay: 'github.com/4rtemis-4rrow',
  yearsExperience: '7 yrs (2019-2026)',
  headline:
    'Puzzle addict disguised as a software engineer. Will happily spend six hours wrestling a problem just to stumble onto a two-line solution, or write a container runtime because the weekend looked suspiciously quiet.',
  bio: 'Some puzzles require JavaScript, which I accept with the calm dignity of someone staring into a node_modules folder. Send help. By trade I build across the full stack and specialize in big data - the actual moving, shaping, and crunching massive volumes of data kind, not duct-taping a prompt to an API and calling it AI/ML. Over six years at OTECH.SPACE I went from intern to department head, and whenever a tool feels too much like magic, my first instinct is to rebuild a smaller version of it from scratch just to see how it ticks.',
  projectsDisclaimer:
    'Only the interesting ones - the usual boring CRUD and fullstack apps were politely left out.',
  stackDisclaimer:
    'Fullstack developer with a specialization in big data (not AI/ML).',
  capabilities: [
    {
      title: 'Fullstack & Web',
      metric: 'TS · React · Go · Python',
      detail:
        'Shipping dependable web apps and backend services, and occasionally building a zero-dependency JS framework out of sheer curiosity.',
    },
    {
      title: 'Systems & Internals',
      metric: 'Rust · Go · C · Assembly',
      detail:
        'Reverse proxies, containers, agentless SSH tooling, and language transpilers. Abstractions are only fun after you peel them open.',
    },
    {
      title: 'Big Data (not AI/ML)',
      metric: 'Pipelines · NumPy · Scale',
      detail:
        'High-volume ingestion, transformation, and fast data processing. Strictly real data engineering, zero generative-AI buzzwords required.',
    },
  ],
  currently: [
    {
      label: 'Tinkering',
      value: 'Proxies, containers, C-backed Python, and a custom language that compiles down to C.',
    },
    {
      label: 'Specialty',
      value: 'Fullstack architecture & big data systems (not AI/ML; yes, I will keep clarifying).',
    },
    {
      label: 'Weakness',
      value: 'Asking "how hard can it be to write my own?" at 11:45 PM on a Friday.',
    },
  ],
  principles: [
    'A 6-hour debugging sprint that ends in a 2-line diff is still a glorious victory.',
    'The fastest way to trust an abstraction is to build a tiny version of it yourself.',
    'Keep production code calm and boring; save the custom transpilers for the fun repos.',
  ],
  asciiBanner: [
    '███╗   ███╗ █████╗ ██╗  ██╗███╗   ███╗ ██████╗ ██╗   ██╗██████╗      ██████╗ ████████╗██╗  ██╗███╗   ███╗ █████╗ ███╗   ██╗',
    '████╗ ████║██╔══██╗██║  ██║████╗ ████║██╔═══██╗██║   ██║██╔══██╗    ██╔═══██╗╚══██╔══╝██║  ██║████╗ ████║██╔══██╗████╗  ██║',
    '██╔████╔██║███████║███████║██╔████╔██║██║   ██║██║   ██║██║  ██║    ██║   ██║   ██║   ███████║██╔████╔██║███████║██╔██╗ ██║',
    '██║╚██╔╝██║██╔══██║██╔══██║██║╚██╔╝██║██║   ██║██║   ██║██║  ██║    ██║   ██║   ██║   ██╔══██║██║╚██╔╝██║██╔══██║██║╚██╗██║',
    '██║ ╚═╝ ██║██║  ██║██║  ██║██║ ╚═╝ ██║╚██████╔╝╚██████╔╝██████╔╝    ╚██████╔╝   ██║   ██║  ██║██║ ╚═╝ ██║██║  ██║██║ ╚████║',
    '╚═╝     ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝     ╚═╝ ╚═════╝  ╚═════╝ ╚═════╝      ╚═════╝    ╚═╝   ╚═╝  ╚═╝╚═╝     ╚═╝╚═╝  ╚═╝╚═╝  ╚═══╝',
  ],
};

export const DIRECT_LINKS: DirectLink[] = [
  {
    id: 'email',
    label: 'email',
    display: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
    copyValue: PROFILE.email,
    note: 'Direct inbox - click to compose or copy.',
  },
  {
    id: 'github',
    label: 'github',
    display: PROFILE.githubDisplay,
    href: PROFILE.githubUrl,
    copyValue: PROFILE.githubUrl,
    external: true,
    note: 'Repos, experiments, and questionable weekend ideas.',
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'axiom',
    slug: 'axiom',
    name: 'Axiom',
    category: 'Systems',
    primaryLang: 'Rust',
    role: 'Author',
    status: 'Reverse Proxy',
    tagline: 'A complete reverse proxy, ingress controller, and load balancer built on Cloudflare Pingora.',
    summary:
      'Axiom is a full-featured, highly capable reverse proxy, ingress layer, and load balancer written in Rust around Cloudflare’s Pingora framework. It handles routing, upstream selection, and connection management on a memory-safe, async networking foundation with no garbage-collector pauses.',
    motivation:
      'Wanted a serious, battle-ready proxy built on modern Rust primitives rather than gluing together fragile legacy configs, and Pingora was far too interesting to leave on the shelf.',
    stack: ['Rust', 'Cloudflare Pingora', 'Tokio', 'HTTP/TLS', 'Networking'],
    highlights: [
      'Built directly on Cloudflare’s Pingora engine for low-overhead, memory-safe asynchronous proxying.',
      'Combines reverse proxying, ingress routing rules, and configurable upstream load balancing in one cohesive binary.',
      'Supports upstream health awareness and clean failover paths to keep traffic flowing when backends misbehave.',
      'Designed around crisp request/response lifecycle hooks for inspecting, forwarding, and shaping traffic cleanly.',
    ],
    specs: [
      { label: 'Language', value: 'Rust' },
      { label: 'Core engine', value: 'Cloudflare Pingora' },
      { label: 'Role', value: 'Proxy · Ingress · LB' },
    ],
    architecture: [
      '  [Clients] ──HTTP / TLS──▶ [Axiom Listener (Pingora)]',
      '                                      │',
      '                                      ▼',
      '                            [Ingress & Route Rules]',
      '                                      │',
      '                                      ▼',
      '                       [Load Balancer + Health Checks]',
      '                         ┌────────────┼────────────┐',
      '                         ▼            ▼            ▼',
      '                    [Upstream A] [Upstream B] [Upstream C]',
    ].join('\n'),
    architectureNotes: [
      'Pingora owns the async event loop, connection pooling, and TLS handling so Axiom focuses on routing policy and ingress behavior.',
      'Route matching resolves host and path rules before delegating peer selection to the configured load-balancing strategy.',
      'Keep-alive pooling to upstream services avoids redundant handshakes under sustained traffic.',
    ],
    snippet: {
      filename: 'src/proxy/upstream.rs',
      language: 'Rust',
      caption: 'Representative Pingora ProxyHttp upstream-selection hook.',
      lines: [
        [{ text: '#[async_trait]', kind: 'prop' }],
        [
          { text: 'impl ', kind: 'keyword' },
          { text: 'ProxyHttp ', kind: 'type' },
          { text: 'for ', kind: 'keyword' },
          { text: 'AxiomProxy ', kind: 'type' },
          { text: '{', kind: 'plain' },
        ],
        [
          { text: '    type ', kind: 'keyword' },
          { text: 'CTX ', kind: 'type' },
          { text: '= ', kind: 'operator' },
          { text: 'RouteContext', kind: 'type' },
          { text: ';', kind: 'plain' },
        ],
        [
          { text: '    async fn ', kind: 'keyword' },
          { text: 'upstream_peer', kind: 'func' },
          { text: '(&', kind: 'plain' },
          { text: 'self', kind: 'keyword' },
          { text: ', session: &', kind: 'plain' },
          { text: 'mut ', kind: 'keyword' },
          { text: 'Session', kind: 'type' },
          { text: ', ctx: &', kind: 'plain' },
          { text: 'mut ', kind: 'keyword' },
          { text: 'Self', kind: 'type' },
          { text: '::', kind: 'operator' },
          { text: 'CTX', kind: 'type' },
          { text: ') -> ', kind: 'operator' },
          { text: 'Result', kind: 'type' },
          { text: '<', kind: 'plain' },
          { text: 'Box', kind: 'type' },
          { text: '<', kind: 'plain' },
          { text: 'HttpPeer', kind: 'type' },
          { text: '>> {', kind: 'plain' },
        ],
        [
          { text: '        let ', kind: 'keyword' },
          { text: 'header = session.', kind: 'plain' },
          { text: 'req_header', kind: 'func' },
          { text: '();', kind: 'plain' },
        ],
        [
          { text: '        let ', kind: 'keyword' },
          { text: 'pool = ', kind: 'plain' },
          { text: 'self', kind: 'keyword' },
          { text: '.router.', kind: 'plain' },
          { text: 'resolve', kind: 'func' },
          { text: '(header, ctx)?;', kind: 'plain' },
        ],
        [
          { text: '        let ', kind: 'keyword' },
          { text: 'backend = pool.', kind: 'plain' },
          { text: 'select', kind: 'func' },
          { text: '(ctx.', kind: 'plain' },
          { text: 'affinity_key', kind: 'func' },
          { text: '(), ', kind: 'plain' },
          { text: '256', kind: 'number' },
          { text: ').', kind: 'plain' },
          { text: 'ok_or_else', kind: 'func' },
          { text: '(no_healthy_peer)?;', kind: 'plain' },
        ],
        [
          { text: '        Ok', kind: 'type' },
          { text: '(', kind: 'plain' },
          { text: 'Box', kind: 'type' },
          { text: '::', kind: 'operator' },
          { text: 'new', kind: 'func' },
          { text: '(', kind: 'plain' },
          { text: 'HttpPeer', kind: 'type' },
          { text: '::', kind: 'operator' },
          { text: 'new', kind: 'func' },
          { text: '(backend, ctx.tls, ctx.sni.', kind: 'plain' },
          { text: 'clone', kind: 'func' },
          { text: '())))', kind: 'plain' },
        ],
        [{ text: '    }', kind: 'plain' }],
        [{ text: '}', kind: 'plain' }],
      ],
    },
    repoUrl: 'https://github.com/4rtemis-4rrow/axiom',
  },
  {
    id: 'quasar',
    slug: 'quasar',
    name: 'Quasar',
    category: 'Backend',
    primaryLang: 'C / Cython',
    role: 'Author',
    status: 'Web Framework',
    tagline: 'A highly optimized (in theory) Python experimental backend framework written mostly in C and Cython for near-native speed.',
    summary:
      'Quasar pairs an ergonomic, flexible Python API with a core built predominantly in C and Cython. By pushing the hottest execution paths (parsing, routing, and request/response plumbing) out of interpreted Python and into compiled native code, it delivers near-native speed without forcing rigid framework opinions.',
    motivation:
      'Python is delightful to write backends in until you look closely at how much CPU gets burned before your handler even starts running. Quasar moves the heavy lifting to C so Python stays the fun part.',
    stack: ['Python', 'C', 'Cython', 'HTTP', 'CPython C API'],
    highlights: [
      'Majority of the runtime core implemented in C and Cython to eliminate interpreted overhead on the hot path.',
      'Near-native request handling speed paired with a clean, flexible Python interface for application code.',
      'Minimal allocations across request parsing, route dispatch, and response serialization.',
      'Stays unopinionated and adaptable so teams can wire in their own storage, serialization, or middleware.',
      'It ended up being slower than Flask, still trying to optimize it further.',
    ],
    specs: [
      { label: 'Core', value: 'C & Cython' },
      { label: 'Surface API', value: 'Python' },
      { label: 'Focus', value: 'Near-native speed' },
    ],
    architecture: [
      '  [TCP Socket] ──▶ [C HTTP Parser & I/O] ──▶ [Cython Router]',
      '                                                   │',
      '                                       zero-fluff dispatch',
      '                                                   ▼',
      '  [Client] ◀── [C Response Writer] ◀── [Python Route Handler]',
    ].join('\n'),
    architectureNotes: [
      'HTTP parsing and buffer handling live in compiled C to avoid creating throwaway Python objects on every header.',
      'Cython bridges the native core to user-defined Python handlers with static typing and direct C-struct access.',
      'Handlers stay straightforward Python while keeping full flexibility over middleware and response formatting.',
    ],
    snippet: {
      filename: 'quasar/core/dispatch.pyx',
      language: 'Cython',
      caption: 'Compiled Cython boundary handing off a matched C request to Python.',
      lines: [
        [{ text: '# cython: language_level=3, boundscheck=False', kind: 'comment' }],
        [
          { text: 'cdef class ', kind: 'keyword' },
          { text: 'RequestContext', kind: 'type' },
          { text: ':', kind: 'plain' },
        ],
        [
          { text: '    cdef ', kind: 'keyword' },
          { text: 'const char*', kind: 'type' },
          { text: ' method', kind: 'plain' },
        ],
        [
          { text: '    cdef ', kind: 'keyword' },
          { text: 'const char*', kind: 'type' },
          { text: ' path', kind: 'plain' },
        ],
        [
          { text: '    cdef object ', kind: 'keyword' },
          { text: 'params', kind: 'plain' },
        ],
        [{ text: '', kind: 'plain' }],
        [
          { text: 'cdef inline ', kind: 'keyword' },
          { text: 'int ', kind: 'type' },
          { text: 'dispatch_route', kind: 'func' },
          { text: '(RadixNode* root, ', kind: 'plain' },
          { text: 'RequestContext ', kind: 'type' },
          { text: 'ctx) ', kind: 'plain' },
          { text: 'except ', kind: 'keyword' },
          { text: '-1', kind: 'number' },
          { text: ':', kind: 'plain' },
        ],
        [
          { text: '    cdef ', kind: 'keyword' },
          { text: 'RadixNode* ', kind: 'type' },
          { text: 'hit = radix_match(root, ctx.method, ctx.path)', kind: 'plain' },
        ],
        [
          { text: '    if ', kind: 'keyword' },
          { text: 'hit == ', kind: 'plain' },
          { text: 'NULL', kind: 'keyword' },
          { text: ':', kind: 'plain' },
        ],
        [
          { text: '        return ', kind: 'keyword' },
          { text: '404', kind: 'number' },
        ],
        [
          { text: '    (<object>hit.handler)(ctx)', kind: 'plain' },
        ],
        [
          { text: '    return ', kind: 'keyword' },
          { text: '200', kind: 'number' },
        ],
      ],
    },
    repoUrl: 'https://github.com/4rtemis-4rrow/quasar',
  },
  {
    id: 'citadel',
    slug: 'citadel',
    name: 'Citadel',
    category: 'Systems',
    primaryLang: 'Go',
    role: 'Author',
    status: 'Infra Tool',
    tagline: 'A terminal-native, agentless server management tool written in Go, built directly over SSH.',
    summary:
      'Citadel is written in Go and lets you inspect and manage remote servers right from your terminal without installing a single agent, sidecar, or background daemon on target machines. If a host speaks SSH, Citadel can talk to it immediately.',
    motivation:
      'Installing a 200 MB monitoring agent just to check on a handful of Linux boxes feels like hiring a butler to turn on a light switch. SSH is already there.',
    stack: ['Go', 'SSH', 'TUI', 'Linux', 'Server Ops'],
    highlights: [
      'Completely agentless architecture: zero extra daemons, open ports, or runtime footprint on managed servers.',
      'Written in Go as a fast, terminal-native interface built for keyboard-driven workflows over a web dashboard.',
      'Reuses standard SSH authentication, keys, and host configurations already present in your environment.',
      'Cleanly manages multiple hosts from one focused session without juggling ten terminal tabs.',
    ],
    specs: [
      { label: 'Language', value: 'Go' },
      { label: 'Transport', value: 'SSH' },
      { label: 'Footprint', value: 'Agentless' },
    ],
    architecture: [
      '                                   ┌──SSH──▶ [host-01] (no agent)',
      '                                   │',
      '  [Local Terminal · Citadel (Go)] ─┼──SSH──▶ [host-02] (no agent)',
      '          │                        │',
      '     (SSH keys)                    └──SSH──▶ [host-03] (no agent)',
      '          ▼',
      '   [Local Inventory]',
    ].join('\n'),
    architectureNotes: [
      'Compiles to a standalone Go binary on your local machine; no remote bootstrap step is required beyond normal SSH reachability and key permissions.',
      'Security stays strictly bounded by existing SSH access controls, with no extra control-plane credentials to rotate.',
      'All presentation and rendering stays on your local machine inside the terminal.',
    ],
    snippet: {
      filename: '~/.config/citadel/inventory.toml',
      language: 'TOML',
      caption: 'Minimal inventory setup - no remote agent configuration needed.',
      lines: [
        [{ text: '# Point Citadel at any machine you can already SSH into', kind: 'comment' }],
        [{ text: '[defaults]', kind: 'keyword' }],
        [
          { text: 'user ', kind: 'prop' },
          { text: '= ', kind: 'operator' },
          { text: '"ops"', kind: 'string' },
        ],
        [
          { text: 'port ', kind: 'prop' },
          { text: '= ', kind: 'operator' },
          { text: '22', kind: 'number' },
        ],
        [
          { text: 'identity ', kind: 'prop' },
          { text: '= ', kind: 'operator' },
          { text: '"~/.ssh/id_ed25519"', kind: 'string' },
        ],
        [{ text: '', kind: 'plain' }],
        [{ text: '[[hosts]]', kind: 'keyword' }],
        [
          { text: 'name ', kind: 'prop' },
          { text: '= ', kind: 'operator' },
          { text: '"edge-01"', kind: 'string' },
        ],
        [
          { text: 'address ', kind: 'prop' },
          { text: '= ', kind: 'operator' },
          { text: '"10.0.4.12"', kind: 'string' },
        ],
        [
          { text: 'group ', kind: 'prop' },
          { text: '= ', kind: 'operator' },
          { text: '"ingress"', kind: 'string' },
        ],
        [{ text: '', kind: 'plain' }],
        [{ text: '[[hosts]]', kind: 'keyword' }],
        [
          { text: 'name ', kind: 'prop' },
          { text: '= ', kind: 'operator' },
          { text: '"ingest-02"', kind: 'string' },
        ],
        [
          { text: 'address ', kind: 'prop' },
          { text: '= ', kind: 'operator' },
          { text: '"10.0.8.20"', kind: 'string' },
        ],
        [
          { text: 'group ', kind: 'prop' },
          { text: '= ', kind: 'operator' },
          { text: '"data"', kind: 'string' },
        ],
      ],
    },
    repoUrl: 'https://github.com/4rtemis-4rrow/citadel',
  },
  {
    id: 'rune',
    slug: 'rune',
    name: 'Rune',
    category: 'Langs',
    primaryLang: 'Python → C',
    role: 'Author',
    status: 'Language',
    tagline: 'A programming language that transpiles to C, backed by a transpiler written in Python.',
    summary:
      'Rune is a compact, custom-designed programming language whose compiler pipeline (written in Python) lexes, parses, and emits readable C source code. Targeting C lets Rune compile down to fast native executables via any standard C compiler without reinventing decades of backend code generation.',
    motivation:
      'Every puzzle addict eventually reaches the "write your own programming language" boss fight. Python makes iterating on syntax and AST transforms joyful; C handles turning it into fast machine code.',
    stack: ['Python', 'C', 'Lexing & Parsing', 'AST', 'Codegen'],
    highlights: [
      'End-to-end transpilation pipeline in Python: tokenizer, parser, structured AST, and C emitter.',
      'Outputs clean, inspectable C code so generated logic is easy to debug and compile with gcc or clang.',
      'Clean separation between frontend syntax parsing and target-language emission.',
      'Hands-on playground for exploring language semantics, scoping, and compiler ergonomics.',
    ],
    specs: [
      { label: 'Transpiler', value: 'Python' },
      { label: 'Target output', value: 'C source' },
      { label: 'Type', value: 'Language / Compiler' },
    ],
    architecture: [
      '  [program.rn] ──▶ [Lexer] ──▶ [Parser] ──▶ [AST] ──▶ [C Emitter]',
      '                   └────────── Python ──────────┘          │',
      '                                                           ▼',
      '                                                 [out.c] ──▶ [cc]',
      '                                                               │',
      '                                                               ▼',
      '                                                       [Native Binary]',
    ].join('\n'),
    architectureNotes: [
      'Keeping the frontend in Python makes experimenting with grammar tweaks and AST passes fast and readable.',
      'Emitting standard C means Rune inherits mature optimizations, portability, and native tooling for free.',
      'Readable generated C makes verifying correctness of every language construct straightforward.',
    ],
    snippet: {
      filename: 'rune/emitter.py',
      language: 'Python',
      caption: 'Representative AST-to-C emission pass in the Python transpiler.',
      lines: [
        [
          { text: 'def ', kind: 'keyword' },
          { text: 'emit_expr', kind: 'func' },
          { text: '(node: ', kind: 'plain' },
          { text: 'Expr', kind: 'type' },
          { text: ') -> ', kind: 'operator' },
          { text: 'str', kind: 'type' },
          { text: ':', kind: 'plain' },
        ],
        [
          { text: '    match ', kind: 'keyword' },
          { text: 'node:', kind: 'plain' },
        ],
        [
          { text: '        case ', kind: 'keyword' },
          { text: 'IntLit', kind: 'type' },
          { text: '(value):', kind: 'plain' },
        ],
        [
          { text: '            return ', kind: 'keyword' },
          { text: 'str', kind: 'func' },
          { text: '(value)', kind: 'plain' },
        ],
        [
          { text: '        case ', kind: 'keyword' },
          { text: 'Ident', kind: 'type' },
          { text: '(name):', kind: 'plain' },
        ],
        [
          { text: '            return ', kind: 'keyword' },
          { text: 'name', kind: 'plain' },
        ],
        [
          { text: '        case ', kind: 'keyword' },
          { text: 'BinOp', kind: 'type' },
          { text: '(op, left, right):', kind: 'plain' },
        ],
        [
          { text: '            return ', kind: 'keyword' },
          { text: 'f"({emit_expr(left)} {op} {emit_expr(right)})"', kind: 'string' },
        ],
        [
          { text: '        case ', kind: 'keyword' },
          { text: 'Call', kind: 'type' },
          { text: '(callee, args):', kind: 'plain' },
        ],
        [
          { text: '            joined = ', kind: 'plain' },
          { text: '", "', kind: 'string' },
          { text: '.', kind: 'plain' },
          { text: 'join', kind: 'func' },
          { text: '(', kind: 'plain' },
          { text: 'emit_expr', kind: 'func' },
          { text: '(a) ', kind: 'plain' },
          { text: 'for ', kind: 'keyword' },
          { text: 'a ', kind: 'plain' },
          { text: 'in ', kind: 'keyword' },
          { text: 'args)', kind: 'plain' },
        ],
        [
          { text: '            return ', kind: 'keyword' },
          { text: 'f"{callee}({joined})"', kind: 'string' },
        ],
      ],
    },
    repoUrl: 'https://github.com/4rtemis-4rrow/rune',
  },
  {
    id: 'nova',
    slug: 'nova',
    name: 'Nova',
    category: 'Frontend',
    primaryLang: 'JavaScript',
    role: 'Author',
    status: 'UI Framework',
    tagline: 'A very lightweight JavaScript frontend framework with strictly zero dependencies.',
    summary:
      'Nova is a compact frontend framework written in plain JavaScript with zero third-party dependencies. It strips UI state and DOM updates down to the essentials: tiny enough to read in one sitting, fast enough to stay out of the browser’s way.',
    motivation:
      'Yes, I joked about JavaScript puzzles, and then I built a frontend framework anyway. Mostly to see how small and crisp reactive UI primitives stay when you refuse to pull in half of npm.',
    stack: ['JavaScript', 'HTML', 'CSS', 'DOM APIs'],
    highlights: [
      'Strictly zero runtime dependencies: no transitive package tree and no bloat.',
      'Lightweight core built directly on top of standard browser DOM primitives.',
      'Focused reactive state and component rendering kept small enough to understand end to end.',
      'Minimal footprint suited for quick embeds, lean interfaces, and zero-ceremony web apps.',
    ],
    specs: [
      { label: 'Language', value: 'JavaScript' },
      { label: 'Dependencies', value: '0' },
      { label: 'Target', value: 'Browser DOM' },
    ],
    architecture: [
      '  [Reactive State] ──notify──▶ [Nova Core (0 deps)]',
      '                                       │',
      '                                       ▼',
      '                               [Component Render]',
      '                                       │',
      '                                       ▼',
      '                              [Direct DOM Updates]',
    ].join('\n'),
    architectureNotes: [
      'No external runtime or compiler chain is required; everything runs directly against standard browser APIs.',
      'State changes trigger targeted subscriber updates instead of dragging around a heavyweight runtime.',
      'Small surface area keeps debugging as simple as opening DevTools and stepping straight through the source.',
    ],
    snippet: {
      filename: 'src/signal.js',
      language: 'JavaScript',
      caption: 'Minimal zero-dependency reactive signal primitive.',
      lines: [
        [
          { text: 'let ', kind: 'keyword' },
          { text: 'activeEffect = ', kind: 'plain' },
          { text: 'null', kind: 'keyword' },
          { text: ';', kind: 'plain' },
        ],
        [{ text: '', kind: 'plain' }],
        [
          { text: 'export function ', kind: 'keyword' },
          { text: 'signal', kind: 'func' },
          { text: '(initial) {', kind: 'plain' },
        ],
        [
          { text: '  let ', kind: 'keyword' },
          { text: 'value = initial;', kind: 'plain' },
        ],
        [
          { text: '  const ', kind: 'keyword' },
          { text: 'subs = ', kind: 'plain' },
          { text: 'new ', kind: 'keyword' },
          { text: 'Set', kind: 'type' },
          { text: '();', kind: 'plain' },
        ],
        [
          { text: '  const ', kind: 'keyword' },
          { text: 'read = () => {', kind: 'plain' },
        ],
        [
          { text: '    if ', kind: 'keyword' },
          { text: '(activeEffect) subs.', kind: 'plain' },
          { text: 'add', kind: 'func' },
          { text: '(activeEffect);', kind: 'plain' },
        ],
        [
          { text: '    return ', kind: 'keyword' },
          { text: 'value;', kind: 'plain' },
        ],
        [{ text: '  };', kind: 'plain' }],
        [
          { text: '  const ', kind: 'keyword' },
          { text: 'write = (next) => {', kind: 'plain' },
        ],
        [
          { text: '    if ', kind: 'keyword' },
          { text: '(Object.', kind: 'plain' },
          { text: 'is', kind: 'func' },
          { text: '(value, next)) ', kind: 'plain' },
          { text: 'return', kind: 'keyword' },
          { text: ';', kind: 'plain' },
        ],
        [{ text: '    value = next;', kind: 'plain' }],
        [
          { text: '    for ', kind: 'keyword' },
          { text: '(const ', kind: 'keyword' },
          { text: 'fn ', kind: 'plain' },
          { text: 'of ', kind: 'keyword' },
          { text: '[...subs]) fn();', kind: 'plain' },
        ],
        [{ text: '  };', kind: 'plain' }],
        [
          { text: '  return ', kind: 'keyword' },
          { text: '[read, write];', kind: 'plain' },
        ],
        [{ text: '}', kind: 'plain' }],
      ],
    },
    repoUrl: 'https://github.com/4rtemis-4rrow/nova',
  },
  {
    id: 'solis',
    slug: 'solis',
    name: 'Solis',
    category: 'Systems',
    primaryLang: 'Go',
    role: 'Author',
    status: 'Container Runtime',
    tagline: 'A very basic container runtime in Go - built honestly because I was bored.',
    summary:
      'Solis is a stripped-down container runtime written in Go that wraps Linux process-isolation primitives directly. No orchestration sprawl, no marketing manifesto: just a clean, readable experiment proving containers are regular Linux processes wearing a trench coat of syscalls.',
    motivation:
      'Pure, unfiltered boredom. Most people watch a movie when they have a free afternoon; I spun up isolated Linux namespaces in Go.',
    stack: ['Go', 'Linux', 'Namespaces', 'Syscalls'],
    highlights: [
      'Spawns isolated child processes directly via Linux namespace clone flags from plain Go.',
      'Keeps the runtime intentionally minimal so every isolation step is easy to trace and reason about.',
      'Hands-on exploration of what container runtimes actually do beneath the CLI.',
      'Built from scratch for the joy of demystifying everyday infrastructure.',
    ],
    specs: [
      { label: 'Language', value: 'Go' },
      { label: 'Platform', value: 'Linux' },
      { label: 'Motivation', value: 'Boredom' },
    ],
    architecture: [
      '  [solis run <cmd>] ──re-exec──▶ [Clone (UTS · PID · NS)]',
      '                                            │',
      '                                            ▼',
      '                                  [Isolated Host / Root]',
      '                                            │',
      '                                            ▼',
      '                                   [Exec Target Process]',
    ].join('\n'),
    architectureNotes: [
      'Re-executes the binary via /proc/self/exe so environment setup happens cleanly inside the new namespaces before running the user command.',
      'Uses Go’s standard syscall package to request UTS, PID, and mount namespace isolation directly from the kernel.',
      'Deliberately small and educational rather than pretending to replace containerd.',
    ],
    snippet: {
      filename: 'cmd/solis/main.go',
      language: 'Go',
      caption: 'Re-executing inside isolated Linux namespaces using Go syscalls.',
      lines: [
        [
          { text: 'func ', kind: 'keyword' },
          { text: 'run', kind: 'func' },
          { text: '(args []', kind: 'plain' },
          { text: 'string', kind: 'type' },
          { text: ') ', kind: 'plain' },
          { text: 'error ', kind: 'type' },
          { text: '{', kind: 'plain' },
        ],
        [
          { text: '    cmd ', kind: 'plain' },
          { text: ':= ', kind: 'operator' },
          { text: 'exec.', kind: 'plain' },
          { text: 'Command', kind: 'func' },
          { text: '(', kind: 'plain' },
          { text: '"/proc/self/exe"', kind: 'string' },
          { text: ', ', kind: 'plain' },
          { text: 'append', kind: 'func' },
          { text: '([]', kind: 'plain' },
          { text: 'string', kind: 'type' },
          { text: '{', kind: 'plain' },
          { text: '"child"', kind: 'string' },
          { text: '}, args...)...)', kind: 'plain' },
        ],
        [{ text: '    cmd.Stdin, cmd.Stdout, cmd.Stderr = os.Stdin, os.Stdout, os.Stderr', kind: 'plain' }],
        [
          { text: '    cmd.SysProcAttr = &syscall.', kind: 'plain' },
          { text: 'SysProcAttr', kind: 'type' },
          { text: '{', kind: 'plain' },
        ],
        [
          { text: '        Cloneflags:   syscall.', kind: 'plain' },
          { text: 'CLONE_NEWUTS', kind: 'prop' },
          { text: ' | syscall.', kind: 'plain' },
          { text: 'CLONE_NEWPID', kind: 'prop' },
          { text: ' | syscall.', kind: 'plain' },
          { text: 'CLONE_NEWNS', kind: 'prop' },
          { text: ',', kind: 'plain' },
        ],
        [
          { text: '        Unshareflags: syscall.', kind: 'plain' },
          { text: 'CLONE_NEWNS', kind: 'prop' },
          { text: ',', kind: 'plain' },
        ],
        [{ text: '    }', kind: 'plain' }],
        [
          { text: '    return ', kind: 'keyword' },
          { text: 'cmd.', kind: 'plain' },
          { text: 'Run', kind: 'func' },
          { text: '()', kind: 'plain' },
        ],
        [{ text: '}', kind: 'plain' }],
      ],
    },
    repoUrl: 'https://github.com/4rtemis-4rrow/solis',
  },
];

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: 'independent-2025',
    hash: 'a7c3f19',
    period: '2025 - 2026',
    duration: '1 yr',
    role: 'Independent Engineer & Founder-in-Residence (Self-Directed)',
    organization: 'Independent Ventures & R&D',
    kind: 'Independent',
    scope: 'Solo product & systems engineering',
    summary:
      'Dedicated a year to building and shipping independent projects from scratch, stepping out of day-to-day management to push original product ideas forward, own every layer from architecture to release, and sharpen my edge on demanding systems problems.',
    achievements: [
      'Conceived, architected, and built original software projects across the stack, including Axiom (Pingora-based Rust reverse proxy/ingress/load balancer), Quasar (C/Cython-backed Python backend framework), Citadel (agentless SSH server manager in Go), Rune (language transpiling to C), Nova (zero-dependency JS framework), and Solis (Go container runtime).',
      'Owned end-to-end technical decisions, scoping, prototyping, and iteration without guardrails, balancing ambitious low-level exploration with shipping working software.',
      'Deepened hands-on fluency in Rust networking, C/Cython native extensions, compiler pipelines, Linux isolation primitives, and lean frontend architecture.',
      'Tested product ideas in the real world and came out sharper, faster, and even more grounded on what actually matters when taking software from zero to one.',
    ],
    stack: ['Rust', 'Go', 'Python', 'C', 'Cython', 'TypeScript', 'JavaScript', 'Linux'],
  },
  {
    id: 'otech-space',
    hash: '2e94b08',
    period: '2019 - 2025',
    duration: '6 yrs',
    role: 'Intern Software Engineer -> Department Head',
    organization: 'OTECH.SPACE',
    kind: 'Career Arc',
    scope: 'Engineering · Fullstack, Big Data & Leadership',
    progression: ['Intern Software Engineer (2019)', 'Department Head (2025)'],
    summary:
      'Spent six formative years growing alongside OTECH.SPACE, joining as an intern software engineer in 2019 and steadily earning ownership across architecture, delivery, and people leadership until leading the department.',
    achievements: [
      'Progressed all the way from intern software engineer to department head, owning technical direction, engineering standards, and team execution.',
      'Built and maintained fullstack applications and backend services spanning Go, Python, and TypeScript/React, covering everything from APIs to user-facing products.',
      'Specialized in big data engineering (not AI/ML), designing and running workflows for handling, processing, and making sense of large-scale datasets reliably.',
      'Bridged hands-on engineering with leadership: mentoring developers, reviewing architecture, resolving the gnarliest production puzzles, and keeping projects moving smoothly.',
    ],
    stack: ['Go', 'Python', 'TypeScript', 'React', 'HTML/CSS/JS', 'Big Data', 'NumPy', 'C'],
  },
];

export const SKILLS: SkillItem[] = [
  // Languages
  {
    id: 'go',
    name: 'Go',
    category: 'Languages',
    roleLabel: 'Backend & systems',
    notes: 'Go-to language for backend services, clean concurrency, and the occasional Linux container runtime built out of boredom.',
    relatedSkillGroups: [
      { label: 'Backend frameworks', skillIds: ['echo', 'gin', 'net-http'] },
      { label: 'ORMs', skillIds: ['ent', 'gorm'] },
    ],
    projectIds: ['citadel', 'solis'],
  },
  {
    id: 'rust',
    name: 'Rust',
    category: 'Languages',
    roleLabel: 'Systems & networking',
    notes: 'Used when memory safety, predictable performance, and fighting the borrow checker until it politely agrees are all part of the fun.',
    ecosystem: ['Cloudflare Pingora', 'Tokio'],
    projectIds: ['axiom'],
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Languages',
    roleLabel: 'Backend, data & tooling',
    notes: 'Used for web backends, data processing, and building the Rune transpiler. When Python isn’t fast enough, I drop straight into C and Cython.',
    ecosystem: ['Cython'],
    relatedSkillGroups: [
      { label: 'Backend frameworks', skillIds: ['flask', 'fastapi', 'sanic'] },
      { label: 'ORMs', skillIds: ['sqlalchemy'] },
      { label: 'Data science', skillIds: ['numpy'] },
    ],
    projectIds: ['quasar', 'rune'],
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Languages',
    roleLabel: 'Frontend & fullstack',
    notes: 'Primary choice on the frontend (mainly with React) so JavaScript puzzles at least have types.',
    relatedSkillGroups: [{ label: 'UI library', skillIds: ['react'] }],
    projectIds: [],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Languages',
    roleLabel: 'Web & runtime',
    notes: 'Some puzzles require JavaScript. Send help. Still ended up writing Nova, a zero-dependency frontend framework, in it.',
    ecosystem: ['DOM APIs', 'ESNext'],
    projectIds: ['nova'],
  },
  {
    id: 'html-css',
    name: 'HTML / CSS',
    category: 'Languages',
    roleLabel: 'Web fundamentals',
    notes: 'The usual foundational markup and styling powering every web interface underneath the frameworks.',
    projectIds: ['nova'],
  },
  {
    id: 'dart',
    name: 'Dart',
    category: 'Languages',
    roleLabel: 'Mobile',
    depth: 'Some experience',
    notes: 'Used alongside Flutter for cross-platform UI and mobile work.',
    relatedSkillGroups: [{ label: 'Toolkit', skillIds: ['flutter'] }],
    projectIds: [],
  },
  {
    id: 'c',
    name: 'C',
    category: 'Languages',
    roleLabel: 'Low-level & native',
    notes: 'Powers the compiled hot paths behind Quasar (with Cython) and serves as the compilation target for the Rune language.',
    ecosystem: ['Cython', 'CPython C API', 'gcc / clang'],
    projectIds: ['quasar', 'rune'],
  },
  {
    id: 'assembly',
    name: 'Assembly',
    category: 'Languages',
    roleLabel: 'Low-level internals',
    notes: 'Comfort working down at the metal when reading disassembly, reasoning about instructions, or understanding how compilers and CPUs actually earn their keep.',
    projectIds: [],
  },

  // Frameworks
  {
    id: 'echo',
    name: 'Echo',
    category: 'Frameworks',
    roleLabel: 'Go backend framework',
    notes: 'Lightweight, extensible Go HTTP framework used for building REST APIs and production backend services.',
    parentSkillId: 'go',
    projectIds: [],
  },
  {
    id: 'gin',
    name: 'Gin',
    category: 'Frameworks',
    roleLabel: 'Go backend framework',
    notes: 'Fast Go HTTP web framework used across backend services and structured API routing.',
    parentSkillId: 'go',
    projectIds: [],
  },
  {
    id: 'net-http',
    name: 'net/http',
    category: 'Frameworks',
    roleLabel: 'Go stdlib backend',
    notes: 'Go’s standard-library HTTP package: clean, predictable, and often all a service actually needs.',
    parentSkillId: 'go',
    projectIds: [],
  },
  {
    id: 'flask',
    name: 'Flask',
    category: 'Frameworks',
    roleLabel: 'Python backend framework',
    notes: 'Minimal, flexible Python web framework for straightforward services and quick APIs.',
    parentSkillId: 'python',
    projectIds: [],
  },
  {
    id: 'fastapi',
    name: 'FastAPI',
    category: 'Frameworks',
    roleLabel: 'Python backend framework',
    notes: 'Type-annotated async Python backend framework for clean, validated HTTP APIs.',
    parentSkillId: 'python',
    projectIds: [],
  },
  {
    id: 'sanic',
    name: 'Sanic',
    category: 'Frameworks',
    roleLabel: 'Python backend framework',
    notes: 'Async Python backend framework built for speed and high-concurrency request handling.',
    parentSkillId: 'python',
    projectIds: [],
  },
  {
    id: 'react',
    name: 'React',
    category: 'Frameworks',
    roleLabel: 'TypeScript UI library',
    notes: 'Primary frontend library paired with TypeScript for building interactive web applications.',
    parentSkillId: 'typescript',
    projectIds: [],
  },
  {
    id: 'flutter',
    name: 'Flutter',
    category: 'Frameworks',
    roleLabel: 'Dart UI toolkit',
    depth: 'Some experience',
    notes: 'Hands-on experience building cross-platform interfaces with Dart and Flutter.',
    parentSkillId: 'dart',
    projectIds: [],
  },

  // ORMs
  {
    id: 'ent',
    name: 'Ent',
    category: 'ORMs',
    roleLabel: 'Go ORM / entity framework',
    notes: 'Schema-as-code, strongly typed entity framework and ORM for Go applications.',
    parentSkillId: 'go',
    projectIds: [],
  },
  {
    id: 'gorm',
    name: 'GORM',
    category: 'ORMs',
    roleLabel: 'Go ORM',
    notes: 'Full-featured ORM for Go used for modeling relations, queries, and migrations.',
    parentSkillId: 'go',
    projectIds: [],
  },
  {
    id: 'sqlalchemy',
    name: 'SQLAlchemy',
    category: 'ORMs',
    roleLabel: 'Python ORM & SQL toolkit',
    notes: 'Python SQL toolkit and ORM for relational modeling, query composition, and database-backed services.',
    parentSkillId: 'python',
    projectIds: [],
  },

  // Data
  {
    id: 'big-data',
    name: 'Big Data Engineering',
    category: 'Data',
    roleLabel: 'Specialization (not AI/ML)',
    depth: 'Specialty',
    notes: 'Core specialization alongside fullstack development: designing and working with large-scale data pipelines, processing, and throughput. Strictly data engineering, not AI/ML.',
    ecosystem: ['Python', 'NumPy', 'Go', 'Data pipelines'],
    projectIds: [],
  },
  {
    id: 'numpy',
    name: 'NumPy',
    category: 'Data',
    roleLabel: 'Python data science',
    notes: 'Fast vectorized array computation and numerical processing in Python for data workloads.',
    parentSkillId: 'python',
    projectIds: [],
  },
];

export function buildPlainTextResume(): string {
  const lines: string[] = [
    `${PROFILE.name.toUpperCase()} - ${PROFILE.role} | ${PROFILE.specialty}`,
    `Email: ${PROFILE.email} | GitHub: ${PROFILE.githubUrl}`,
    '',
    'ABOUT',
    '------------------------------------------------------------------------',
    PROFILE.headline,
    PROFILE.bio,
    '',
    'EXPERIENCE',
    '------------------------------------------------------------------------',
  ];

  for (const item of EXPERIENCE) {
    lines.push(`${item.role} - ${item.organization} (${item.period})`);
    lines.push(item.scope);
    lines.push(item.summary);
    for (const ach of item.achievements) {
      lines.push(`  - ${ach}`);
    }
    lines.push(`  Stack: ${item.stack.join(', ')}`);
    lines.push('');
  }

  lines.push('SELECTED PROJECTS (THE INTERESTING ONES)');
  lines.push('------------------------------------------------------------------------');
  for (const project of PROJECTS) {
    lines.push(`${project.name} [${project.primaryLang}] - ${project.tagline}`);
    lines.push(`  Stack: ${project.stack.join(', ')}`);
    lines.push(`  Repo: ${project.repoUrl}`);
    lines.push('');
  }

  lines.push('LANGUAGES & FRAMEWORKS');
  lines.push('------------------------------------------------------------------------');
  lines.push('Go: Echo, Gin, net/http (backend frameworks); Ent, GORM (ORMs)');
  lines.push('Rust | C | Assembly');
  lines.push('Python: Flask, FastAPI, Sanic (backend frameworks); SQLAlchemy (ORM); NumPy (data science)');
  lines.push('TypeScript (mainly React) | HTML / CSS / JavaScript');
  lines.push('Dart (some experience with Flutter)');
  lines.push('Specialization: Big Data (not AI/ML)');

  return lines.join('\n');
}
