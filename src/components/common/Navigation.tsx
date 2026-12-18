import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Button } from '../ui/button';
import { cn } from '@/lib/utils';

const Navigation: React.FC = () => {
  const { currentLanguage, setLanguage, t, languages, tString } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showLanguages, setShowLanguages] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const toSentenceCase = (str: string) => {
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  const navItems = [
    { href: "/", label: toSentenceCase(tString("nav.home")) },
    { href: "#about", label: toSentenceCase(tString("nav.about")) },
    { href: "#projects", label: toSentenceCase(tString("nav.projects")) },
    { href: "#experience", label: toSentenceCase(tString("nav.experience")) },
    { href: "/minecraft", label: toSentenceCase(tString("nav.minecraft")) },
    { href: "/portfolio-services", label: toSentenceCase(tString("nav.services")) },
    { href: "#contact", label: toSentenceCase(tString("nav.contact")) },
  ];

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    if (href.startsWith('#')) {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = href;
    }
  };


  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 transition-colors',
        scrolled ? 'border-border' : 'border-transparent'
      )}
    >
      <div className="container-page flex h-16 items-center justify-between">
        <button
          onClick={() => (window.location.href = '/')}
          className="flex items-center gap-2 rounded-md px-2 py-1 text-left hover:opacity-90 transition-opacity"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground text-sm font-bold">
            P
          </span>
          <span className="text-base font-medium">
            Pablo<span className="text-primary">.</span>
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <Button
              key={item.href}
              variant="ghost"
              size="sm"
              onClick={() => handleNavClick(item.href)}
            >
              {item.label}
            </Button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowLanguages(!showLanguages)}
              aria-expanded={showLanguages}
              className="min-w-[3.25rem]"
            >
              <span aria-hidden>{currentLanguage.flag}</span>
              <span className="sr-only">{currentLanguage.name}</span>
            </Button>

            {showLanguages && (
              <div className="absolute right-0 mt-2 w-40 rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-md z-50">
                {languages.map((language) => (
                  <button
                    key={language.code}
                    onClick={() => {
                      setLanguage(language);
                      setShowLanguages(false);
                    }}
                    className={cn(
                      'flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-left text-sm transition-colors hover:bg-accent',
                      currentLanguage.code === language.code && 'bg-accent font-medium'
                    )}
                  >
                    <span aria-hidden>{language.flag}</span>
                    <span>{language.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-label="Menu"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </Button>
        </div>
      </div>

      {isOpen && (
        <nav className="md:hidden border-t border-border bg-background">
          <div className="container-page flex flex-col gap-1 py-3">
            {navItems.map((item) => (
              <Button
                key={item.href}
                variant="ghost"
                size="sm"
                className="justify-start"
                onClick={() => handleNavClick(item.href)}
              >
                {item.label}
              </Button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navigation;
