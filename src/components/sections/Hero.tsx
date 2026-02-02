import React from 'react';
import { Github, Mail, ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-between bg-black pt-20 pb-20 overflow-hidden">
      <div className="container mx-auto px-4 flex items-center justify-between gap-12">
        {/* Left Content - Asymmetric */}
        <div className="flex-1 max-w-2xl">
          {/* Nameplate */}
          <div className="mb-8 animate-slide-left">
            <p className="text-sm font-mono text-slate-500 uppercase tracking-widest mb-4">
              Seng Sok Ang
            </p>
          </div>

          {/* Main Headline with Orange Accent */}
          <div className="mb-8 animate-slide-left-delay-1">
            <h1 className="text-6xl md:text-7xl font-bold text-white leading-tight tracking-tight mb-4">
              I build{' '}
              <span className="text-secondary-500">web</span> applications
              <br />
              that <span className="text-secondary-500">work</span>.
            </h1>
          </div>

          {/* Subtitle - Slate gray, descriptive */}
          <p className="text-lg md:text-xl text-slate-400 mb-12 leading-relaxed max-w-xl animate-fade-in-delay-2">
            2+ years shipping production React & Python. Shipped NKH WebApp, TechAdvisor, and Myboo. Focused on clean code, real results, and user experience.
          </p>

          {/* CTA Buttons - Asymmetric Layout */}
          <div className="flex flex-col gap-4 animate-fade-in-delay-3">
            <a 
              href="#projects" 
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary-500 text-black font-semibold rounded-lg hover:bg-secondary-600 transition-all duration-200 group w-fit"
            >
              View My Work
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <div className="flex gap-3">
              <a 
                href="https://github.com/SUPxZERO" 
                className="inline-flex items-center px-6 py-3 border-2 border-white text-white font-medium rounded-lg hover:bg-white/5 hover:border-secondary-500 transition-all duration-200"
              >
                GitHub
              </a>
              <a 
                href="mailto:sengsokang093@gmail.com" 
                className="inline-flex items-center px-6 py-3 border-2 border-white text-white font-medium rounded-lg hover:bg-white/5 hover:border-secondary-500 transition-all duration-200"
              >
                Email
              </a>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex gap-6 mt-12 text-slate-400 animate-fade-in-delay-4">
            <a 
              href="https://github.com/SUPxZERO" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-secondary-500 transition-colors duration-200" 
              title="GitHub Profile" 
              aria-label="GitHub Profile"
            >
              <Github size={24} />
            </a>
            <a 
              href="mailto:sengsokang093@gmail.com" 
              className="hover:text-secondary-500 transition-colors duration-200" 
              title="Send Email" 
              aria-label="Send Email"
            >
              <Mail size={24} />
            </a>
          </div>
        </div>

        {/* Right Visual Element - Offset Grid Pattern */}
        <div className="hidden lg:flex flex-1 items-center justify-end">
          <div className="relative w-96 h-96 animate-scale-up-delay-1">
            {/* Large visual block with accent */}
            <div className="absolute inset-0 bg-slate-900 border-2 border-slate-700 rounded-2xl overflow-hidden">
              {/* Accent accent corner */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-secondary-500/10 border-l-2 border-b-2 border-secondary-500 rounded-bl-2xl"></div>
              
              {/* Code-like pattern for tech credibility */}
              <div className="p-8 font-mono text-sm text-slate-500 space-y-4 pt-16">
                <div className="text-slate-400">{'> react + typescript'}</div>
                <div className="text-secondary-500">{'✓ Production Ready'}</div>
                <div className="text-slate-400">{'> python backend'}</div>
                <div className="text-secondary-500">{'✓ Shipped 3x'}</div>
                <div className="text-slate-400">{'> full-stack'}</div>
                <div className="text-secondary-500">{'✓ Real Projects'}</div>
              </div>
            </div>

            {/* Subtle glow effect */}
            <div className="absolute -inset-2 bg-secondary-500/5 rounded-3xl blur-3xl -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};