export type ArtifactShapeId =
  | 'nexhr'
  | 'chamnong'
  | 'hyper-pos'
  | 'sepakam-jl'
  | 'bayon-solution'
  | 'marketing-hub'
  | 'motion-pipelines';

export type ProjectOwnership =
  | 'Solo Architect'
  | 'Core Full-Stack Engineer (Collaborative)'
  | 'Lead Systems Architect'
  | 'Creative Technologist (Collaborative)';

export type ProjectVisibility =
  | 'Public Repo'
  | 'Private / Commercial'
  | 'Thesis & Public Repo';

export type SchematicType = 'finops' | 'cloud-pub' | 'motion-dsp' | 'radar';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface FlagshipProject {
  id: string;
  indexLabel: string;
  artifactId: ArtifactShapeId;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  ownership: ProjectOwnership;
  visibility: ProjectVisibility;
  summary: string;
  problem: string;
  architecture: string[];
  outcome: string;
  metrics: ProjectMetric[];
  techStack: string[];
  githubUrl?: string;
  secondaryGithubUrl?: string;
  secondaryGithubLabel?: string;
  liveUrl?: string;
  imageUrl?: string;
  secondaryImageUrl?: string;
  schematicType?: SchematicType;
  accentHex: string;
}

export interface ArchiveProject {
  id: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  ownership: ProjectOwnership;
  visibility: ProjectVisibility;
  summary: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
  schematicType?: SchematicType;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  periodLabel: string;
  type: 'Commercial / Engineering' | 'Internship';
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface SkillItem {
  name: string;
  detail?: string;
}

export interface SkillGroup {
  id: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  skills: SkillItem[];
}

export interface EducationItem {
  id: string;
  institution: string;
  location: string;
  degree: string;
  field: string;
  status: 'In Progress' | 'Completed';
  startDate: string;
  endDate: string;
  description: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  award: string;
  organization: string;
  year: string;
  theme: string;
  description: string;
}

export interface LanguageProficiency {
  name: string;
  level: string;
  code: string;
}

export interface EngineeringPrinciple {
  index: string;
  title: string;
  detail: string;
}

export interface ProfileStat {
  label: string;
  value: string;
  note: string;
}

export interface ProfileInfo {
  name: string;
  monogram: string;
  handle: string;
  role: string;
  headline: string;
  subheadline: string;
  location: string;
  coordinates: string;
  timezone: string;
  email: string;
  phone: string;
  githubUrl: string;
  availability: {
    status: string;
    note: string;
    openToWork: boolean;
  };
  bio: string;
  thesis: string;
  principles: EngineeringPrinciple[];
  stats: ProfileStat[];
  languages: LanguageProficiency[];
}
