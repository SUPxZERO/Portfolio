import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'accent';
  className?: string;
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'primary', className = '', size = 'sm' }) => {
  const variants = {
    primary: 'bg-slate-900 text-slate-300 border border-slate-700 hover:border-secondary-500 hover:text-secondary-400',
    secondary: 'bg-secondary-500/15 text-secondary-400 border border-secondary-500/50 hover:border-secondary-400',
    accent: 'bg-slate-900 text-slate-300 border border-secondary-500/30 hover:border-secondary-500',
  };

  const sizes = {
    sm: 'px-2.5 py-1 text-xs rounded-md',
    md: 'px-3 py-1.5 text-sm rounded-md',
  };

  return (
    <span className={`inline-block font-medium transition-all duration-200 ${variants[variant]} ${sizes[size]} ${className}`}>
      {children}
    </span>
  );
};