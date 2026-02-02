import React from 'react';
import { Github, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-black text-slate-400 py-16 border-t border-slate-800">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold text-white mb-2 uppercase tracking-wide">Seng Sok Ang</h3>
            <p className="text-sm text-slate-500">Full-Stack Developer & Engineer</p>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="font-semibold text-white mb-4 uppercase text-xs tracking-wider">Core Technologies</h4>
            <ul className="text-slate-400 text-sm space-y-2">
              <li>React • TypeScript • Python</li>
              <li>TailwindCSS • Vite</li>
              <li>Full-stack web development</li>
            </ul>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-white mb-4 uppercase text-xs tracking-wider">Connect</h4>
            <div className="flex gap-6">
              <a 
                href="https://github.com/SUPxZERO" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-slate-500 hover:text-secondary-500 transition-colors duration-200" 
                title="GitHub Profile" 
                aria-label="GitHub Profile"
              >
                <Github size={20} />
              </a>
              <a 
                href="mailto:sengsokang093@gmail.com" 
                className="text-slate-500 hover:text-secondary-500 transition-colors duration-200" 
                title="Send Email" 
                aria-label="Send Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8">
          <p className="text-center text-xs text-slate-600 uppercase tracking-widest">
            © {currentYear} Seng Sok Ang. Designed with intention.
          </p>
        </div>
      </div>
    </footer>
  );
};