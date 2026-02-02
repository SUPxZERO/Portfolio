export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  status: 'In Progress' | 'Completed';
  startDate: string;
  endDate?: string;
  description?: string;
}

export interface Achievement {
  id: string;
  title: string;
  organization: string;
  year: string;
  description: string;
  award?: string;
}

export const education: Education[] = [
  {
    id: 'norton',
    institution: 'Norton University',
    degree: 'Bachelor\'s Degree',
    field: 'Software Development',
    status: 'In Progress',
    startDate: '2023',
    description: 'Currently pursuing a comprehensive software development program, focusing on modern web technologies and software engineering principles.'
  },
  {
    id: 'itc',
    institution: 'Institute of Technology of Cambodia',
    degree: 'Foundation Year',
    field: 'Telecommunication and Network Engineering',
    status: 'Completed',
    startDate: '2022',
    endDate: '2023',
    description: 'Completed foundational studies in telecommunications and network engineering, gaining technical understanding of network infrastructure and protocols.'
  }
];

export const achievements: Achievement[] = [
  {
    id: 'stem-2022',
    title: '21st Century Youth Achievement Competition',
    organization: 'STEM and Environmental Applications',
    year: '2022',
    description: 'Awarded Gold Medal for developing an innovative project under the theme of STEM and Environmental Applications, demonstrating problem-solving skills and technical innovation.',
    award: 'Gold Medal'
  }
];