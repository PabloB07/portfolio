import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { personalInfo } from '../../data/portfolio';
import { Button } from '../ui/button';
import { Separator } from '../ui/separator';

const Footer: React.FC = () => {
  const { tString } = useLanguage();

  const links = [
    { href: '#home', label: tString('nav.home') },
    { href: '#about', label: tString('nav.about') },
    { href: '#projects', label: tString('nav.projects') },
    { href: '#contact', label: tString('nav.contact') },
  ];

  return (
    <footer className="border-t border-border">
      <div className="container-page py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground text-sm font-bold">
              PB
            </span>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              Desarrollador especializado en crear experiencias digitales excepcionales
              con tecnologías modernas.
            </p>
          </div>

          <nav className="grid gap-2 text-sm">
            {links.map((link) => (
              <button
                key={link.href}
                onClick={() =>
                  document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' })
                }
                className="justify-self-start text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="space-y-3 text-sm">
            <p className="text-muted-foreground">{personalInfo.email}</p>
            <p className="text-muted-foreground">{personalInfo.location}</p>
            <div className="flex gap-2 pt-2">
              <Button variant="ghost" size="icon" asChild>
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <Github className="h-4 w-4" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <Linkedin className="h-4 w-4" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href={`mailto:${personalInfo.email}`} aria-label="Email">
                  <Mail className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
          <p>© 2026 Pablo Blanco Navarro. {tString('footer.rights')}.</p>
          <p>
            {tString('footer.madeWith')} <span aria-hidden>♥</span> {tString('footer.and')} Pablo Blanco Navarro
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
