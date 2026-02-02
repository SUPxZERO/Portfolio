import React from 'react';
import { Section } from '../ui/Section';
import { skills, skillCategories } from '../../data/skills';

export const Skills: React.FC = () => {
  const groupedSkills = Object.entries(skillCategories).reduce((acc, [key]) => {
    acc[key] = skills.filter(s => s.category === key);
    return acc;
  }, {} as Record<string, typeof skills>);

  return (
    <Section 
      id="skills" 
      title="SKILLS"
      subtitle="Tools and technologies I work with daily"
      variant="default"
    >
      <div className="space-y-10">
        {Object.entries(groupedSkills).map(([category, categorySkills]) => (
          <div key={category}>
            <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-widest text-secondary-500">
              {skillCategories[category as keyof typeof skillCategories]}
            </h3>
            <div className="flex flex-wrap gap-3">
              {categorySkills.map((skill, index) => (
                <div 
                  key={index} 
                  className="px-4 py-2 bg-black border border-slate-700 rounded-md text-slate-300 text-sm font-medium hover:border-secondary-500 hover:text-secondary-400 transition-all duration-200"
                >
                  {skill.name}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};