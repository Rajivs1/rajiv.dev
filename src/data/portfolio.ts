import type {
  CameraTarget,
  EducationHighlight,
  PanelSection,
  ProfileData,
  RoomObjectMeta,
} from '../types/portfolio';

export const DEFAULT_CAMERA: CameraTarget = {
  position: [4.6, 2.75, 4.95],
  lookAt: [0, 1.05, -0.35],
};

export const INTRO_START_CAMERA: CameraTarget = {
  position: [6.8, 3.6, 7.2],
  lookAt: [0, 1.25, -0.5],
};

export const INTRO_DESK_CAMERA: CameraTarget = {
  position: [1.2, 1.85, 2.1],
  lookAt: [0, 1.25, -0.95],
};

export const PROFILE_DATA: ProfileData = {
  name: 'Rajiv Ranjan',
  role: 'Full Stack Developer | Cloud & Infrastructure Enthusiast',
  education: 'B.Tech in Computer Science and Engineering',
  college: 'SDIET College, Faridabad',
  introduction:
    "I'm a Computer Science graduate passionate about building scalable web applications and exploring modern cloud technologies. I enjoy solving real-world problems through software development, working with modern JavaScript technologies, and learning cloud infrastructure, Microsoft Azure, and enterprise IT solutions.",
  githubUsername: 'Rajivs1',
  githubUrl: 'https://github.com/Rajivs1',
  linkedinPlaceholder: 'https://www.linkedin.com/in/rajiv-ranjan-336539237',
  emailPlaceholder: 'rajeev04632@gmail.com',
  resumePath: '/resume/Rajiv_Ranjan_Resume.pdf',
};

export const ROOM_OBJECTS: Record<PanelSection, RoomObjectMeta> = {
  about: {
    id: 'about',
    label: 'Primary Monitor',
    subtitle: 'About Me & Profile',
    camera: {
      position: [-0.25, 1.52, 1.25],
      lookAt: [-0.25, 1.32, -0.92],
    },
    accentColor: '#38BDF8',
  },
  projects: {
    id: 'projects',
    label: 'Vertical Monitor',
    subtitle: 'Featured Projects',
    camera: {
      position: [1.32, 1.58, 1.15],
      lookAt: [0.85, 1.36, -0.82],
    },
    accentColor: '#8B5CF6',
  },
  skills: {
    id: 'skills',
    label: 'Developer Laptop',
    subtitle: 'Technical Skills',
    camera: {
      position: [-1.45, 1.48, 0.85],
      lookAt: [-1.05, 0.96, -0.45],
    },
    accentColor: '#22D3EE',
  },
  experience: {
    id: 'experience',
    label: 'Bookshelf & Docs',
    subtitle: 'Work Experience',
    camera: {
      position: [-1.35, 1.95, 1.55],
      lookAt: [-2.55, 1.68, -0.55],
    },
    accentColor: '#8B5CF6',
  },
  'cloud-lab': {
    id: 'cloud-lab',
    label: 'Desktop Workstation',
    subtitle: 'Cloud & Infrastructure Lab',
    camera: {
      position: [2.15, 1.35, 1.2],
      lookAt: [1.32, 0.72, -0.55],
    },
    accentColor: '#22D3EE',
  },
  education: {
    id: 'education',
    label: 'Wall Frame',
    subtitle: 'Education & Highlights',
    camera: {
      position: [-0.3, 2.05, 1.35],
      lookAt: [-0.45, 2.15, -1.9],
    },
    accentColor: '#38BDF8',
  },
  contact: {
    id: 'contact',
    label: 'Smartphone',
    subtitle: 'Contact & Quick Actions',
    camera: {
      position: [0.65, 1.36, 0.65],
      lookAt: [0.42, 0.86, -0.18],
    },
    accentColor: '#8B5CF6',
  },
};

export const EDUCATION_HIGHLIGHTS: EducationHighlight[] = [
  {
    id: 'btech-cse',
    title: 'B.Tech in Computer Science and Engineering',
    subtitle: 'SDIET College, Faridabad',
    type: 'degree',
    description:
      'Completed undergraduate engineering studies focused on computer science fundamentals, software engineering, data structures, databases, and modern web technologies.',
  },
  {
    id: 'fullstack-projects',
    title: 'Full-Stack Development Projects',
    subtitle: 'End-to-End Web & Application Builds',
    type: 'learning',
    description:
      'Built multiple full-stack web applications including StudyNotion, NextRound AI, JourneyScopes, FitPro, Daksh Cargo Movers, EDU+, and an Employee Management System.',
  },
  {
    id: 'cloud-labs',
    title: 'Cloud & Infrastructure Hands-On Labs',
    subtitle: 'Windows Server, Active Directory & Microsoft Entra ID',
    type: 'learning',
    description:
      'Practiced domain controller setup, hybrid identity synchronization with Azure AD Connect and Cloud Sync, Hyper-V virtualization, and Storage Spaces Direct.',
  },
  {
    id: 'cricket',
    title: 'College Cricket Tournament Participation',
    subtitle: 'SDIET College, Faridabad',
    type: 'activity',
    description:
      'Participated in college-level cricket tournaments, developing teamwork, discipline, and collaboration alongside academic coursework.',
  },
  {
    id: 'continuous-learning',
    title: 'Continuous Technical Learning',
    subtitle: 'Modern JavaScript, Three.js & Enterprise IT',
    type: 'learning',
    description:
      'Actively exploring full-stack JavaScript ecosystems, interactive 3D web experiences, Microsoft Azure services, and enterprise infrastructure operations.',
  },
];

export const TECH_BADGES = [
  { label: 'JS', name: 'JavaScript', color: '#F7DF1E' },
  { label: 'TS', name: 'TypeScript', color: '#3178C6' },
  { label: 'React', name: 'React', color: '#38BDF8' },
  { label: 'Node', name: 'Node.js', color: '#68A063' },
  { label: 'MDB', name: 'MongoDB', color: '#47A248' },
  { label: 'Azure', name: 'Microsoft Azure', color: '#0078D4' },
  { label: 'Cloud', name: 'Cloud Computing', color: '#22D3EE' },
  { label: 'DevOps', name: 'DevOps', color: '#8B5CF6' },
  { label: 'GitHub', name: 'GitHub', color: '#E2E8F0' },
] as const;
