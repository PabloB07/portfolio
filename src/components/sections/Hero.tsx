'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { MapPin, Mail, ArrowDown } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { personalInfo } from '../../data/portfolio';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';

const MoaiModel = dynamic(() => import('../common/MoaiModel'), {
  ssr: false,
  loading: () => <div className="h-[380px] md:h-[500px] lg:h-[560px]" />,
});

const Hero: React.FC = () => {
  const { t } = useLanguage();

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="section">
      <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
        <div>
          <Badge variant="secondary" className="mb-5 gap-2 normal-case">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />
            {t('hero.available')}
          </Badge>

          <p className="mb-3 text-lg text-muted-foreground">{t('hero.greeting')}</p>

          <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
            {personalInfo.name}
          </h1>

          <p className="mt-4 text-lg font-medium text-foreground">
            {t('hero.title')}
          </p>

          <p className="mt-4 max-w-xl text-muted-foreground">{t('hero.subtitle')}</p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Badge variant="outline" className="gap-1.5 font-normal">
              <MapPin className="h-3.5 w-3.5" />
              {personalInfo.location}
            </Badge>
            <a href={`mailto:${personalInfo.email}`} className="inline-flex">
              <Badge variant="outline" className="gap-1.5 font-normal hover:bg-accent">
                <Mail className="h-3.5 w-3.5" />
                {personalInfo.email}
              </Badge>
            </a>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button size="lg" onClick={() => scrollTo('projects')}>
              {t('hero.cta')}
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="/api/download-cv" download="Pablo_Blanco_Navarro_CV.pdf">
                <ArrowDown className="h-4 w-4" />
                {t('hero.downloadCV')}
              </a>
            </Button>
          </div>

          <div className="mt-6 flex gap-2">
            <Button variant="ghost" size="icon" asChild>
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                </svg>
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5 2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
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