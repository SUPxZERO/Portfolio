import React from 'react';

interface SectionProps {
  id: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'featured' | 'compact';
}

export const Section: React.FC<SectionProps> = ({ 
  id, 
  title, 
  subtitle, 
  children, 
  className = '',
  variant = 'default',
}) => {
  // Intentional white space strategy: 120px+ gaps
  const spacing = {
    default: 'py-32',
    featured: 'py-40',
    compact: 'py-24',
  };
  
  return (
    <section id={id} className={`${spacing[variant]} bg-black ${className}`}>
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Section header - title-leading, not label-style */}
        <div className="mb-16 animate-fade-in">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-4 tracking-tight uppercase">
            {title}
          </h2>
          {subtitle && (
            <p className="text-lg text-slate-400 max-w-2xl font-normal leading-relaxed">
              {subtitle}
            </p>
          )}
          {/* Accent separator line - replaces round "decorative" design */}
          <div className="w-12 h-1 bg-secondary-500 mt-8 rounded-sm"></div>
        </div>
        {children}
      </div>
    </section>
  );
};