import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { InfiniteMarquee } from '../ui/InfiniteMarquee';

// Import local image
import profileImage from '../../assets/profileimage.jpg';

export const Hero: React.FC = () => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end start']
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={container} id="hero" className="min-h-[120vh] relative flex flex-col justify-center overflow-hidden pt-32 pb-20">
      
      {/* Background massive marquee */}
      <div className="absolute top-[15%] left-0 w-full opacity-10 pointer-events-none z-0 mix-blend-difference">
        <InfiniteMarquee text="CREATIVE DEVELOPER —" speed={15} outline={true} className="text-massive" />
      </div>

      <div className="container mx-auto px-4 z-10 relative flex flex-col items-center">
        
        {/* Parallax Profile Image with Glow */}
        <motion.div 
          style={{ y: y1, scale, opacity }}
          className="relative w-64 h-64 md:w-80 md:h-80 lg:w-[450px] lg:h-[450px] rounded-full overflow-hidden mb-[-250px] z-10 hover-target transition-all duration-700 shadow-[0_0_120px_rgba(6,182,212,0.4)] border-4 border-cyan-500/50 group"
        >
          {/* Neon inner glow */}
          <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-purple-500/20 mix-blend-overlay z-20 pointer-events-none group-hover:opacity-0 transition-opacity duration-500"></div>
          
          <img 
            src={profileImage}
            alt="Seng Sok Ang" 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://avatars.githubusercontent.com/u/101006093?v=4';
            }}
          />
        </motion.div>

        {/* Foreground Massive Typography */}
        <motion.div 
          style={{ y: y2 }}
          className="z-20 text-center pointer-events-none mt-12"
        >
          <motion.h1 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-massive m-0 p-0 hover-target text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 drop-shadow-[0_0_30px_rgba(168,85,247,0.3)]"
          >
            SENG
            <br />
            SOK ANG
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="text-xl md:text-3xl mt-8 font-light tracking-widest uppercase text-slate-200 drop-shadow-lg"
          >
            Software Engineer & Interactive Designer
          </motion.p>
        </motion.div>

      </div>
      
      {/* Bottom Marquee */}
      <div className="absolute bottom-[5%] left-0 w-full pointer-events-none z-0">
        <InfiniteMarquee text="AVAILABLE FOR WORK —" speed={25} direction={-1} className="text-6xl md:text-8xl font-bold opacity-10" />
      </div>
    </section>
  );
};