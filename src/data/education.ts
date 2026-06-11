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
    institution: 'Norton University - Phnom Penh, Cambodia',
    degree: 'Bachelor of Science',
    field: 'Computer Science',
    status: 'In Progress',
    startDate: 'Jan 2025',
    endDate: 'Present',
    description: 'Developing comprehensive expertise in full-stack application architecture, RESTful API design, relational database integration, and modern web application deployment.'
  },
  {
    id: 'itc',
    institution: 'Institute of Technology of Cambodia (ITC) - Phnom Penh, Cambodia',
    degree: 'Foundation Program',
    field: 'Computer Science',
    status: 'Completed',
    startDate: 'Jan 2024',
    endDate: 'Oct 2024',
    description: 'Established a rigorous foundation in core programming concepts, Python, OOP, discrete mathematics, and computational logic.'
  },
  {
    id: 'highschool',
    institution: 'HUN SEN KOMPONG CHAM High School - Kompong Cham, Cambodia',
    degree: 'High School Diploma',
    field: 'General Education',
    status: 'Completed',
    startDate: 'Jan 2018',
    endDate: 'Dec 2024',
    description: 'Completed secondary education with strong academic discipline and self-directed learning habits.'
  }
];

export const achievements: Achievement[] = [
  {
    id: 'stem-2022',
    title: '21st Century Youth Achievement Competition',
    organization: 'National Level',
    year: '2022',
    description: 'Awarded Gold Medal for developing an innovative project under the theme of STEM and Environmental Applications, demonstrating problem-solving skills and technical innovation.',
    award: 'Gold Medal'
  }
];