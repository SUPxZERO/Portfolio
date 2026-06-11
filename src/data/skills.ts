export interface Skill {
  name: string;
  level: 'Beginner' | 'Junior' | 'Intermediate' | 'Advanced';
  category: 'frontend' | 'backend' | 'tools' | 'devops';
  projects: number;
  icon?: string;
}

export const skills: Skill[] = [
  // Frontend
  {
    name: 'React',
    level: 'Intermediate',
    category: 'frontend',
    projects: 5,
    icon: '⚛️'
  },
  {
    name: 'TypeScript',
    level: 'Intermediate',
    category: 'frontend',
    projects: 5,
    icon: '⚡'
  },
  {
    name: 'TailwindCSS',
    level: 'Intermediate',
    category: 'frontend',
    projects: 4,
    icon: '🎨'
  },
  {
    name: 'JavaScript',
    level: 'Intermediate',
    category: 'frontend',
    projects: 6,
    icon: '🟨'
  },
  {
    name: 'HTML/CSS',
    level: 'Advanced',
    category: 'frontend',
    projects: 8,
    icon: '🌐'
  },
  
  // Backend
  {
    name: 'Laravel / PHP',
    level: 'Intermediate',
    category: 'backend',
    projects: 3,
    icon: '🔴'
  },
  {
    name: 'MySQL',
    level: 'Intermediate',
    category: 'backend',
    projects: 4,
    icon: '🐬'
  },
  {
    name: 'Python',
    level: 'Junior',
    category: 'backend',
    projects: 2,
    icon: '🐍'
  },
  {
    name: 'Node.js',
    level: 'Beginner',
    category: 'backend',
    projects: 1,
    icon: '🟢'
  },
  
  // Tools
  {
    name: 'Git/GitHub',
    level: 'Intermediate',
    category: 'tools',
    projects: 10,
    icon: '🔧'
  },
  {
    name: 'VS Code',
    level: 'Intermediate',
    category: 'tools',
    projects: 10,
    icon: '💻'
  },
  {
    name: 'Vite',
    level: 'Junior',
    category: 'tools',
    projects: 3,
    icon: '⚡'
  },
  
  // DevOps
  {
    name: 'Linux / Server Admin',
    level: 'Junior',
    category: 'devops',
    projects: 2,
    icon: '🐧'
  },
  {
    name: 'Deployment & CI/CD',
    level: 'Junior',
    category: 'devops',
    projects: 2,
    icon: '🚀'
  }
];

export const skillCategories = {
  frontend: 'Frontend Development',
  backend: 'Backend & Databases',
  tools: 'Tools & Platforms',
  devops: 'DevOps & Infrastructure'
};