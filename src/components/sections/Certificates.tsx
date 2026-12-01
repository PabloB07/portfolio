import React from 'react';
import { ExternalLink } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { certificatesBase } from '../../data/portfolio';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';

const Certificates: React.FC = () => {
  const { t, tString } = useLanguage();

  return (
    <section id="certificates" className="section border-t border-border">
      <div className="container-page">
        <p className="eyebrow mb-2">{t('certificates.title')}</p>
        <h2 className="mb-3 text-3xl font-bold tracking-tight md:text-4xl">
          {t('certificates.subtitle')}
        </h2>
        <p className="mb-10 max-w-2xl text-muted-foreground">
          {t('certificates.subtitle')}
        </p>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {certificatesBase.map((cert) => (
            <Card key={cert.id} className="flex flex-col overflow-hidden">
              <div className="aspect-[16/10] overflow-hidden border-b border-border bg-muted">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cert.imageUrl}
                  alt={tString(`certificatesData.${cert.translationKey}.courseName`)}
                  className="h-full w-full object-cover"
                />
              </div>
              <CardContent className="flex flex-1 flex-col p-5">
                <h3 className="mb-3 line-clamp-2 font-semibold leading-tight">
                  {tString(`certificatesData.${cert.translationKey}.courseName`)}
                </h3>

                <dl className="mb-4 space-y-1 text-sm text-muted-foreground">
                  <div className="flex gap-2">
                    <dt className="font-medium text-foreground">{t('certificates.issuedBy')}:</dt>
                    <dd>{cert.institution}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="font-medium text-foreground">{t('certificates.completedIn')}:</dt>
                    <dd>{cert.date}</dd>
                  </div>
                </dl>

                <Button variant="outline" className="mt-auto" asChild>
                  <a href={cert.certificateUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4" />
                    {t('certificates.viewCertificate')}
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;