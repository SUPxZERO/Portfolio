import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'tertiary';
  href?: string;
  onClick?: () => void;
  className?: string;
  icon?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  href, 
  onClick,
  className = '',
  icon,
  size = 'md',
  disabled = false,
}) => {
  const baseStyles = 'inline-flex items-center gap-2 font-semibold uppercase transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed tracking-wide';
  
  const sizes = {
    sm: 'px-4 py-2 text-xs rounded-md',
    md: 'px-6 py-3 text-sm rounded-md',
    lg: 'px-8 py-4 text-base rounded-md',
  };
  
  // Intentional design: sharp corners (rounded-md, not rounded-lg/xl), uppercase, orange accent strategy
  const variants = {
    primary: 'bg-secondary-500 text-black hover:bg-secondary-600 focus:outline-2 focus:outline-offset-2 focus:outline-secondary-500 active:scale-95',
    secondary: 'border-2 border-white text-white hover:border-secondary-500 hover:bg-white/5 focus:outline-2 focus:outline-secondary-500 active:scale-95',
    outline: 'border-2 border-slate-600 text-white hover:border-slate-400 hover:bg-slate-900/50 focus:outline-2 focus:outline-secondary-500 active:scale-95',
    tertiary: 'text-slate-400 hover:text-secondary-500 focus:text-secondary-500 transition-colors no-underline'
  };

  const classes = `${baseStyles} ${sizes[size]} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {icon && <span className="flex items-center">{icon}</span>}
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={classes} disabled={disabled}>
      {icon && <span className="flex items-center">{icon}</span>}
      {children}
    </button>
  );
};