export type PanelSection =
  | 'about'
  | 'projects'
  | 'skills'
  | 'experience'
  | 'cloud-lab'
  | 'education'
  | 'contact';

export interface CameraTarget {
  position: [number, number, number];
  lookAt: [number, number, number];
}

export interface RoomObjectMeta {
  id: PanelSection;
  label: string;
  subtitle: string;
  camera: CameraTarget;
  accentColor: string;
}

export interface ProfileData {
  name: string;
  role: string;
  education: string;
  college: string;
  introduction: string;
  githubUsername: string;
  githubUrl: string;
  linkedinPlaceholder: string;
  emailPlaceholder: string;
  resumePath: string;
  profileImagePlaceholder?: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  description: string;
  techStack: string[];
  features: string[];
  imageUrl?: string;
  githubPlaceholder: string;
  liveDemoPlaceholder: string;
  category: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  accent: 'purple' | 'blue' | 'cyan';
  items: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  location: string;
  clientProject: string;
  responsibilities: string[];
}

export interface CloudLabTopic {
  id: string;
  title: string;
  category: 'Identity & Directory' | 'Hybrid Sync' | 'Virtualization & Storage';
  summary: string;
  concepts: string[];
}

export interface EducationHighlight {
  id: string;
  title: string;
  subtitle: string;
  type: 'degree' | 'activity' | 'learning';
  description: string;
}
