import React from 'react';
import { Section } from '../ui/Section';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { skills, skillCategories } from '../../data/skills';
import { motion } from 'framer-motion';

export const Skills: React.FC = () => {
  return (
    <Section id="skills" title="SKILLS" className="py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {(Object.keys(skillCategories) as Array<keyof typeof skillCategories>).map((category, idx) => {
          const categorySkills = skills.filter(skill => skill.category === category);
          
          return (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card variant="secondary" className="h-full">
                <h3 className="text-2xl font-bold mb-6 text-primary-400 capitalize">
                  {skillCategories[category]}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {categorySkills.map(skill => (
                    <Badge key={skill.name} variant="secondary" size="md" className="flex items-center gap-2">
                      {skill.icon && <span className="text-lg">{skill.icon}</span>}
                      <span>{skill.name}</span>
                      {skill.level && (
                        <span className="opacity-70 text-xs ml-1 font-normal">
                          ({skill.level})
                        </span>
                      )}
                    </Badge>
                  ))}
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
};