import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { experiences } from '../../data/portfolio';
import { GraduationCap, Briefcase, Calendar, Wrench } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';

const Experience: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="experience" className="section border-t border-border">
      <div className="container-page">
        <p className="eyebrow mb-2">{t('experience.title')}</p>
        <h2 className="mb-10 text-3xl font-bold tracking-tight md:text-4xl">
          {t('experience.title')}
        </h2>

        <div className="space-y-6">
          {experiences.map((experience) => {
            const isEducation = experience.type === 'education';
            return (
              <Card key={experience.id}>
                <CardContent className="p-6">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-md bg-secondary text-secondary-foreground">
                        {isEducation ? (
                          <GraduationCap className="h-5 w-5" />
                        ) : (
                          <Briefcase className="h-5 w-5" />
                        )}
                      </span>
                      <div>
                        <div className="font-semibold">{experience.company}</div>
                        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                          <Calendar className="h-3.5 w-3.5" />
                          {experience.period}
                        </div>
                      </div>
                    </div>
                    <Badge variant="secondary">
                      {isEducation ? 'Educación' : 'Trabajo'}
                    </Badge>
                  </div>

                  <h3 className="mb-2 text-lg font-semibold">{experience.position}</h3>
                  <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                    {experience.description}
                  </p>

                  <div className="space-y-2">
                    <h4 className="flex items-center text-sm font-medium">
                      <Wrench className="mr-1.5 h-3.5 w-3.5" />
                      {t('experience.technologies')}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {experience.technologies.map((tech) => (
                        <Badge key={tech} variant="outline">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;