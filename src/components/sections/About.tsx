import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Rocket, Lightbulb, Settings, Laptop, Smile, Globe } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';

const technologies = [
  { name: 'Ruby', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/ruby/ruby-original.svg' },
  { name: 'Ruby on Rails', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/rails/rails-original-wordmark.svg' },
  { name: 'Java', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/java/java-original.svg' },
  { name: 'Next.js', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/nextjs/nextjs-original.svg' },
  { name: 'TypeScript', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg' },
  { name: 'PostgreSQL', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/postgresql/postgresql-original.svg' },
  { name: 'Supabase', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/supabase/supabase-original.svg' },
  { name: 'Tailwind CSS', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/tailwindcss/tailwindcss-original.svg' },
  { name: 'Git', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/git/git-original.svg' },
  { name: 'Docker', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/docker/docker-original.svg' },
];

const About: React.FC = () => {
  const { t, tString } = useLanguage();

  const highlights = [
    { icon: Rocket, title: tString('about.fastDelivery'), desc: tString('about.fastDeliveryDesc') },
    { icon: Lightbulb, title: tString('about.innovativeSolutions'), desc: tString('about.innovativeSolutionsDesc') },
  ];

  const stats = [
    { icon: Settings, value: '5+', label: 'Años de experiencia' },
    { icon: Laptop, value: '20+', label: 'Proyectos completados' },
    { icon: Smile, value: '15+', label: 'Clientes satisfechos' },
    { icon: Globe, value: '4', label: 'Idiomas' },
  ];

  return (
    <section id="about" className="section border-t border-border">
      <div className="container-page">
        <p className="eyebrow mb-2">{t('about.title')}</p>
        <h2 className="mb-8 text-3xl font-bold tracking-tight md:text-4xl">
          {t('about.whyWorkWithMe')}
        </h2>

        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-4 text-muted-foreground">
            <p>{t('about.description')}</p>
            <p>{t('about.additionalText')}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {highlights.map((item) => (
              <Card key={item.title}>
                <CardContent className="p-5">
                  <item.icon className="mb-3 h-6 w-6 text-primary" />
                  <h3 className="mb-1 font-semibold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Separator className="my-12" />

        <h3 className="mb-6 text-xl font-semibold">{t('about.technologies')}</h3>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {technologies.map((tech) => (
            <Card key={tech.name} className="hover:border-primary/50 transition-colors">
              <CardContent className="flex flex-col items-center justify-center p-4 text-center">
                <div className="mb-2 flex h-12 items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={tech.icon}
                    alt={tech.name}
                    className="h-10 w-auto object-contain"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                </div>
                <span className="text-sm font-medium text-muted-foreground">{tech.name}</span>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.label}>
              <CardContent className="p-6 text-center">
                <stat.icon className="mx-auto mb-3 h-6 w-6 text-primary" />
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;