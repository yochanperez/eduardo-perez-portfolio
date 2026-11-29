export interface ArchitectureNode {
  id: string;
  label: string;
  tech: string;
  role: string;
  description: string;
  flow: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  url: string;
  domain: string;
  screenshot: string;
  category: string;
  shortDesc: string;
  highlights: string[];
  nodes: ArchitectureNode[];
  tags: string[];
}

export interface QaTestCase {
  id: string;
  runner: string;
  name: string;
  detail: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  projectContext: string;
  period: string;
  location: string;
  bullets: string[];
  tags: string[];
}

export type SkillCategoryId = 'backend' | 'frontend' | 'databases' | 'devops';
export type SkillTabId = 'all' | SkillCategoryId;

export interface SkillCategory {
  id: SkillCategoryId;
  title: string;
  description: string;
  items: string[];
}

export interface CredentialItem {
  type: string;
  title: string;
  detail: string;
  credentialLabel: string;
  credentialValue: string;
  date: string;
}

export interface AcademicItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
}

export interface LanguageItem {
  language: string;
  level: string;
  detail: string;
}

export interface PortfolioLocale {
  nav: {
    about: string;
    projects: string;
    experience: string;
    skills: string;
    credentials: string;
    education: string;
    contact: string;
  };
  hero: {
    badge: string;
    name: string;
    role: string;
    location: string;
    summary: string;
    ctaProjects: string;
    ctaCv: string;
    ctaTerminal: string;
    ctaCopy: string;
    ctaCopied: string;
  };
  projects: {
    title: string;
    subtitle: string;
    viewLive: string;
    clickNodeHint: string;
    items: ProjectItem[];
  };
  experience: {
    title: string;
    subtitle: string;
    simulatorTitle: string;
    simulatorSubtitle: string;
    runSuite: string;
    runningSuite: string;
    resetSuite: string;
    suiteReady: string;
    suitePassed: string;
    testCases: QaTestCase[];
    items: ExperienceItem[];
  };
  skills: {
    title: string;
    subtitle: string;
    clearSelection: string;
    selectedTechPrefix: string;
    generalStackLabel: string;
    tabs: { id: SkillTabId; label: string }[];
    categories: SkillCategory[];
  };
  credentials: {
    title: string;
    subtitle: string;
    copyId: string;
    copiedId: string;
    items: CredentialItem[];
  };
  education: {
    title: string;
    subtitle: string;
    academic: AcademicItem[];
    languages: LanguageItem[];
  };
  contact: {
    title: string;
    subtitle: string;
    ctaTitle: string;
    ctaSubtitle: string;
    rights: string;
  };
  terminal: {
    title: string;
    placeholder: string;
    hint: string;
    welcome: string;
  };
}

export interface TerminalEntry {
  cmd: string;
  output: string[];
}

export type Lang = 'es' | 'en';
export type Theme = 'dark' | 'light';
export type QaStatus = 'idle' | 'running' | 'completed';
