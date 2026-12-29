import type { AchievementItem, EducationItem } from './types';

export const education: EducationItem[] = [
  {
    id: 'norton-university',
    institution: 'Norton University',
    location: 'Phnom Penh, Cambodia',
    degree: 'Bachelor of Science',
    field: 'Computer Science',
    status: 'In Progress',
    startDate: 'Jan 2025',
    endDate: 'Present',
    description:
      'Focused on software systems architecture, relational database engineering, distributed web applications, and enterprise HRIS thesis research (NEXHR).',
  },
  {
    id: 'itc-foundation',
    institution: 'Institute of Technology of Cambodia (ITC)',
    location: 'Phnom Penh, Cambodia',
    degree: 'Foundation Program',
    field: 'Computer Science',
    status: 'Completed',
    startDate: 'Jan 2024',
    endDate: 'Oct 2024',
    description:
      'Completed intensive engineering foundations in Python programming, object-oriented design, discrete mathematics, and computational problem solving.',
  },
  {
    id: 'hun-sen-kompong-cham',
    institution: 'Hun Sen Kompong Cham High School',
    location: 'Kompong Cham, Cambodia',
    degree: 'High School Diploma',
    field: 'General Science Track',
    status: 'Completed',
    startDate: '2018',
    endDate: '2023',
    description:
      'Graduated from the general science track with distinction in STEM research competitions and self-directed software development.',
  },
];

export const achievements: AchievementItem[] = [
  {
    id: 'national-stem-gold-2022',
    title: '21st Century Youth Achievement Competition',
    award: 'Gold Medal',
    organization: 'National Level · Cambodia',
    year: '2022',
    theme: 'STEM & Environmental Applications',
    description:
      'Awarded the National Gold Medal for designing and presenting an original engineering project under the STEM and Environmental Applications track.',
  },
];
