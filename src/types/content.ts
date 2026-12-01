/**
 * A weboldal tartalmi típusai.
 *
 * Minden szöveges, nyelvfüggő mező `Localized` típusú: a magyar és az angol
 * változat egymás mellett, ugyanabban a tartalomfájlban él. Így egy fordítás
 * hiánya már a TypeScript-ellenőrzésnél kiderül.
 */

export const locales = ["hu", "en"] as const;
export type Locale = (typeof locales)[number];

export type Localized<T = string> = Record<Locale, T>;

export type DeveloperId = "csaba" | "milan";

export const projectCategories = [
  "full-stack",
  "backend",
  "frontend",
  "cli",
  "business",
  "e-commerce",
  "automation",
  "data-processing",
  "infrastructure",
] as const;
export type ProjectCategory = (typeof projectCategories)[number];

export const projectStatuses = ["completed", "maintained", "in-development", "archived"] as const;
export type ProjectStatus = (typeof projectStatuses)[number];

export type TechnologyGroup = "language" | "framework" | "database" | "testing" | "tooling" | "infrastructure";

export interface Technology {
  label: string;
  group: TechnologyGroup;
}

export interface ProjectImage {
  /** Útvonal a `public` mappához képest, pl. `/projects/stockflow/dashboard.png`. */
  src: string;
  width: number;
  height: number;
  alt: Localized;
  caption?: Localized;
}

export interface ProjectContributor {
  developerId: DeveloperId;
  role: Localized;
  /** Konkrét, ellenőrizhető hozzájárulások. Ha üres, a szakasz nem jelenik meg. */
  contributions?: Localized<string[]>;
}

export interface ProjectFeature {
  title: Localized;
  description: Localized;
}

export interface TechnicalChallenge {
  title: Localized;
  problem: Localized;
  solution: Localized;
}

/** Egyszerű, balról jobbra (mobilon felülről lefelé) olvasható architektúradiagram. */
export interface ArchitectureDiagram {
  nodes: {
    id: string;
    label: string;
    detail?: Localized;
    /** Kiemelt csomópont: itt él a projekt lényegi logikája. */
    emphasis?: boolean;
  }[];
  /** Az egymást követő csomópontok közötti élek feliratai (nodes.length - 1 darab). */
  edgeLabels?: (string | null)[];
}

export interface ProjectArchitecture {
  summary: Localized;
  diagram?: ArchitectureDiagram;
  points?: Localized<string[]>;
}

export interface ProjectDatabase {
  summary: Localized;
  tables?: { name: string; purpose: Localized }[];
  constraints?: Localized<string[]>;
}

export interface ProjectTesting {
  summary: Localized;
  items: Localized<string[]>;
}

export interface ProjectMetrics {
  /** A mérés körülményei: gép, verziók, módszer. Mérési eredmény csak forrással együtt szerepelhet. */
  context: Localized;
  highlights: { label: Localized; value: string }[];
  table?: {
    columns: Localized<string[]>;
    rows: string[][];
  };
  source?: string;
}

/** Valódi, a programból rögzített terminálkimenet (CLI-projekteknél). */
export interface TerminalSample {
  command: string;
  output: string;
  caption: Localized;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  shortDescription: Localized;
  description: Localized;
  /** Az első elem az elsődleges kategória. */
  category: ProjectCategory[];
  technologies: string[];
  status: ProjectStatus;
  featured: boolean;
  /** Kisebb szám előrébb kerül a listákban. */
  order: number;
  contributors: ProjectContributor[];
  githubUrl?: string;
  demoUrl?: string;
  coverImage?: ProjectImage;
  screenshots: ProjectImage[];
  terminalSample?: TerminalSample;
  problem?: Localized;
  solution?: Localized;
  architecture?: ProjectArchitecture;
  database?: ProjectDatabase;
  features: ProjectFeature[];
  technicalChallenges: TechnicalChallenge[];
  testing?: ProjectTesting;
  metrics?: ProjectMetrics;
  createdAt: string;
  updatedAt: string;
}

export interface EducationEntry {
  institution: string;
  program: Localized;
  period: string;
}

export interface ExperienceEntry {
  organization: string;
  role: Localized;
  period: string;
  summary?: Localized;
}

export interface Developer {
  id: DeveloperId;
  slug: string;
  /** Teljes név nyelvenként (a magyar névsorrend miatt). */
  name: Localized;
  /** Keresztnév, rövid hivatkozásokhoz. */
  firstName: string;
  /** Szakmai titulus. `null`, amíg nincs jóváhagyott szöveg – ekkor nem jelenik meg. */
  headline: Localized | null;
  /** Rövid bemutatkozás (kártyákon). */
  summary: Localized | null;
  /** Hosszabb bemutatkozás bekezdésekben (profiloldalon). */
  bio: Localized<string[]> | null;
  /** Útvonal a `public/developers` mappában. Hiányában monogram jelenik meg. */
  avatar?: string;
  interests: Localized<string[]>;
  languages: string[];
  frameworks: string[];
  tools: string[];
  education: EducationEntry[];
  experience: ExperienceEntry[];
  githubUrl?: string;
  linkedinUrl?: string;
  email?: string;
  /** Önéletrajz nyelvenként, a `public/resumes` mappából. */
  resume?: Partial<Localized>;
  order: number;
}
