import React from 'react';
import { Section } from '../ui/Section';
import { Mail, Github } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <Section 
      id="contact" 
      title="GET IN TOUCH"
      subtitle="Available for opportunities. Let's build something"
      variant="featured"
    >
      <div className="max-w-2xl text-center">
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a 
            href="mailto:sengsokang093@gmail.com"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-secondary-500 text-black font-semibold uppercase text-sm tracking-wide rounded-md hover:bg-secondary-600 transition-all duration-200 active:scale-95"
          >
            <Mail size={18} />
            Email
          </a>
          <a 
            href="https://github.com/SUPxZERO"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-white text-white font-semibold uppercase text-sm tracking-wide rounded-md hover:border-secondary-500 hover:bg-white/5 transition-all duration-200"
          >
            <Github size={18} />
            GitHub
          </a>
        </div>

        <p className="text-slate-400 text-lg leading-relaxed">
          Available for full-time roles, freelance work, and interesting opportunities.
        </p>
      </div>
    </Section>
  );
};