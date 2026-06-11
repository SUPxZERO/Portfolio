import React from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  variant?: 'default' | 'featured' | 'secondary' | 'premium';
  featured?: boolean;
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  className = '', 
  hover = true,
  variant = 'default',
  featured = false,
}) => {
  const baseStyles = 'rounded-lg p-6 transition-all duration-300 relative overflow-hidden';
  
  const variants = {
    default: 'glass hover:border-primary-500/50',
    featured: 'glass-card border-primary-500 hover:shadow-neon',
    secondary: 'glass hover:border-secondary-500/50',
    premium: 'glass-card hover:shadow-neon',
  };
  
  const hoverClass = hover ? 'cursor-pointer' : '';
  const selectedVariant = featured ? 'featured' : variant;
  
  return (
    <motion.div 
      whileHover={hover ? { scale: 1.02, y: -5 } : {}}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`${baseStyles} ${variants[selectedVariant]} ${hoverClass} ${className}`}
    >
      <div className="relative z-10">
        {children}
      </div>
      {/* Decorative gradient overlay on hover */}
      {hover && (
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-secondary-500/5 opacity-0 hover:opacity-100 transition-opacity duration-300 z-0 pointer-events-none" />
      )}
    </motion.div>
  );
};