export interface Skill {
  name: string;
  level: 'Beginner' | 'Junior' | 'Intermediate' | 'Advanced';
  category: 'frontend' | 'backend' | 'tools' | 'learning';
  projects: number;
  icon?: string;
}

export const skills: Skill[] = [
  // Frontend
  {
    name: 'TypeScript',
    level: 'Junior',
    category: 'frontend',
    projects: 3,
    icon: '⚡'
  },
  {
    name: 'React',
    level: 'Junior',
    category: 'frontend',
    projects: 3,
    icon: '⚛️'
  },
  {
    name: 'JavaScript',
    level: 'Junior',
    category: 'frontend',
    projects: 4,
    icon: '🟨'
  },
  {
    name: 'TailwindCSS',
    level: 'Junior',
    category: 'frontend',
    projects: 2,
    icon: '🎨'
  },
  {
    name: 'HTML/CSS',
    level: 'Intermediate',
    category: 'frontend',
    projects: 5,
    icon: '🌐'
  },
  
  // Backend
  {
    name: 'Python',
    level: 'Junior',
    category: 'backend',
    projects: 2,
    icon: '🐍'
  },
  {
    name: 'Flask',
    level: 'Beginner',
    category: 'backend',
    projects: 1,
    icon: '🔥'
  },
  {
    name: 'SQL/SQLite',
    level: 'Beginner',
    category: 'backend',
    projects: 1,
    icon: '🗄️'
  },
  {
    name: 'Java',
    level: 'Beginner',
    category: 'backend',
    projects: 1,
    icon: '☕'
  },
  
  // Tools
  {
    name: 'Git/GitHub',
    level: 'Junior',
    category: 'tools',
    projects: 6,
    icon: '🔧'
  },
  {
    name: 'VS Code',
    level: 'Intermediate',
    category: 'tools',
    projects: 6,
    icon: '💻'
  },
  {
    name: 'Vite',
    level: 'Junior',
    category: 'tools',
    projects: 1,
    icon: '⚡'
  },
  
  // Currently Learning
  {
    name: 'Laravel',
    level: 'Beginner',
    category: 'learning',
    projects: 0,
    icon: '🔴'
  },
  {
    name: 'MySQL',
    level: 'Beginner',
    category: 'learning',
    projects: 0,
    icon: '🐬'
  },
  {
    name: 'Node.js',
    level: 'Beginner',
    category: 'learning',
    projects: 0,
    icon: '🟢'
  }
];

export const skillCategories = {
  frontend: 'Frontend Development',
  backend: 'Backend & Languages',
  tools: 'Tools & Platforms',
  learning: 'Currently Learning'
};