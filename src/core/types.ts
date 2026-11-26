export type RouteId = 'home' | 'workshop' | 'voice' | 'author';

export type ThemePreference = 'light dark' | 'light' | 'dark';

export type ResolvedScheme = 'light' | 'dark';

export interface ReadmeSection {
  readonly id: string;
  readonly heading: string;
  readonly body: string;
  readonly code?: string;
}

export interface ProjectEntry {
  readonly id: string;
  readonly title: string;
  readonly tagline: string;
  readonly year: string;
  readonly releaseTag: string;
  readonly repoPath: string;
  readonly stack: readonly string[];
  readonly isBest: boolean;
  readonly readmeSections: readonly ReadmeSection[];
}

export interface UtilityEntry {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly language: string;
  readonly year: string;
}

export type ChronicleCategory = 'Todas' | 'Crónicas' | 'Benfica' | 'Software';

export interface ChronicleSection {
  readonly id: string;
  readonly heading?: string;
  readonly paragraphs: readonly string[];
  readonly code?: string;
}

export interface ChronicleEntry {
  readonly id: string;
  readonly title: string;
  readonly hook: string;
  readonly date: string;
  readonly category: Exclude<ChronicleCategory, 'Todas'>;
  readonly readTimeMin: number;
  readonly substackSynced: boolean;
  readonly sections: readonly ChronicleSection[];
}

export interface ProfileTimelineItem {
  readonly period: string;
  readonly title: string;
  readonly organization: string;
  readonly summary: string;
}

export interface CommandItem {
  readonly id: string;
  readonly label: string;
  readonly group: 'Páginas' | 'A Oficina' | 'A Voz' | 'Sistema';
  readonly hint: string;
}
