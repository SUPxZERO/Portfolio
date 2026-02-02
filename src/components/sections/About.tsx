import React from 'react';
import { Section } from '../ui/Section';
import { Card } from '../ui/Card';

export const About: React.FC = () => {
  const stats = [
    { label: 'Projects Shipped', value: '3' },
    { label: 'Years Building', value: '2+' },
    { label: 'Technologies', value: '8+' }
  ];

  return (
    <Section 
      id="about" 
      title="ABOUT"
      subtitle="Proven track record of shipping production-ready applications"
      variant="default"
    >
      <div className="grid md:grid-cols-3 gap-6 mb-16">
        {stats.map((stat, index) => (
          <Card key={index} hover={false} variant="secondary" className="text-center">
            <div className="text-4xl font-bold text-secondary-500 mb-3">{stat.value}</div>
            <div className="text-slate-400 font-semibold uppercase text-sm tracking-wider">{stat.label}</div>
          </Card>
        ))}
      </div>

      <div className="max-w-3xl">
        <div className="space-y-6 text-slate-300 leading-relaxed">
          <p>
            I'm a full-stack developer focused on building high-quality web applications with React, TypeScript, and Python. Over the past 2+ years, I've shipped multiple production projects and consistently delivered clean, maintainable code.
          </p>
          <p>
            My approach combines solid engineering fundamentals with attention to user experience. I thrive on solving real problems and take pride in code that works well and lasts.
          </p>
          <p className="text-secondary-500 font-medium border-l-2 border-secondary-500 pl-4">
            Currently interested in: Full-stack development, backend systems, and building products that matter.
          </p>
        </div>
      </div>
    </Section>
  );
};