import React from 'react';
import { Github, Mail, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-between pt-20 pb-20 relative overflow-hidden">
      <div className="container mx-auto px-4 flex flex-col-reverse lg:flex-row items-center justify-between gap-12 relative z-10">
        
        {/* Left Content */}
        <div className="flex-1 max-w-2xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mb-6"
          >
            <span className="px-4 py-2 rounded-full border border-slate-800 bg-slate-900/50 text-sm font-medium text-slate-300 backdrop-blur-md">
              Available for new opportunities
            </span>
          </motion.div>

          <div className="mb-8">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, type: 'spring', damping: 20 }}
              className="text-6xl md:text-8xl font-extrabold text-white leading-tight tracking-tighter mb-6"
            >
              Building the{' '}
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400">
                Future Web.
              </span>
            </motion.h1>
          </div>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-xl text-slate-400 mb-10 leading-relaxed max-w-xl font-light"
          >
            I'm <strong className="text-white font-medium">Seng Sok Ang</strong>, a Full-stack Developer focused on creating scalable, elegant web applications that deliver exceptional user experiences.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#projects" 
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-slate-200 transition-colors duration-200 w-fit shadow-[0_0_40px_rgba(255,255,255,0.2)]"
            >
              View Projects
              <ArrowRight size={18} />
            </motion.a>
            <div className="flex gap-4">
              <motion.a 
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
                whileTap={{ scale: 0.95 }}
                href="https://github.com/SUPxZERO" 
                className="inline-flex items-center justify-center w-14 h-14 rounded-full border border-slate-800 bg-slate-900/50 text-white transition-colors"
              >
                <Github size={22} />
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
                whileTap={{ scale: 0.95 }}
                href="mailto:sengsokang093@gmail.com" 
                className="inline-flex items-center justify-center w-14 h-14 rounded-full border border-slate-800 bg-slate-900/50 text-white transition-colors"
              >
                <Mail size={22} />
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Right Visual Element - Profile Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1, delay: 0.2, type: "spring" }}
          className="lg:flex-1 flex justify-center lg:justify-end w-full"
        >
          <div className="relative w-72 h-72 md:w-96 md:h-96 mt-12 lg:mt-0">
            {/* Glow effect behind image */}
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/30 to-cyan-500/30 rounded-full blur-[80px] -z-10 animate-pulse"></div>
            
            {/* Image Container */}
            <div className="w-full h-full rounded-[2rem] overflow-hidden border border-slate-800/60 p-2 bg-slate-900/30 backdrop-blur-xl shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
              <img 
                src="/assets/photo_2026-02-24_20-29-17.jpg" 
                alt="Seng Sok Ang" 
                className="w-full h-full object-cover rounded-xl"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://avatars.githubusercontent.com/u/101006093?v=4';
                }}
              />
            </div>
            
            {/* Floating Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="absolute -bottom-6 -left-6 bg-slate-900 border border-slate-700 px-6 py-4 rounded-2xl shadow-xl flex items-center gap-3 backdrop-blur-md"
            >
              <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-sm font-medium text-slate-200">Open to Work</span>
            </motion.div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};