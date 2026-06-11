import React from 'react';
import { Section } from '../ui/Section';
import { experiences } from '../../data/experience';
import { motion } from 'framer-motion';

export const Experience: React.FC = () => {
  return (
    <Section id="experience" title="EXPERIENCE">
      <div className="relative mt-20 lg:mt-40">
        {/* The drawing line */}
        <motion.div 
          initial={{ height: 0 }}
          whileInView={{ height: '100%' }}
          viewport={{ once: true }}
          transition={{ duration: 2, ease: "circOut" }}
          className="absolute left-0 lg:left-1/2 top-0 w-1 bg-gradient-to-b from-cyan-500 via-purple-500 to-pink-500 z-0 origin-top opacity-50"
        />

        <div className="flex flex-col gap-24 relative z-10">
          {experiences.map((exp, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20%" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className={`flex flex-col lg:flex-row w-full ${isEven ? 'lg:flex-row-reverse' : ''}`}
              >
                <div className="hidden lg:block lg:w-1/2" />
                <div className={`lg:w-1/2 ${isEven ? 'lg:pr-24 text-left lg:text-right' : 'lg:pl-24 text-left'} pl-12 relative`}>
                  
                  {/* Glowing Node */}
                  <motion.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className={`absolute top-2 ${isEven ? 'left-[-4.5px] lg:right-[-8px] lg:left-auto' : 'left-[-4.5px] lg:left-[-8px]'} w-5 h-5 rounded-full bg-cyan-400 shadow-[0_0_30px_rgba(6,182,212,1)] z-20`} 
                  />

                  <h3 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter mb-2 hover-target mix-blend-difference">{exp.role}</h3>
                  <h4 className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 mb-4">{exp.company}</h4>
                  
                  <div className="text-cyan-400 font-mono text-sm tracking-widest mb-8 uppercase bg-cyan-500/10 inline-block px-4 py-2 rounded-full border border-cyan-500/20">
                    {exp.startDate} - {exp.endDate}
                  </div>

                  <ul className={`space-y-4 text-slate-300 text-xl font-light leading-relaxed max-w-2xl ${isEven ? 'lg:ml-auto lg:text-right' : ''}`}>
                    {exp.description.map((item, i) => (
                      <li key={i} className="opacity-80 hover:opacity-100 transition-opacity">
                        {item}
                      </li>
                    ))}
                  </ul>

                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
};
