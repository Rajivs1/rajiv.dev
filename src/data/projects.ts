import type { ProjectItem } from '../types/portfolio';

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'studynotion',
    name: 'StudyNotion',
    category: 'EdTech Platform',
    description:
      'A full-stack EdTech web platform enabling instructors to create and manage courses while students enroll, learn, and track progress.',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'REST APIs'],
    features: [
      'Role-based authentication for students and instructors',
      'Course creation, curriculum structuring, and media handling',
      'Student enrollment workflow and progress tracking',
    ],
    githubPlaceholder: 'GitHub Repository (Configure Link)',
    liveDemoPlaceholder: 'Live Demo (Configure Link)',
  },
  {
    id: 'nextround-ai',
    name: 'NextRound AI',
    category: 'AI Interview Prep',
    description:
      'An AI-assisted interview preparation application designed to help candidates practice technical interviews and structured Q&A.',
    techStack: ['React.js', 'TypeScript', 'Node.js', 'Tailwind CSS', 'REST APIs'],
    features: [
      'Interactive mock interview practice sessions',
      'Role and topic-focused interview question generation',
      'Structured feedback and response review interface',
    ],
    githubPlaceholder: 'GitHub Repository (Configure Link)',
    liveDemoPlaceholder: 'Live Demo (Configure Link)',
  },
  {
    id: 'journeyscopes',
    name: 'JourneyScopes',
    category: 'Travel & Discovery',
    description:
      'A modern web application for exploring destinations, planning trips, and organizing travel itineraries with a clean visual interface.',
    techStack: ['React.js', 'JavaScript', 'Tailwind CSS', 'Node.js', 'MongoDB'],
    features: [
      'Destination discovery and curated travel cards',
      'Responsive itinerary planning and saved trip views',
      'Clean filtering and mobile-friendly navigation',
    ],
    githubPlaceholder: 'GitHub Repository (Configure Link)',
    liveDemoPlaceholder: 'Live Demo (Configure Link)',
  },
  {
    id: 'fitpro',
    name: 'FitPro',
    category: 'Fitness & Wellness',
    description:
      'A fitness tracking and workout planning application built to help users organize routines, exercises, and daily wellness goals.',
    techStack: ['React.js', 'JavaScript', 'Tailwind CSS', 'Firebase'],
    features: [
      'Workout routine builder and exercise categorization',
      'User profile and session tracking',
      'Responsive dashboard for desktop and mobile',
    ],
    githubPlaceholder: 'GitHub Repository (Configure Link)',
    liveDemoPlaceholder: 'Live Demo (Configure Link)',
  },
  {
    id: 'daksh-cargo-movers',
    name: 'Daksh Cargo Movers',
    category: 'Logistics Web App',
    description:
      'A business and service showcase web application for a cargo and relocation provider, streamlining service inquiries and bookings.',
    techStack: ['React.js', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3'],
    features: [
      'Service catalog for residential and commercial moving',
      'Quote request and customer inquiry workflow',
      'Responsive layout tailored for fast mobile access',
    ],
    githubPlaceholder: 'GitHub Repository (Configure Link)',
    liveDemoPlaceholder: 'Live Demo (Configure Link)',
  },
  {
    id: 'edu-plus',
    name: 'EDU+',
    category: 'Learning Management',
    description:
      'An educational portal focused on structured learning resources, student engagement, and organized academic content delivery.',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Bootstrap'],
    features: [
      'Organized study modules and resource library',
      'Student and educator dashboard views',
      'RESTful backend integration for content management',
    ],
    githubPlaceholder: 'GitHub Repository (Configure Link)',
    liveDemoPlaceholder: 'Live Demo (Configure Link)',
  },
  {
    id: 'employee-management-system',
    name: 'Employee Management System',
    category: 'Enterprise Utility',
    description:
      'A role-based workforce management application for tracking employee records, task assignments, and organizational workflows.',
    techStack: ['React.js', 'JavaScript', 'Node.js', 'SQL Server', 'Tailwind CSS'],
    features: [
      'Admin and employee role-specific dashboards',
      'Task assignment, status updates, and record management',
      'Structured CRUD operations with validation',
    ],
    githubPlaceholder: 'GitHub Repository (Configure Link)',
    liveDemoPlaceholder: 'Live Demo (Configure Link)',
  },
];
