import React from 'react';
import { motion } from 'framer-motion';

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
  const spacing = {
    default: 'py-24 md:py-32',
    featured: 'py-32 md:py-40',
    compact: 'py-16 md:py-24',
  };
  
  return (
    <section id={id} className={`${spacing[variant]} relative ${className}`}>
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-4 tracking-tighter">
            {title}
          </h2>
          {subtitle && (
            <p className="text-lg text-slate-400 max-w-2xl font-light leading-relaxed">
              {subtitle}
            </p>
          )}
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mt-8 rounded-full"></div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, delay: 0.1, type: "spring", stiffness: 100 }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
};