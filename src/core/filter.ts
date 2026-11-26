import { assertCondition } from './assert';
import type { ChronicleCategory, ChronicleEntry, CommandItem } from './types';

const MAX_ITEMS_LIMIT = 200;

/**
 * Filters chronicle entries by category with a statically bounded loop.
 */
export function filterChroniclesByCategory(
  entries: readonly ChronicleEntry[],
  category: ChronicleCategory,
): ChronicleEntry[] {
  assertCondition(Array.isArray(entries), 'entries must be an array');
  assertCondition(entries.length <= MAX_ITEMS_LIMIT, 'entries exceeded bound');

  if (category === 'Todas') {
    return [...entries];
  }

  const filtered: ChronicleEntry[] = [];
  for (let i = 0; i < entries.length && i < MAX_ITEMS_LIMIT; i += 1) {
    const entry = entries[i];
    if (entry.category === category) {
      filtered.push(entry);
    }
  }
  return filtered;
}

/**
 * Filters spotlight commands by case-insensitive substring match over label, group, and hint.
 */
export function filterCommands(
  items: readonly CommandItem[],
  query: string,
): CommandItem[] {
  assertCondition(Array.isArray(items), 'items must be an array');
  assertCondition(items.length <= MAX_ITEMS_LIMIT, 'items exceeded bound');

  const normalized = query.trim().toLowerCase();
  if (normalized.length === 0) {
    return [...items];
  }

  const matches: CommandItem[] = [];
  for (let i = 0; i < items.length && i < MAX_ITEMS_LIMIT; i += 1) {
    const item = items[i];
    const haystack = `${item.label} ${item.group} ${item.hint}`.toLowerCase();
    if (haystack.includes(normalized)) {
      matches.push(item);
    }
  }
  return matches;
}
