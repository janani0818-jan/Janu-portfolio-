export type LabZone = 
  | 'core' 
  | 'engineering' 
  | 'ai-systems' 
  | 'jarvis' 
  | 'neuromorphic' 
  | 'projects' 
  | 'security' 
  | 'experience' 
  | 'skills' 
  | 'languages'
  | 'certifications' 
  | 'contact';

export type ViewMode = 'engineer' | 'recruiter';

export interface LanguageProficiency {
  id: string;
  name: string;
  nativeName: string;
  proficiency: string;
  level: string;
  percentage: number;
  certifications?: string[];
  script: string;
  sampleGreeting: string;
  sampleMeaning: string;
  description: string;
  tags: string[];
}

export type ProjectStatus = 'IMPLEMENTED' | 'IN DEVELOPMENT' | 'EXPERIMENTAL' | 'RESEARCH' | 'EXPLORATION' | 'PLANNED';

export interface ArchitectureNode {
  id: string;
  label: string;
  category: 'client' | 'api' | 'ai-engine' | 'storage' | 'worker' | 'hardware';
  description: string;
}

export interface ArchitectureFlow {
  from: string;
  to: string;
  label: string;
}

export interface ProjectArchitecture {
  summary: string;
  nodes: ArchitectureNode[];
  flows: ArchitectureFlow[];
}

export interface ProjectData {
  id: string;
  name: string;
  tagline: string;
  category: 'AI & Systems' | 'Full-Stack & Web' | 'Emerging Computing' | 'Internship Deliverable';
  status: ProjectStatus;
  problem: string;
  approach: string;
  solution: string;
  technologies: string[];
  architecture?: ProjectArchitecture;
  implementationDetails: string[];
  results?: string[];
  learnings: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  year: string;
  organization?: string;
}

export type Project = ProjectData;

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  type: 'Internship' | 'Full-Time' | 'Research';
  summary: string;
  technologies: string[];
  verifiedDeliverables: {
    title: string;
    description: string;
    impact: string;
  }[];
}

export interface SkillCategory {
  title: string;
  categoryKey: string;
  skills: {
    name: string;
    highlight?: boolean;
    description?: string;
  }[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  skillsCovered: string[];
  description: string;
  verificationStatus: 'VERIFIED' | 'COMPLETED';
}

export interface JarvisModule {
  id: string;
  name: string;
  subsystem: string;
  status: ProjectStatus;
  description: string;
  tech: string[];
  pipelineStep: number;
}
