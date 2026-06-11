import { Section } from '../ui/Section'
import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'
import { experiences } from '../../data/experience'

export function Experience() {
  return (
    <Section
      id="experience"
      title="Experience"
      subtitle="My professional journey"
      variant="default"
    >
      <div className="space-y-6">
        {experiences.map((exp) => (
          <Card key={exp.id} variant="premium" className="relative p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-1">
                  {exp.role}
                </h3>
                <div className="flex flex-wrap items-center gap-2 text-primary-400">
                  <span className="font-medium text-primary-300">{exp.company}</span>
                  <span className="hidden md:inline text-slate-600">•</span>
                  <span>{exp.location}</span>
                </div>
              </div>
              <Badge variant="accent" size="md" className="w-fit self-start whitespace-nowrap">
                {exp.startDate} — {exp.endDate}
              </Badge>
            </div>
            
            <ul className="space-y-3 text-slate-300 mt-6">
              {exp.description.map((desc, i) => (
                <li key={i} className="flex items-start">
                  <span className="text-primary-500 mr-3 mt-1 flex-shrink-0">▹</span>
                  <span className="leading-relaxed">{desc}</span>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </Section>
  )
}
