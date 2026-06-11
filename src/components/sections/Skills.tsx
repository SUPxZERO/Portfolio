import React from 'react';
import { Section } from '../ui/Section';
import { skills } from '../../data/skills';
import { InfiniteMarquee } from '../ui/InfiniteMarquee';

export const Skills: React.FC = () => {
  const allSkills = skills.map(skill => skill.name);
  
  // Split into three lines for cool parallax effect
  const line1 = allSkills.slice(0, Math.ceil(allSkills.length / 3)).join(" — ");
  const line2 = allSkills.slice(Math.ceil(allSkills.length / 3), Math.ceil((allSkills.length * 2) / 3)).join(" — ");
  const line3 = allSkills.slice(Math.ceil((allSkills.length * 2) / 3)).join(" — ");

  return (
    <Section id="skills" title="SKILLS" className="overflow-hidden py-0 my-40">
      <div className="w-[120%] ml-[-10%] flex flex-col gap-12 rotate-[-4deg] scale-110">
        <InfiniteMarquee 
          text={line1 + " — "} 
          speed={30} 
          direction={1} 
          className="text-[6rem] md:text-[8rem] lg:text-[10rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 opacity-90 mix-blend-screen"
        />
        <InfiniteMarquee 
          text={line2 + " — "} 
          speed={25} 
          direction={-1} 
          className="text-[6rem] md:text-[8rem] lg:text-[10rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 opacity-90 mix-blend-screen"
        />
        <InfiniteMarquee 
          text={line3 + " — "} 
          speed={35} 
          direction={1} 
          outline={true}
          className="text-[6rem] md:text-[8rem] lg:text-[10rem] font-black opacity-30 mix-blend-difference"
        />
      </div>
    </Section>
  );
};