import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { getLocalizedProjects } from '../../data/portfolio';
import { ExternalLink, Github, FileText } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '../ui/dialog';
import type { Project } from '../../types';

const filters = [
  { key: 'all', labelKey: 'projects.filters.all' },
  { key: 'featured', labelKey: 'projects.filters.featured' },
  { key: 'ruby-gems', labelKey: 'projects.filters.rubyGems' },
  { key: 'web-apps', labelKey: 'projects.filters.webApps' },
  { key: 'wordpress', labelKey: 'projects.filters.wordpress' },
  { key: 'minecraft', labelKey: 'projects.filters.minecraft' },
] as const;

const statusLabel = (status: Project['status']) =>
  status === 'completed' ? 'Completado' : 'En desarrollo';

const Projects: React.FC = () => {
  const { tString } = useLanguage();
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [projectsList, setProjectsList] = useState<Project[]>(
    getLocalizedProjects(tString)
  );

  useEffect(() => {
    setProjectsList(getLocalizedProjects(tString));
  }, [tString]);

  useEffect(() => {
    const handleProjectsUpdate = (event: CustomEvent) => {
      setProjectsList(event.detail);
    };
    window.addEventListener('projectsUpdated', handleProjectsUpdate as EventListener);
    return () => {
      window.removeEventListener('projectsUpdated', handleProjectsUpdate as EventListener);
    };
  }, []);

  const filteredProjects = projectsList.filter((project) => {
    if (!project.published) return false;
    if (filter === 'all') return true;
    if (filter === 'featured') return project.featured;
    if (filter === 'ruby-gems') return project.category === 'ruby-gem';
    if (filter === 'web-apps') return project.category === 'web-application';
    if (filter === 'wordpress') return project.category === 'wordpress-plugin';
    if (filter === 'minecraft') return project.category === 'minecraft-plugin';
    return true;
  });

  const selected = projectsList.find((p) => p.id === selectedProject);

  return (
    <section id="projects" className="section border-t border-border">
      <div className="container-page">
        <p className="eyebrow mb-2">{tString('projects.title')}</p>
        <h2 className="mb-6 text-3xl font-bold tracking-tight md:text-4xl">
          {tString('projects.subtitle')}
        </h2>

        <div className="mb-8 flex flex-wrap gap-2">
          {filters.map((f) => (
            <Button
              key={f.key}
              size="sm"
              variant={filter === f.key ? 'default' : 'outline'}
              onClick={() => setFilter(f.key)}
            >
              {tString(f.labelKey)}
            </Button>
          ))}
        </div>

        {filteredProjects.length === 0 ? (
          <div className="py-16 text-center">
            <h3 className="mb-2 text-xl font-semibold">
              {tString('projects.emptyState')}
            </h3>
            <p className="text-muted-foreground">{tString('projects.emptyStateDesc')}</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <Card
                key={project.id}
                className="group flex h-full flex-col overflow-hidden transition-colors hover:border-primary/50"
              >
                <div className="aspect-[16/9] overflow-hidden border-b border-border bg-muted">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <CardContent className="flex flex-1 flex-col p-5">
                  <div className="mb-2 flex items-start justify-between gap-2">
                    <h3 className="font-semibold leading-tight">{project.title}</h3>
                    {project.isNew && (
                      <Badge className="shrink-0">{tString('projects.new')}</Badge>
                    )}
                  </div>

                  <p className="mb-4 line-clamp-2 text-sm text-muted-foreground">
                    {project.description}
                  </p>

                  <div className="mb-4 flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <Badge key={tech} variant="secondary" className="font-normal">
                        {tech}
                      </Badge>
                    ))}
                    {project.technologies.length > 3 && (
                      <Badge variant="outline" className="font-normal">
                        +{project.technologies.length - 3}
                      </Badge>
                    )}
                  </div>

                  <div className="mt-auto flex items-center justify-between border-t border-border pt-4">
                    <Button
                      variant="link"
                      size="sm"
                      className="h-auto p-0"
                      onClick={() => setSelectedProject(project.id)}
                    >
                      Ver detalles
                    </Button>
                    <div className="flex gap-1">
                      {project.demo && (
                        <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Ver demo"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        </Button>
                      )}
                      {project.github && (
                        <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Ver código"
                          >
                            <Github className="h-4 w-4" />
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      <Dialog
        open={selectedProject !== null}
        onOpenChange={(open) => !open && setSelectedProject(null)}
      >
        {selected && (
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{selected.title}</DialogTitle>
              <DialogDescription>{selected.description}</DialogDescription>
            </DialogHeader>

            <div className="max-h-[60vh] overflow-y-auto">
              {selected.fullDescription && (
                <p className="mb-6 text-sm text-muted-foreground">
                  {selected.fullDescription}
                </p>
              )}

              <h4 className="mb-3 text-sm font-semibold">
                {tString('projects.technologies')}
              </h4>
              <div className="mb-6 flex flex-wrap gap-2">
                {selected.technologies.map((tech) => (
                  <Badge key={tech} variant="secondary" className="font-normal">
                    {tech}
                  </Badge>
                ))}
              </div>

              {selected.status && (
                <Badge
                  variant={selected.status === 'completed' ? 'success' : 'warning'}
                  className="mb-6"
                >
                  {statusLabel(selected.status)}
                </Badge>
              )}

              <div className="flex flex-wrap gap-3">
                {selected.demo && (
                  <Button asChild>
                    <a href={selected.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4" />
                      {tString('projects.liveDemo')}
                    </a>
                  </Button>
                )}
                {selected.docs && (
                  <Button variant="outline" asChild>
                    <a href={selected.docs} target="_blank" rel="noopener noreferrer">
                      <FileText className="h-4 w-4" />
                      {tString('projects.docs')}
                    </a>
                  </Button>
                )}
                {selected.github && (
                  <Button variant="outline" asChild>
                    <a href={selected.github} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4" />
                      {tString('projects.sourceCode')}
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
};

export default Projects;