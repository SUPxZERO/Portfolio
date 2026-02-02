import React from 'react';
import { Section } from '../ui/Section';

export const Education: React.FC = () => {
  return (
    <Section 
      id="education" 
      title="EDUCATION"
      variant="default"
    >
      <div className="max-w-2xl space-y-8 text-slate-300">
        <div className="pb-8 border-b border-slate-800">
          <h3 className="text-xl font-bold text-white mb-1">Norton University</h3>
          <p className="text-secondary-500 font-semibold uppercase text-sm tracking-wider mb-2">B.S. in Software Development (In Progress)</p>
          <p className="text-slate-400 text-sm">Building CS fundamentals and software engineering practices</p>
        </div>
        
        <div className="pb-8 border-b border-slate-800">
          <h3 className="text-xl font-bold text-white mb-1">ITC (Institute of Telecommunications & Computing)</h3>
          <p className="text-secondary-500 font-semibold uppercase text-sm tracking-wider mb-2">Telecommunications & Network Engineering</p>
          <p className="text-slate-400 text-sm">Foundation in system design and infrastructure</p>
        </div>

        <div>
          <p className="text-sm text-slate-400 italic">
            🏆 2022 Gold Medal winner in the 21st Century Youth Achievement Competition for STEM and Environmental Applications
          </p>
        </div>
      </div>
    </Section>
  );
};