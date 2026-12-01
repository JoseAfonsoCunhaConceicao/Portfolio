import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const GITHUB_USER = 'JoseAfonsoCunhaConceicao';
const API_URL = `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`;

const MONOGRAPH_MAP = {
  'Highest-Tower-Builder-ASA-Project': {
    id: 'highest-tower-builder',
    title: 'Highest Tower Builder',
    category: 'Algoritmos & Otimização',
  },
  'Mini-Transformer-IAC-Project': {
    id: 'mini-transformer',
    title: 'Mini-Transformer RISC-V',
    category: 'Arquitetura & Hardware',
  },
  'Invoice-System-IAED-Project': {
    id: 'invoice-system',
    title: 'Invoice System',
    category: 'Sistemas & Estruturas',
  },
};

function formatTitle(name) {
  return name
    .replace(/-(ASA|IAC|IAED|LP|FP)-Project$/i, '')
    .replace(/-/g, ' ');
}

function inferCategory(repo) {
  const lang = repo.language ?? '';
  if (lang === 'Rust') return 'Sistemas & CLI';
  if (lang === 'C') return 'Sistemas & Memória';
  if (lang === 'Assembly') return 'Arquitetura & Hardware';
  if (lang === 'Prolog') return 'Programação em Lógica';
  if (lang === 'Python') return 'Algoritmos & IA';
  if (lang === 'TypeScript' || lang === 'JavaScript') return 'Interface & Web';
  return 'Engenharia de Software';
}

async function main() {
  const res = await fetch(API_URL, {
    headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'portfolio-sync' },
  });
  if (!res.ok) {
    throw new Error(`GitHub API error: ${res.status} ${res.statusText}`);
  }

  const repos = await res.json();
  const items = repos
    .filter((r) => !r.fork && !r.archived && !r.private && r.name !== GITHUB_USER)
    .map((r) => {
      const monograph = MONOGRAPH_MAP[r.name];
      const year = (r.created_at ?? '').slice(0, 4) || '2026';
      const stack = r.language ?? 'Software';
      if (monograph) {
        return {
          id: monograph.id,
          year,
          title: monograph.title,
          category: monograph.category,
          stack,
          type: 'monograph',
        };
      }
      return {
        id: r.name.toLowerCase(),
        year,
        title: formatTitle(r.name),
        category: inferCategory(r),
        stack,
        type: 'external',
        url: r.html_url,
      };
    });

  const outPath = resolve(process.cwd(), 'src/core/githubArchive.json');
  writeFileSync(outPath, `${JSON.stringify(items, null, 2)}\n`, 'utf8');
  console.log(`Synced ${items.length} repositories to ${outPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
