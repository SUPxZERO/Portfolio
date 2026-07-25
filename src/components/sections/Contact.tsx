import React from 'react';
import { Section } from '../ui/Section';
import { Mail, Github, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

export const Contact: React.FC = () => {
  return (
    <Section id="contact" title="CONNECT">
      <div className="flex flex-col items-center justify-center py-20 lg:py-40 relative z-10">
        
        <motion.h2 
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-6xl md:text-8xl lg:text-[10rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 uppercase tracking-tighter hover-target mb-24 mix-blend-screen text-center leading-none drop-shadow-[0_0_40px_rgba(168,85,247,0.3)]"
        >
          LET'S TALK
        </motion.h2>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-center w-full justify-center">
          
          <motion.a 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            href="mailto:sengsokang093@gmail.com"
            className="group flex flex-col items-center hover-target"
          >
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border border-cyan-500/50 flex items-center justify-center bg-cyan-500/10 mb-6 group-hover:bg-cyan-500/30 group-hover:scale-110 transition-all duration-300 shadow-[0_0_40px_rgba(6,182,212,0.3)]">
              <Mail className="text-cyan-400 w-10 h-10 md:w-12 md:h-12" />
            </div>
            <span className="text-xl md:text-2xl font-mono text-cyan-100 group-hover:text-white transition-colors">sengsokang093@gmail.com</span>
          </motion.a>

          <motion.a 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            href="https://github.com/SUPxZERO"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center hover-target"
          >
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border border-purple-500/50 flex items-center justify-center bg-purple-500/10 mb-6 group-hover:bg-purple-500/30 group-hover:scale-110 transition-all duration-300 shadow-[0_0_40px_rgba(168,85,247,0.3)]">
              <Github className="text-purple-400 w-10 h-10 md:w-12 md:h-12" />
            </div>
            <span className="text-xl md:text-2xl font-mono text-purple-100 group-hover:text-white transition-colors">SUPxZERO</span>
          </motion.a>

          <motion.a 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.6 }}
            href="tel:+85512210235"
            className="group flex flex-col items-center hover-target"
          >
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border border-pink-500/50 flex items-center justify-center bg-pink-500/10 mb-6 group-hover:bg-pink-500/30 group-hover:scale-110 transition-all duration-300 shadow-[0_0_40px_rgba(236,72,153,0.3)]">
              <Phone className="text-pink-400 w-10 h-10 md:w-12 md:h-12" />
            </div>
            <span className="text-xl md:text-2xl font-mono text-pink-100 group-hover:text-white transition-colors">+855 12 210 235</span>
          </motion.a>

        </div>
      </div>
    </Section>
  );
};