import React from 'react';
import { Section } from '../ui/Section';
import { motion } from 'framer-motion';

export const About: React.FC = () => {
  const text = "I AM A FULL STACK ENGINEER OBSESSED WITH BUILDING HIGH-PERFORMANCE, INTERACTIVE WEB EXPERIENCES. I BLEND CREATIVE DESIGN WITH ROBUST ARCHITECTURE.";
  const words = text.split(" ");

  return (
    <Section id="about" title="">
      <div className="flex justify-center items-center py-20 lg:py-40">
        <h2 className="text-4xl md:text-6xl lg:text-[6rem] font-black text-white leading-[1.1] tracking-tighter max-w-7xl text-center uppercase mix-blend-difference hover-target">
          {words.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0.1, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className={`inline-block mr-4 md:mr-6 lg:mr-8 ${word === "HIGH-PERFORMANCE," || word === "INTERACTIVE" || word === "CREATIVE" ? 'text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 drop-shadow-[0_0_20px_rgba(168,85,247,0.3)]' : ''}`}
            >
              {word}
            </motion.span>
          ))}
        </h2>
      </div>
    </Section>
  );
};