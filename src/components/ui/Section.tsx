import React from 'react';
import { motion } from 'framer-motion';

interface SectionProps {
  id: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
  variant?: string;
}

export const Section: React.FC<SectionProps> = ({ 
  id, 
  title, 
  children, 
  className = '',
}) => {
  return (
    <section id={id} className={`py-32 relative border-t border-slate-900 ${className}`}>
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-24"
        >
          <h2 className="text-6xl md:text-8xl lg:text-9xl font-extrabold text-white tracking-tighter uppercase leading-none mix-blend-difference">
            {title}
          </h2>
        </motion.div>
        
        <div className="relative">
          {children}
        </div>
      </div>
    </section>
  );
};