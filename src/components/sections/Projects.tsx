import React, { useState } from 'react';
import { Section } from '../ui/Section';
import { Card } from '../ui/Card';
import { Github, ExternalLink, ArrowRight } from 'lucide-react';
import { projects } from '../../data/projects';
import { motion, AnimatePresence } from 'framer-motion';

type Category = 'web' | 'python' | 'fullstack' | 'mobile' | 'all';

export const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('all');

  const filteredProjects = activeCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  const featured = filteredProjects.filter(p => p.featured);
  const secondary = filteredProjects.filter(p => !p.featured);

  const categories: Category[] = ['all', 'web', 'mobile', 'fullstack', 'python'];

  return (
    <Section 
      id="projects" 
      title="Featured Work" 
      subtitle="A selection of high-impact applications demonstrating end-to-end development capabilities."
      variant="featured"
    >
      {/* Category Filters */}
      <div className="flex flex-wrap gap-3 mb-16 justify-start">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-6 py-2.5 rounded-full font-medium text-sm transition-all duration-300 ${
              activeCategory === category 
                ? 'bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.3)]' 
                : 'bg-slate-900/50 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-600'
            }`}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </div>

      {/* Featured Projects */}
      <AnimatePresence mode="popLayout">
        {featured.length > 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mb-24 space-y-16"
          >
            {featured.map((project, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div 
                  key={project.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7, type: "spring", bounce: 0.3 }}
                  className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-0 items-stretch bg-slate-900/20 border border-slate-800 rounded-3xl overflow-hidden hover:border-slate-700 transition-colors duration-500`}
                >
                  {/* Image Side */}
                  <div className="w-full lg:w-1/2 h-72 lg:h-auto min-h-[400px] relative overflow-hidden group">
                    <div className="absolute inset-0 bg-blue-500/10 mix-blend-overlay group-hover:opacity-0 transition-opacity duration-500 z-10" />
                    <img 
                      src={project.imageUrl} 
                      alt={project.title}
                      className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  </div>

                  {/* Content Side */}
                  <div className="w-full lg:w-1/2 p-8 lg:p-12 xl:p-16 flex flex-col justify-center glass-card border-none rounded-none">
                    <p className="text-blue-400 font-mono text-sm tracking-widest uppercase mb-3">
                      {project.category} Project
                    </p>
                    
                    <h3 className="text-3xl lg:text-4xl font-bold text-white mb-6 tracking-tight">
                      {project.title}
                    </h3>

                    <p className="text-slate-300 mb-8 leading-relaxed text-lg font-light">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-10">
                      {project.techStack.map((tech, i) => (
                        <span key={i} className="px-3 py-1 rounded-full text-xs font-medium bg-slate-800/50 border border-slate-700 text-slate-300">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-4 mt-auto">
                      {project.liveUrl && (
                        <a 
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-medium rounded-full hover:bg-slate-200 transition-colors"
                        >
                          Visit Site <ExternalLink size={16} />
                        </a>
                      )}
                      <a 
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 border border-slate-700 text-white font-medium rounded-full hover:bg-slate-800 transition-colors"
                      >
                        Source <Github size={16} />
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Secondary Projects Grid */}
      {secondary.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-6 mb-10">
            <h4 className="text-2xl font-bold text-white">Other Explorations</h4>
            <div className="flex-1 h-px bg-slate-800"></div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {secondary.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="h-full flex flex-col p-6 group hover:border-slate-600">
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-slate-400 group-hover:text-white group-hover:bg-blue-500/20 transition-colors">
                      <Github size={24} />
                    </div>
                    {project.liveUrl && (
                      <a href={project.liveUrl} className="text-slate-500 hover:text-white transition-colors">
                        <ExternalLink size={20} />
                      </a>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-slate-400 text-sm mb-6 flex-grow leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.techStack.slice(0, 3).map((tech, i) => (
                      <span key={i} className="text-xs font-mono text-slate-500">
                        {tech}
                      </span>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* CTA */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-24 text-center"
      >
        <a 
          href="https://github.com/SUPxZERO?tab=repositories" 
          className="inline-flex items-center gap-2 text-slate-400 hover:text-white font-medium transition-colors group"
        >
          View full archive on GitHub 
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </a>
      </motion.div>
    </Section>
  );
};