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
    id: 'highest-tower-builder',
    title: 'Highest Tower Builder',
    tagline: 'Solver 3D em Rust em O(M log M) com Fenwick Tree sob regras estritas NASA/JPL.',
    year: '2026',
    releaseTag: 'v1.0.0',
    repoPath: 'JoseAfonsoCunhaConceicao/Highest-Tower-Builder-ASA-Project',
    stack: ['Rust', 'Fenwick Tree', 'ASA'],
    isBest: true,
    readmeSections: [
      {
        id: 'overview',
        heading: 'Visão Geral',
        body: 'Solver de empilhamento tridimensional de caixas desenvolvido em Rust para Análise e Síntese de Algoritmos, atingindo complexidade temporal O(M log M) através de uma linha de varrimento com Fenwick Tree.',
      },
      {
        id: 'architecture',
        heading: 'Arquitetura & Segurança',
        body: 'Implementado sem alocações dinâmicas em hot paths, com limites estáticos de iteração e asserções defensivas inspiradas no padrão NASA/JPL.',
        code: `cargo build --release
./target/release/highest_tower < input.txt`,
      },
    ],
  },
  {
    id: 'mini-transformer',
    title: 'Mini-Transformer RISC-V',
    tagline: 'Co-design hardware-software com Self-Attention em Assembly RISC-V e datapath de 16 bits.',
    year: '2026',
    releaseTag: 'v1.0.0',
    repoPath: 'JoseAfonsoCunhaConceicao/Mini-Transformer-IAC-Project',
    stack: ['RISC-V Assembly', 'Logisim', 'ISA 16-bit'],
    isBest: false,
    readmeSections: [
      {
        id: 'overview',
        heading: 'Co-Design Hardware / Software',
        body: 'Preditor de próximo token com pipeline de Self-Attention de camada única implementado em Assembly RISC-V puro, sobre um processador de 16 bits desenhado de raiz no Logisim.',
      },
      {
        id: 'isa',
        heading: 'ISA Dedicada',
        body: 'Conjunto de instruções otimizado para produtos internos vetoriais paralelos e acumulação determinística.',
      },
    ],
  },
  {
    id: 'invoice-system',
    title: 'Invoice System',
    tagline: 'Sistema de faturação de alto desempenho em C com árvores AVL e gestão rigorosa de memória.',
    year: '2026',
    releaseTag: 'v1.0.0',
    repoPath: 'JoseAfonsoCunhaConceicao/Invoice-System-IAED-Project',
    stack: ['C', 'AVL Trees', 'POSIX'],
    isBest: false,
    readmeSections: [
      {
        id: 'overview',
        heading: 'Estruturas Híbridas',
        body: 'Sistema de faturação desenvolvido em C para Introdução aos Algoritmos e Estruturas de Dados, combinando árvores AVL e listas duplamente ligadas para consultas determinísticas.',
      },
      {
        id: 'memory',
        heading: 'Gestão de Memória',
        body: 'Documentação Doxygen completa e verificação estrita de fugas de memória sob Valgrind.',
        code: `gcc -Wall -Wextra -Werror -O2 *.c -o invoice_sys`,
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
