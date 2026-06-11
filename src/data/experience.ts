export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string | 'Present';
  description: string[];
}

export const experiences: Experience[] = [
  {
    id: 'norton-intern',
    role: 'Frontend Developer Intern',
    company: 'Norton University',
    location: 'Phnom Penh, Cambodia',
    startDate: 'July 2025',
    endDate: 'Present',
    description: [
      'Designed and implemented responsive, cross-browser-compatible web interfaces using HTML5, CSS3, and JavaScript, contributing to a measurable improvement in overall user experience.',
      'Collaborated closely with senior developers to integrate UI components with back-end services, adhering to established design systems, accessibility standards, and coding conventions.',
      'Conducted systematic testing and debugging across multiple browsers and device resolutions to guarantee consistent rendering and optimal performance.'
    ]
  }
];
