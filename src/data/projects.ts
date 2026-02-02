export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  problemStatement: string;
  outcome: string;
  yourRole: string;
  techStack: string[];
  features: string[];
  githubUrl: string;
  liveUrl?: string;
  imageUrl: string;
  category: 'web' | 'python' | 'fullstack';
  featured: boolean;
  lastUpdated: string;
  metrics?: {
    users?: number;
    stars?: number;
    deployments?: string[];
  };
}

export const projects: Project[] = [
  {
    id: 'nkh-webapp',
    title: 'NKH WebApp',
    description: 'Full-stack task management application with modern React architecture',
    longDescription: 'Built a responsive web application for efficient task management using TypeScript and React. Implemented component-based architecture with custom hooks and context for state management.',
    problemStatement: 'Needed a responsive, modern task management interface for handling complex workflows efficiently',
    outcome: 'Deployed production-ready application with 100% TypeScript coverage, responsive design across all devices',
    yourRole: 'Led full-stack development (frontend + architecture)',
    techStack: ['React', 'TypeScript', 'TailwindCSS', 'React Router'],
    features: [
      'Component-based architecture with React hooks',
      'Type-safe codebase with TypeScript',
      'Responsive design (mobile, tablet, desktop)',
      'Client-side routing with React Router'
    ],
    githubUrl: 'https://github.com/SUPxZERO/NKH_WebApp',
    imageUrl: 'https://opengraph.githubassets.com/SUPxZERO/NKH_WebApp',
    category: 'web',
    featured: true,
    lastUpdated: 'Jan 2026',
    metrics: {
      deployments: ['Vercel/Netlify']
    }
  },
  {
    id: 'techadvisor',
    title: 'TechAdvisor',
    description: 'Python-based automation tool for technical analysis and data processing',
    longDescription: 'Developed a Python application demonstrating backend engineering and data processing capabilities through automated technical analysis workflows.',
    problemStatement: 'Required automated system for technical analysis and advisory without manual intervention',
    outcome: 'Built clean, maintainable Python backend with robust error handling and data processing pipelines',
    yourRole: 'Solo backend engineer',
    techStack: ['Python', 'Data Analysis', 'Automation', 'File Processing'],
    features: [
      'Automated analysis workflows with Python',
      'Data processing and transformation pipelines',
      'Clean architecture with error handling',
      'Extensible design for future features'
    ],
    githubUrl: 'https://github.com/SUPxZERO/TechAdvisor',
    imageUrl: 'https://opengraph.githubassets.com/SUPxZERO/TechAdvisor',
    category: 'python',
    featured: true,
    lastUpdated: 'Jan 2026'
  },
  {
    id: 'myboo',
    title: 'Myboo',
    description: 'TypeScript web application showcasing modern frontend development patterns',
    longDescription: 'A TypeScript-based web application demonstrating frontend engineering best practices and modern UI/UX design patterns.',
    problemStatement: 'Wanted to showcase modern frontend development practices and interactive component design',
    outcome: 'Delivered responsive web application with clean TypeScript architecture and polished UX',
    yourRole: 'Solo full-stack developer',
    techStack: ['TypeScript', 'React', 'TailwindCSS', 'Modern CSS'],
    features: [
      'Interactive user interface with smooth animations',
      '100% TypeScript for type safety',
      'Modern CSS with Tailwind utilities',
      'Responsive design with mobile-first approach'
    ],
    githubUrl: 'https://github.com/SUPxZERO/Myboo',
    imageUrl: 'https://opengraph.githubassets.com/SUPxZERO/Myboo',
    category: 'web',
    featured: false,
    lastUpdated: 'Dec 2025'
  }
];