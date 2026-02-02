import React, { useState } from 'react';
import { Section } from '../ui/Section';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Github, ExternalLink } from 'lucide-react';
import { projects } from '../../data/projects';

type Category = 'web' | 'python' | 'fullstack' | 'all';

export const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('all');

  const filteredProjects = activeCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  // Split featured (true) from secondary projects
  const featured = filteredProjects.filter(p => p.featured);
  const secondary = filteredProjects.filter(p => !p.featured);

  return (
    <Section 
      id="projects" 
      title="PROJECTS" 
      subtitle="Real-world applications demonstrating problem-solving, execution, and intentional design"
      variant="featured"
    >
      {/* Category Filters - Minimal, uppercase */}
      <div className="flex flex-wrap gap-3 mb-16 justify-start">
        {(['all', 'web', 'python', 'fullstack'] as Category[]).map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-4 py-2 rounded-md font-semibold uppercase text-xs tracking-widest transition-all duration-200 ${
              activeCategory === category 
                ? 'bg-secondary-500 text-black' 
                : 'border border-slate-700 text-slate-400 hover:border-secondary-500 hover:text-secondary-500'
            }`}
          >
            {category === 'all' ? 'All' : category}
          </button>
        ))}
      </div>

      {/* Featured Projects - Staggered Layout */}
      {featured.length > 0 && (
        <div className="mb-20 space-y-12">
          {featured.map((project, index) => {
            const isEven = index % 2 === 0;
            return (
              <div 
                key={project.id} 
                className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 items-start`}
              >
                {/* Featured Project Card - Left or Right */}
                <Card 
                  featured 
                  className="flex-1 flex flex-col h-full"
                >
                  {/* Project Image */}
                  <div className="relative mb-6 rounded-md overflow-hidden h-56 bg-slate-900 border border-slate-700">
                    <img 
                      src={project.imageUrl} 
                      alt={project.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  {/* Project Info */}
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {project.title}
                  </h3>

                  <p className="text-sm text-secondary-500 font-semibold uppercase tracking-wider mb-3">
                    {project.yourRole}
                  </p>

                  <p className="text-slate-300 text-sm mb-3 leading-relaxed">
                    <span className="text-slate-500 font-medium">Problem: </span>
                    {project.problemStatement}
                  </p>

                  <p className="text-slate-300 text-sm mb-6 flex-grow leading-relaxed">
                    <span className="text-slate-500 font-medium">Outcome: </span>
                    {project.outcome}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-6 pt-6 border-t border-slate-700">
                    {project.techStack.map((tech, i) => (
                      <Badge key={i} variant="primary">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <Button 
                      variant="secondary" 
                      href={project.githubUrl} 
                      size="md"
                      icon={<Github size={16} />}
                    >
                      Code
                    </Button>
                    {project.liveUrl && (
                      <Button 
                        variant="primary" 
                        href={project.liveUrl}
                        size="md"
                        icon={<ExternalLink size={16} />}
                      >
                        Live
                      </Button>
                    )}
                  </div>
                </Card>

                {/* Offset Visual Element */}
                <div className="hidden lg:flex flex-1 items-center justify-center">
                  <div className="relative w-full h-96 bg-gradient-to-br from-slate-900 to-black rounded-lg border border-slate-800 p-8 flex items-center justify-center">
                    <div className="absolute top-4 right-4 w-12 h-12 border-2 border-secondary-500 rounded-md opacity-50"></div>
                    <p className="text-slate-500 font-mono text-sm text-center">
                      {project.category.toUpperCase()} PROJECT
                    </p>
                    <div className="absolute bottom-4 left-4 w-20 h-20 border border-secondary-500/30 rounded-lg opacity-25"></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Secondary Projects - 2-Column Grid, Reduced Visual Weight */}
      {secondary.length > 0 && (
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-widest text-slate-500 mb-8">
            Other Projects
          </h4>
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {secondary.map((project) => (
              <Card key={project.id} className="flex flex-col" variant="secondary">
                <div className="relative mb-4 rounded-md overflow-hidden h-40 bg-slate-900 border border-slate-700">
                  <img 
                    src={project.imageUrl} 
                    alt={project.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <h3 className="text-lg font-bold text-white mb-1">
                  {project.title}
                </h3>

                <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-2">
                  {project.yourRole}
                </p>

                <p className="text-slate-400 text-sm mb-4 flex-grow">
                  {project.problemStatement}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.techStack.slice(0, 3).map((tech, i) => (
                    <Badge key={i} variant="primary">
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    href={project.githubUrl}
                    size="sm"
                    icon={<Github size={14} />}
                  >
                    Code
                  </Button>
                  {project.liveUrl && (
                    <Button 
                      variant="outline" 
                      href={project.liveUrl}
                      size="sm"
                      icon={<ExternalLink size={14} />}
                    >
                      Live
                    </Button>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* CTA */}
      <div className="border-t border-slate-800 pt-12 mt-12 text-center">
        <p className="text-slate-400 mb-6">
          Interested in seeing more of my work?
        </p>
        <Button variant="secondary" href="https://github.com/SUPxZERO?tab=repositories" icon={<Github size={18} />}>
          View All Repositories
        </Button>
      </div>
    </Section>
  );
};