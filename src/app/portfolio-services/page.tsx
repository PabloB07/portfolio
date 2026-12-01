'use client'

import Navigation from '../../components/common/Navigation'
import Footer from '../../components/common/Footer'
import { useLanguage } from '../../contexts/LanguageContext'
import {
  Gamepad2,
  Settings,
  Monitor,
  Database,
  Shield,
  Zap,
  Users,
  Check,
  Star,
} from 'lucide-react'
import { Card, CardContent } from '../../components/ui/card'
import { Button } from '../../components/ui/button'
import { Badge } from '../../components/ui/badge'
import { Separator } from '../../components/ui/separator'

const technologies = [
  { name: 'Java', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/java/java-original.svg' },
  { name: 'Paper API', icon: 'https://assets.papermc.io/brand/papermc_logo.min.svg' },
  { name: 'MySQL', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/mysql/mysql-original.svg' },
  { name: 'Redis', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/redis/redis-original.svg' },
  { name: 'Docker', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/docker/docker-original.svg' },
  { name: 'Linux', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/linux/linux-original.svg' },
  { name: 'Nginx', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/nginx/nginx-original.svg' },
]

const serviceIcons = [Settings, Monitor, Database, Shield, Zap, Users]

const services = [
  {
    titleKey: 'services.serviceItems.pluginDevelopment.title',
    descriptionKey: 'services.serviceItems.pluginDevelopment.description',
    featuresKey: 'services.serviceItems.pluginDevelopment.features',
    key: 'pluginDevelopment',
  },
  {
    titleKey: 'services.serviceItems.serverSetup.title',
    descriptionKey: 'services.serviceItems.serverSetup.description',
    featuresKey: 'services.serviceItems.serverSetup.features',
    key: 'serverSetup',
  },
  {
    titleKey: 'services.serviceItems.database.title',
    descriptionKey: 'services.serviceItems.database.description',
    featuresKey: 'services.serviceItems.database.features',
    key: 'database',
  },
  {
    titleKey: 'services.serviceItems.security.title',
    descriptionKey: 'services.serviceItems.security.description',
    featuresKey: 'services.serviceItems.security.features',
    key: 'security',
  },
  {
    titleKey: 'services.serviceItems.optimization.title',
    descriptionKey: 'services.serviceItems.optimization.description',
    featuresKey: 'services.serviceItems.optimization.features',
    key: 'optimization',
  },
  {
    titleKey: 'services.serviceItems.multiplayer.title',
    descriptionKey: 'services.serviceItems.multiplayer.description',
    featuresKey: 'services.serviceItems.multiplayer.features',
    key: 'multiplayer',
  },
]

const testimonials = [
  {
    nameKey: 'services.testimonialsItems.testimonial1.name',
    roleKey: 'services.testimonialsItems.testimonial1.role',
    contentKey: 'services.testimonialsItems.testimonial1.content',
    rating: 5,
  },
  {
    nameKey: 'services.testimonialsItems.testimonial2.name',
    roleKey: 'services.testimonialsItems.testimonial2.role',
    contentKey: 'services.testimonialsItems.testimonial2.content',
    rating: 4,
  },
]

export default function PortfolioServicesPage() {
  const { t } = useLanguage()

  const getFeatures = (key: string): string[] => {
    const features = t(key)
    return Array.isArray(features) ? features : typeof features === 'string' ? [features] : []
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      <section className="border-b border-border pt-16 md:pt-24">
        <div className="container-page pb-16 text-center">
          <Gamepad2 className="mx-auto mb-6 h-12 w-12 text-primary" />
          <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">
            {t('services.hero.title')}
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-muted-foreground">
            {t('services.hero.subtitle')}
          </p>
          <Button asChild>
            <a href="#services">{t('services.hero.cta')}</a>
          </Button>
        </div>
      </section>

      <section id="services" className="section">
        <div className="container-page">
          <h2 className="mb-3 text-3xl font-bold tracking-tight md:text-4xl">
            {t('services.title')}
          </h2>
          <p className="mb-10 max-w-2xl text-muted-foreground">{t('services.subtitle')}</p>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = serviceIcons[index % serviceIcons.length]
              return (
                <Card key={service.key}>
                  <CardContent className="p-6">
                    <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-md bg-secondary text-secondary-foreground">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mb-2 text-lg font-semibold">{t(service.titleKey)}</h3>
                    <p className="mb-4 text-sm text-muted-foreground">
                      {t(service.descriptionKey)}
                    </p>
                    <ul className="space-y-2">
                      {getFeatures(service.featuresKey).map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Check className="h-4 w-4 shrink-0 text-primary" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section border-t border-border">
        <div className="container-page">
          <h2 className="mb-3 text-3xl font-bold tracking-tight md:text-4xl">
            {t('services.technologies.title')}
          </h2>
          <p className="mb-10 max-w-2xl text-muted-foreground">
            {t('services.technologies.subtitle')}
          </p>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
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
        </div>
      </section>

      <section className="section border-t border-border">
        <div className="container-page">
          <h2 className="mb-3 text-3xl font-bold tracking-tight md:text-4xl">
            {t('services.testimonials.title')}
          </h2>
          <p className="mb-10 max-w-2xl text-muted-foreground">
            {t('services.testimonials.subtitle')}
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.nameKey}>
                <CardContent className="p-6">
                  <div className="mb-4 flex gap-0.5" aria-label={`${testimonial.rating} de 5`}>
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-warning" fill="currentColor" />
                    ))}
                  </div>
                  <p className="mb-4 text-muted-foreground">&ldquo;{t(testimonial.contentKey)}&rdquo;</p>
                  <div>
                    <p className="font-semibold">{t(testimonial.nameKey)}</p>
                    <p className="text-sm text-muted-foreground">{t(testimonial.roleKey)}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-muted/40">
        <div className="container-page py-16 text-center">
          <h2 className="mb-3 text-3xl font-bold tracking-tight md:text-4xl">
            {t('services.cta.title')}
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-muted-foreground">
            {t('services.cta.subtitle')}
          </p>
          <Button size="lg" asChild>
            <a href="/#contact">{t('services.cta.button')}</a>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  )
}