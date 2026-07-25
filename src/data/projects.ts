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
  category: 'web' | 'mobile' | 'python' | 'fullstack';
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
    id: 'mart-2500',
    title: 'Mart 2500 (POS System)',
    description: 'Retail POS system heavily optimized for offline functionality and uninterrupted business operations.',
    longDescription: 'Architected and deployed a retail POS system heavily optimized for offline functionality, ensuring uninterrupted business operations during network instability. Managed database migrations, local transactional logic, and data syncing protocols to maintain strict data integrity across retail hardware.',
    problemStatement: 'Ensuring uninterrupted POS business operations during network instability with local-first architecture.',
    outcome: 'Deployed robust offline-first POS architecture with seamless data syncing and strict data integrity.',
    yourRole: 'System Architect & Developer',
    techStack: ['JavaScript', 'HTML/CSS', 'SQLite', 'Web'],
    features: [
      'Offline-first functionality',
      'Local transactional logic',
      'Data syncing protocols'
    ],
    githubUrl: 'https://github.com/SUPxZERO/Mart-2500',
    imageUrl: '/assets/mart-2500.png',
    category: 'web',
    featured: true,
    lastUpdated: '2025 - Present'
  },
  {
    id: 'num-mea',
    title: 'Num Mea',
    description: 'Platform database architecture and support focused on data integrity and fast retrieval workflows.',
    longDescription: 'Managed the application\'s database architecture, ensuring secure data storage and accurate transactional processing. Troubleshot critical system errors and optimized data retrieval workflows to improve the overall speed and reliability of the platform.',
    problemStatement: 'Needed secure data storage, accurate transactional processing, and optimized data retrieval for client operations.',
    outcome: 'Improved overall speed and reliability of the platform with robust data integrity and workflow optimization.',
    yourRole: 'Technical Support & Database Integrator',
    techStack: ['Database Architecture', 'SQL', 'System Admin'],
    features: [
      'Secure data storage',
      'Accurate transactional processing',
      'Optimized data retrieval'
    ],
    githubUrl: 'https://github.com/SUPxZERO',
    imageUrl: '/assets/num_mea.png',
    category: 'fullstack',
    featured: true,
    lastUpdated: '2026 - Present'
  },
  {
    id: 'nkh-webapp',
    title: 'NKH WebApp',
    description: 'Full-stack task management application with modern React architecture',
    longDescription: 'Built a responsive web application for efficient task management using TypeScript and React. Implemented component-based architecture with custom hooks and context for state management.',
    problemStatement: 'Needed a responsive, modern task management interface for handling complex workflows efficiently',
    outcome: 'Deployed production-ready application with TypeScript coverage, responsive design across all devices',
    yourRole: 'Led full-stack development (frontend + architecture)',
    techStack: ['React', 'TypeScript', 'TailwindCSS'],
    features: [
      'Component-based architecture with React hooks',
      'Type-safe codebase with TypeScript',
      'Responsive design (mobile, tablet, desktop)'
    ],
    githubUrl: 'https://github.com/SUPxZERO/NKH_WebApp',
    imageUrl: '/assets/nkh_webapp.png',
    category: 'web',
    featured: true,
    lastUpdated: 'May 2026'
  },
  {
    id: 'techadvisor',
    title: 'TechAdvisor',
    description: 'Python-based automation tool for technical analysis and data processing',
    longDescription: 'Developed a Python application demonstrating backend engineering and data processing capabilities through automated technical analysis workflows.',
    problemStatement: 'Required automated system for technical analysis and advisory without manual intervention',
    outcome: 'Built clean, maintainable Python backend with robust error handling and data processing pipelines',
    yourRole: 'Solo backend engineer',
    techStack: ['Python', 'Data Analysis', 'Automation'],
    features: [
      'Automated analysis workflows with Python',
      'Data processing and transformation pipelines',
      'Clean architecture with error handling'
    ],
    githubUrl: 'https://github.com/SUPxZERO/TechAdvisor',
    imageUrl: '/assets/techadvisor.png',
    category: 'python',
    featured: false,
    lastUpdated: 'Mar 2026'
  },
  {
    id: 'myboo',
    title: 'Myboo',
    description: 'TypeScript web application showcasing modern frontend development patterns',
    longDescription: 'A TypeScript-based web application demonstrating frontend engineering best practices and modern UI/UX design patterns.',
    problemStatement: 'Wanted to showcase modern frontend development practices and interactive component design',
    outcome: 'Delivered responsive web application with clean TypeScript architecture and polished UX',
    yourRole: 'Solo full-stack developer',
    techStack: ['TypeScript', 'React', 'TailwindCSS'],
    features: [
      'Interactive user interface with smooth animations',
      '100% TypeScript for type safety',
      'Modern CSS with Tailwind utilities'
    ],
    githubUrl: 'https://github.com/SUPxZERO/Myboo',
    liveUrl: 'https://myboo-indol.vercel.app',
    imageUrl: '/assets/myboo.png',
    category: 'web',
    featured: true,
    lastUpdated: 'Dec 2025'
  },
  {
    id: 'habitly',
    title: 'Habitly',
    description: 'Mobile habit tracking application built with Dart and Flutter',
    longDescription: 'A mobile application designed to help users track their daily habits and routines efficiently, featuring an intuitive mobile interface.',
    problemStatement: 'Need for a clean, mobile-first solution to manage and track personal habits.',
    outcome: 'Created a cross-platform mobile app with smooth performance.',
    yourRole: 'Mobile Developer',
    techStack: ['Dart', 'Flutter', 'Mobile'],
    features: [
      'Daily habit tracking',
      'Progress visualization',
      'Mobile-first UI design'
    ],
    githubUrl: 'https://github.com/SUPxZERO/Habitly',
    imageUrl: '/assets/habitly.png',
    category: 'mobile',
    featured: false,
    lastUpdated: 'Mar 2026'
  },
  {
    id: 'zerostore',
    title: 'ZeroStore',
    description: 'E-commerce platform backend and frontend integration',
    longDescription: 'A complete e-commerce solution demonstrating full-stack capabilities including inventory management and user workflows.',
    problemStatement: 'Creating a seamless shopping experience with robust backend inventory handling.',
    outcome: 'Functional e-commerce architecture with integrated services.',
    yourRole: 'Full-stack Developer',
    techStack: ['JavaScript', 'Web', 'Backend'],
    features: [
      'Product catalog management',
      'User authentication',
      'Shopping cart functionality'
    ],
    githubUrl: 'https://github.com/SUPxZERO/ZeroStore',
    imageUrl: '/assets/zerostore.png',
    category: 'fullstack',
    featured: false,
    lastUpdated: 'May 2026'
  },
  {
    id: 'sims-app',
    title: 'Sims-app',
    description: 'PHP-based management system application',
    longDescription: 'A comprehensive management system application built with PHP, focusing on data processing and administrative workflows.',
    problemStatement: 'Needed a robust server-side application for data management.',
    outcome: 'Delivered a structured PHP application with secure data handling.',
    yourRole: 'Backend Developer',
    techStack: ['PHP', 'MySQL', 'Backend'],
    features: [
      'Administrative dashboard',
      'Data entity management',
      'Secure authentication'
    ],
    githubUrl: 'https://github.com/SUPxZERO/Sims-app',
    imageUrl: 'https://opengraph.githubassets.com/SUPxZERO/Sims-app',
    category: 'fullstack',
    featured: false,
    lastUpdated: 'Jun 2026'
  },
  {
    id: 'drivingtest',
    title: 'DrivingTest',
    description: 'Mobile application for driving test preparation',
    longDescription: 'A Dart/Flutter mobile application designed to help users prepare for their driving exams with practice tests.',
    problemStatement: 'Need for accessible mobile preparation materials for driving exams.',
    outcome: 'Interactive mobile app with quiz mechanics.',
    yourRole: 'Mobile Developer',
    techStack: ['Dart', 'Flutter', 'Mobile App'],
    features: [
      'Practice quizzes',
      'Score tracking',
      'Interactive UI'
    ],
    githubUrl: 'https://github.com/SUPxZERO/DrivingTest',
    imageUrl: 'https://opengraph.githubassets.com/SUPxZERO/DrivingTest',
    category: 'mobile',
    featured: false,
    lastUpdated: 'May 2026'
  },
  {
    id: 'facebookui',
    title: 'facebookUI',
    description: 'Facebook UI clone for studying complex web layouts',
    longDescription: 'A detailed replication of the Facebook user interface using pure JavaScript and CSS to master complex responsive layouts.',
    problemStatement: 'Mastering modern CSS grids, flexbox, and complex UI state management.',
    outcome: 'Pixel-perfect UI clone with responsive behavior.',
    yourRole: 'Frontend Developer',
    techStack: ['JavaScript', 'CSS3', 'HTML5'],
    features: [
      'Complex feed layout',
      'Responsive design',
      'Interactive UI components'
    ],
    githubUrl: 'https://github.com/SUPxZERO/facebookUI',
    imageUrl: 'https://opengraph.githubassets.com/SUPxZERO/facebookUI',
    category: 'web',
    featured: false,
    lastUpdated: 'Aug 2025'
  }
];