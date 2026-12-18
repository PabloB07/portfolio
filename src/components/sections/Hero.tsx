'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { MapPin, Mail, ArrowDown, Github, Linkedin } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { personalInfo } from '../../data/portfolio';
import { Button } from '../ui/button';

const MoaiModel = dynamic(() => import('../common/MoaiModel'), {
  ssr: false,
  loading: () => <div className="h-[380px] md:h-[500px] lg:h-[560px]" />,
});

const Hero: React.FC = () => {
  const { t } = useLanguage();

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="section relative">
      <div className="container-page grid items-start gap-16 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col gap-4">
          <p className="eyebrow">{t('hero.available')}</p>

          <h1 className="text-5xl font-medium tracking-tight md:text-7xl leading-[1.02]">
            {personalInfo.name}
          </h1>

          <p className="text-lg text-muted-foreground leading-relaxed">
            {t('hero.title')}
          </p>

          <p className="mt-4 max-w-xl text-muted-foreground leading-relaxed">
            {t('hero.subtitle')}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Button size="lg" onClick={() => scrollTo('projects')}>
              {t('hero.cta')}
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="/api/download-cv" download="Pablo_Blanco_Navarro_CV.pdf">
                <ArrowDown className="h-4 w-4 shrink-0" />
                {t('hero.downloadCV')}
              </a>
            </Button>
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-4">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">{personalInfo.location}</span>
            </div>
            <a
              href={`mailto:${personalInfo.email}`}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <Mail className="h-4 w-4 shrink-0" />
              <span>{personalInfo.email}</span>
            </a>
          </div>

          <div className="mt-8 flex gap-2">
            <Button variant="ghost" size="icon" asChild>
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" aria-label="Github">
                <Github className="h-5 w-5" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Linkedin">
                <Linkedin className="h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <MoaiModel />
        </div>
      </div>
    </section>
  );
};

export default Hero;
