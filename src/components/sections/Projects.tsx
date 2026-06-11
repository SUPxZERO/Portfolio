import React from 'react';
import { Section } from '../ui/Section';
import { Github, ExternalLink } from 'lucide-react';
import { projects } from '../../data/projects';
import { motion } from 'framer-motion';

export const Projects: React.FC = () => {
  const featured = projects.filter(p => p.featured);

  return (
    <Section id="projects" title="Selected Works">
      <div className="flex flex-col gap-32">
        {featured.map((project, index) => {
          return (
            <div key={project.id} className="group flex flex-col lg:flex-row gap-12 lg:gap-24 items-center">
              
              {/* Massive Number */}
              <div className="hidden lg:block text-[15rem] font-bold text-slate-900 leading-none select-none mix-blend-difference w-1/4">
                0{index + 1}
              </div>

              {/* Image Side - Sticky Parallax Reveal */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.8, filter: 'blur(20px)' }}
                whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: "-20%" }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="w-full lg:w-1/2 relative overflow-hidden"
              >
                <div className="aspect-video w-full overflow-hidden hover-target">
                  <img 
                    src={project.imageUrl} 
                    alt={project.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-[1.5s] ease-[0.16,1,0.3,1]"
                  />
                </div>
              </motion.div>

              {/* Content Side */}
              <div className="w-full lg:w-1/4 flex flex-col justify-center mix-blend-difference">
                <h3 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight uppercase hover-target">
                  {project.title}
                </h3>

                <p className="text-slate-300 text-lg mb-8 leading-relaxed font-light">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-3 mb-10">
                  {project.techStack.map((tech, i) => (
                    <span key={i} className="text-sm font-mono text-slate-500 uppercase tracking-widest border border-slate-800 px-3 py-1 rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-6">
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer" className="text-white hover:text-slate-400 transition-colors flex items-center gap-2 uppercase tracking-widest text-sm hover-target">
                      Launch <ExternalLink size={16} />
                    </a>
                  )}
                  <a href={project.githubUrl} target="_blank" rel="noreferrer" className="text-white hover:text-slate-400 transition-colors flex items-center gap-2 uppercase tracking-widest text-sm hover-target">
                    Source <Github size={16} />
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
};