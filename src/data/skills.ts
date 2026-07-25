export interface Skill {
  name: string;
  level?: string;
  category: 'technical' | 'soft' | 'languages';
  icon?: string;
}

export const skills: Skill[] = [
  // Technical Skills
  { name: 'Laravel / PHP', category: 'technical', icon: '🔴' },
  { name: 'React / TypeScript', category: 'technical', icon: '⚛️' },
  { name: 'TailwindCSS', category: 'technical', icon: '🎨' },
  { name: 'MySQL / Database', category: 'technical', icon: '🐬' },
  { name: 'Git & GitHub', category: 'technical', icon: '🔧' },
  { name: 'Linux / Server Admin', category: 'technical', icon: '🐧' },
  { name: 'Deployment & CI/CD', category: 'technical', icon: '🚀' },
  
  // Soft Skills
  { name: 'Critical Thinking', category: 'soft', icon: '🧠' },
  { name: 'Problem Solving', category: 'soft', icon: '🧩' },
  { name: 'Team Collaboration', category: 'soft', icon: '🤝' },
  { name: 'Communication', category: 'soft', icon: '🗣️' },
  
  // Languages
  { name: 'Khmer', level: 'Native', category: 'languages', icon: '🇰🇭' },
  { name: 'English', level: 'Professional', category: 'languages', icon: '🇺🇸' },
  { name: 'French', level: 'Elementary', category: 'languages', icon: '🇫🇷' },
];

export const skillCategories = {
  technical: 'Technical Skills',
  soft: 'Soft Skills',
  languages: 'Languages'
};