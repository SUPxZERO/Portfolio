import React from 'react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="w-full py-12 border-t border-slate-900/50 mix-blend-difference relative z-10">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 uppercase tracking-widest text-xs font-mono">
        <div>
          © {currentYear} SENG SOK ANG.
        </div>
        <div className="flex gap-6">
          <a href="https://github.com/SUPxZERO" target="_blank" rel="noreferrer" className="hover:text-white transition-colors hover-target">GITHUB</a>
          <a href="mailto:sengsokang093@gmail.com" className="hover:text-white transition-colors hover-target">EMAIL</a>
          <a href="tel:+85512210235" className="hover:text-white transition-colors hover-target">PHONE</a>
        </div>
      </div>
    </footer>
  );
};