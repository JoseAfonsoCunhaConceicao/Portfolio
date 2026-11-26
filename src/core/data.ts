import type {
  ChronicleEntry,
  ProfileTimelineItem,
  ProjectEntry,
  UtilityEntry,
} from './types';

export const AUTHOR_PROFILE = {
  name: 'José Conceição',
  headline: 'Estudante de Engenharia Informática',
  location: 'Lisboa, Portugal',
  summary:
    'Construo software com foco em arquitetura limpa, sistemas rápidos e interfaces sem ruído. Fora do código, acompanho o Benfica e escrevo crónicas.',
  email: 'jaconceicao07@gmail.com',
  githubUrl: 'https://github.com/JoseAfonsoCunhaConceicao',
  substackUrl: 'https://joseafonsocunhaconceicao.substack.com/',
  instagramUrl: 'https://www.instagram.com/joseafonsocunhaconceicao/',
  linkedinUrl: 'https://www.linkedin.com/in/jose-afonso-cunha-conceicao/',
} as const;

export const PROJECTS: readonly ProjectEntry[] = [
  {
    id: 'kestrel',
    title: 'Kestrel',
    tagline: 'Analisador estático de fronteiras e dependências circulares para TypeScript.',
    year: '2026',
    releaseTag: 'v1.2.0',
    repoPath: 'joseconceicao/kestrel',
    stack: ['TypeScript', 'Rust', 'Compiler API'],
    isBest: true,
    readmeSections: [
      {
        id: 'overview',
        heading: 'Visão Geral',
        body: 'O Kestrel verifica em tempo de build se módulos de domínio importam camadas de interface ou criam ciclos silenciosos. Foi pensado para repositórios TypeScript que exigem fronteiras estritas sem configuração pesada.',
      },
      {
        id: 'architecture',
        heading: 'Arquitetura & Desempenho',
        body: 'O analisador lê os imports diretamente da AST sem executar type-checking completo, mantendo o tempo médio em 1.4ms por ficheiro.',
      },
      {
        id: 'usage',
        heading: 'Utilização',
        body: 'Executa na raiz de qualquer projeto com um ficheiro de regras simples:',
        code: `npx kestrel check ./src --strict
# ✓ 42 modules verified · 0 boundary violations · 0 cycles`,
      },
    ],
  },
  {
    id: 'forma-studio',
    title: 'Forma Studio',
    tagline: 'Sintetizador subtrativo minimalista construído diretamente sobre WebAudio.',
    year: '2025',
    releaseTag: 'v1.0.4',
    repoPath: 'joseconceicao/forma-studio',
    stack: ['React', 'TypeScript', 'WebAudio'],
    isBest: false,
    readmeSections: [
      {
        id: 'overview',
        heading: 'Motivação',
        body: 'Construído para estudar filtros biquad, envelopes ADSR e latência de áudio no browser sem recorrer a frameworks de síntese externos.',
      },
      {
        id: 'bridge',
        heading: 'Separação DSP / Interface',
        body: 'Todo o grafo de nós WebAudio corre fora do ciclo de renderização do React através de uma ponte imperativa determinística.',
        code: `const engine = createAudioEngine({ sampleRate: 48000 });
engine.setFilterCutoff(1850);`,
      },
    ],
  },
  {
    id: 'caderno-sync',
    title: 'Caderno Sync',
    tagline: 'Motor local-first em Markdown com sincronização por relógios de Lamport.',
    year: '2025',
    releaseTag: 'v0.9.2',
    repoPath: 'joseconceicao/caderno-sync',
    stack: ['TypeScript', 'CRDT', 'SQLite WASM'],
    isBest: false,
    readmeSections: [
      {
        id: 'overview',
        heading: 'Objetivo',
        body: 'Guardar apontamentos académicos localmente em IndexedDB e reconciliar edições concorrentes entre portátil e tablet sem servidor central.',
      },
      {
        id: 'crdt',
        heading: 'Modelo de Convergência',
        body: 'Cada operação carrega um identificador único e um relógio lógico monotónico para garantir fusão comutativa e idempotente.',
        code: `export function tickClock(local: number, remote: number): number {
  return Math.max(local, remote) + 1;
}`,
      },
    ],
  },
];

export const FINISHED_UTILITIES: readonly UtilityEntry[] = [
  {
    id: 'util-1',
    title: 'dot-check',
    description: 'Validador CLI para verificar symlinks e dotfiles no macOS.',
    language: 'Rust',
    year: '2026',
  },
  {
    id: 'util-2',
    title: 'min-http',
    description: 'Servidor HTTP/1.1 construído de raiz sobre sockets POSIX.',
    language: 'C',
    year: '2025',
  },
  {
    id: 'util-3',
    title: 'grid-12',
    description: 'Bookmarklet para inspecionar alinhamentos tipográficos em CSS.',
    language: 'TypeScript',
    year: '2025',
  },
  {
    id: 'util-4',
    title: 'menubar-timer',
    description: 'Temporizador discreto nativo para a barra do macOS.',
    language: 'Swift',
    year: '2024',
  },
];

