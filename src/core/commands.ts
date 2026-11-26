import { assertCondition } from './assert';
import type { ChronicleEntry, CommandItem, ProjectEntry } from './types';

const MAX_DYNAMIC_ENTRIES = 50;

/**
 * Builds the flat list of Spotlight commands from pages, workshop projects, and chronicles.
 */
export function buildCommandItems(
  projects: readonly ProjectEntry[],
  chronicles: readonly ChronicleEntry[],
): CommandItem[] {
  assertCondition(projects.length <= MAX_DYNAMIC_ENTRIES, 'Too many projects');
  assertCondition(chronicles.length <= MAX_DYNAMIC_ENTRIES, 'Too many chronicles');

  const items: CommandItem[] = [
    { id: 'nav:home', label: 'O Início', group: 'Páginas', hint: 'Entrada' },
    { id: 'nav:workshop', label: 'A Oficina', group: 'Páginas', hint: 'Projetos' },
    { id: 'nav:voice', label: 'A Voz', group: 'Páginas', hint: 'Crónicas' },
    { id: 'nav:author', label: 'O Autor', group: 'Páginas', hint: 'Perfil' },
  ];

  for (let i = 0; i < projects.length && i < MAX_DYNAMIC_ENTRIES; i += 1) {
    const project = projects[i];
    items.push({
      id: `project:${project.id}`,
      label: project.title,
      group: 'A Oficina',
      hint: project.releaseTag,
    });
  }

  for (let i = 0; i < chronicles.length && i < MAX_DYNAMIC_ENTRIES; i += 1) {
    const entry = chronicles[i];
    items.push({
      id: `voice:${entry.id}`,
      label: entry.title,
      group: 'A Voz',
      hint: entry.category,
    });
  }

  items.push(
    { id: 'sys:theme', label: 'Alternar tema claro / escuro', group: 'Sistema', hint: 'Tema' },
    { id: 'sys:email', label: 'Copiar endereço de email', group: 'Sistema', hint: 'Clipboard' },
  );

  return items;
}
