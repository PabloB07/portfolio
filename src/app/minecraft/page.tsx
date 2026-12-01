'use client'

import React from 'react'
import { ExternalLink } from 'lucide-react'
import Navigation from '../../components/common/Navigation'
import Footer from '../../components/common/Footer'
import { useLanguage } from '../../contexts/LanguageContext'
import { Card, CardContent } from '../../components/ui/card'
import { Button } from '../../components/ui/button'

const technologies = [
  { name: 'Java', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/java/java-original.svg' },
  { name: 'Paper', icon: 'https://assets.papermc.io/brand/papermc_logo.min.svg' },
  { name: 'MySQL', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/mysql/mysql-original.svg' },
  { name: 'Redis', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/redis/redis-original.svg' },
  { name: 'Docker', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/docker/docker-original.svg' },
]

export default function MinecraftPage() {
  const { t } = useLanguage()

  const projects = [
    {
      url: 'https://townyfaith.vercel.app/',
      name: t('minecraft.projects.townyFaith'),
    },
    {
      url: 'https://hytalechile.vercel.app/',
      name: t('minecraft.projects.hytaleChile'),
    },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      <main className="section">
        <div className="container-page">
          <p className="eyebrow mb-2">Minecraft</p>
          <h1 className="mb-3 text-3xl font-bold tracking-tight md:text-4xl">
            {t('minecraft.title')}
          </h1>
          <p className="mb-12 max-w-2xl text-muted-foreground">{t('minecraft.description')}</p>

          <h2 className="mb-6 text-xl font-semibold">{t('minecraft.technologies')}</h2>
          <div className="mb-16 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
            {technologies.map((tech) => (
              <Card key={tech.name} className="hover:border-primary/50 transition-colors">
                <CardContent className="flex flex-col items-center p-4 text-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={tech.icon}
                    alt={tech.name}
                    className="mb-2 h-10 w-auto object-contain"
                    onError={(e) => {
                      ;(e.target as HTMLImageElement).style.display = 'none'
                    }}
                  />
                  <span className="text-sm text-muted-foreground">{tech.name}</span>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <Card key={project.url} className="transition-colors hover:border-primary/50">
                <CardContent className="flex flex-col gap-4 p-6">
                  <div>
                    <h3 className="mb-1 text-xl font-semibold">{project.name}</h3>
                    <p className="break-all text-sm text-muted-foreground">{project.url}</p>
                  </div>
                  <Button className="mt-auto self-start" variant="outline" asChild>
                    <a href={project.url} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4" />
                      {t('minecraft.projects.visit')}
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}