export const CHRONICLES: readonly ChronicleEntry[] = [
  {
    id: 'luz-em-novembro',
    title: 'O silêncio antes do pontapé de saída',
    hook: 'Sobre o momento exato em que sessenta mil pessoas respiram ao mesmo tempo e o tempo parece abrandar.',
    date: '2026.11',
    category: 'Benfica',
    readTimeMin: 4,
    substackSynced: true,
    sections: [
      {
        id: 'bancada',
        paragraphs: [
          'Há um instante curioso nas noites de Luz em que o ruído das conversas sobe até parecer sólido — e logo a seguir cai para um silêncio quase cerimonial quando o árbitro olha para o relógio.',
          'Gosto do futebol por causa dessa matemática emocional: noventa minutos onde nada está garantido e onde um passe simples a meio-campo explica o caráter de uma equipa inteira.',
        ],
      },
      {
        id: 'memoria',
        heading: 'Escrever para guardar o que passa depressa',
        paragraphs: [
          'Comecei a escrever crónicas no Instagram exatamente por isso: o resultado fica nas tabelas, mas o cheiro a chuva na bancada ou a tensão de um empate aos oitenta minutos desaparecem se ninguém os fixar em palavras.',
        ],
      },
    ],
  },
  {
    id: 'objetos-honestos',
    title: 'Sobre coisas que não pedem atenção',
    hook: 'O que um bom relógio mecânico e um programa bem estruturado têm em comum quando ninguém está a olhar.',
    date: '2026.10',
    category: 'Crónicas',
    readTimeMin: 5,
    substackSynced: true,
    sections: [
      {
        id: 'forma',
        paragraphs: [
          'Vivemos rodeados de ecrãs a disputar cada segundo de foco. Talvez por isso me atraiam tanto os objetos calmos: ferramentas que cumprem a sua função com precisão e se retiram.',
          'No fundo, construir software ou escrever uma crónica pede a mesma disciplina — cortar tudo o que está ali só para impressionar quem passa depressa.',
        ],
      },
    ],
  },
  {
    id: 'arquitetura-legivel',
    title: 'Porque prefiro funções pequenas a abstrações inteligentes',
    hook: 'Notas práticas sobre legibilidade, limites claros e o custo oculto de código demasiado esperto.',
    date: '2026.09',
    category: 'Software',
    readTimeMin: 5,
    substackSynced: true,
    sections: [
      {
        id: 'clareza',
        heading: 'Código lê-se mais vezes do que se escreve',
        paragraphs: [
          'Quando estamos a estudar, é tentador transformar cada problema num exercício de padrões complexos. Com o tempo percebe-se que a verdadeira elegância está em funções curtas, sem estado escondido.',
        ],
        code: `export function filterChronicles(
  entries: readonly ChronicleEntry[],
  category: ChronicleCategory,
): ChronicleEntry[] {
  if (category === 'Todas') return [...entries];
  return entries.filter((entry) => entry.category === category);
}`,
      },
    ],
  },
  {
    id: 'comboio-das-sete',
    title: 'Crónica de um comboio atrasado em Entrecampos',
    hook: 'Dez minutos de espera, dois cadernos abertos e a estranha produtividade das pausas forçadas.',
    date: '2026.08',
    category: 'Crónicas',
    readTimeMin: 3,
    substackSynced: false,
    sections: [
      {
        id: 'estacao',
        paragraphs: [
          'Quase todas as melhores ideias de texto aparecem quando não estamos a tentar ter ideias — normalmente num cais frio à espera de um comboio que não vem à hora.',
        ],
      },
    ],
  },
];

export const EDUCATION_HISTORY: readonly ProfileTimelineItem[] = [
  {
    period: '2023 — Presente',
    title: 'Licenciatura em Engenharia Informática',
    organization: 'Faculdade / Lisboa',
    summary:
      'Foco em algoritmos, sistemas operativos, engenharia de software, compiladores e arquitetura de aplicações web.',
  },
];

export const EXPERIENCE_HISTORY: readonly ProfileTimelineItem[] = [
  {
    period: '2025 — 2026',
    title: 'Projetos Open Source & Ferramentas CLI',
    organization: 'GitHub',
    summary:
      'Desenvolvimento de utilitários em TypeScript e Rust com foco em análise estática, testes unitários e zero dependências supérfluas.',
  },
  {
    period: '2024 — Presente',
    title: 'Autor & Cronista',
    organization: 'Substack & Instagram',
    summary:
      'Publicação regular de crónicas sobre quotidiano, cultura desportiva (Benfica) e tecnologia.',
  },
];

export const TECHNICAL_SKILLS: readonly {
  readonly group: string;
  readonly items: readonly string[];
}[] = [
  { group: 'Linguagens', items: ['TypeScript', 'JavaScript', 'Rust', 'C', 'Python', 'SQL'] },
  { group: 'Web & UI', items: ['React', 'HTML5', 'CSS Modules', 'WebAudio', 'Acessibilidade'] },
  { group: 'Ferramentas', items: ['Git', 'GitHub Actions', 'Vite', 'Linux / macOS', 'SQLite'] },
];

export const LANGUAGES_SPOKEN = [
  'Português (Nativo)',
  'Inglês (Fluente)',
] as const;
