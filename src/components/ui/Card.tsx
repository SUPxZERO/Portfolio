import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  variant?: 'default' | 'featured' | 'secondary';
  featured?: boolean;
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  className = '', 
  hover = true,
  variant = 'default',
  featured = false,
}) => {
  const baseStyles = 'rounded-lg p-6 transition-all duration-200';
  
  // Border-first approach (no shadow spam)
  const variants = {
    default: 'bg-black border border-slate-800 hover:border-slate-700',
    featured: 'bg-black border-2 border-secondary-500 hover:border-secondary-600 hover:shadow-premium',
    secondary: 'bg-black border border-slate-700 hover:border-slate-600 hover:shadow-premium',
  };
  
  const hoverClass = hover ? 'cursor-pointer' : '';
  const selectedVariant = featured ? 'featured' : variant;
  
  return (
    <div className={`${baseStyles} ${variants[selectedVariant]} ${hoverClass} ${className}`}>
      {children}
    </div>
  );
};