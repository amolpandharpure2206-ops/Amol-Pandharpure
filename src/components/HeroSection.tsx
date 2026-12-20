import { useState } from 'react';
import { BadgeCheck, Mail } from 'lucide-react';
import { PORTRAIT_URL, PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  onGetInTouch: () => void;
}

export function HeroSection({ onGetInTouch }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section className="max-w-6xl mx-auto px-gutter-md md:px-page-margin pt-12 pb-16 md:pt-20 md:pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-8 flex flex-col items-start gap-gutter-lg">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md">
            <BadgeCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{PROFILE.credentialLine}</span>
          </span>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
            {PROFILE.heroHeadline}
          </h1>

          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
            {PROFILE.heroLead}
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <button
              type="button"
              onClick={onGetInTouch}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
            >
              <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Get in Touch</span>
            </button>

            <a
              href="#engagements"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              Explore Delivery Impact
            </a>
          </div>
        </div>

        <div className="lg:col-span-4">
          <figure className="rounded bg-light-surface-container-lowest border border-light-outline-variant p-gutter-sm">
            {imageError ? (
              <div
                className="w-full aspect-square rounded-sm bg-gradient-to-br from-light-surface-container-low via-light-surface-container to-light-surface-variant flex flex-col items-center justify-center p-6 text-center gap-3"
                role="img"
                aria-label={`Portrait placeholder for ${PROFILE.name}, ${PROFILE.role}`}
              >
                <span className="inline-flex items-center justify-center w-20 h-20 rounded bg-light-primary text-light-on-primary font-headline text-display-md">
                  {PROFILE.monogram}
                </span>
                <div className="flex flex-col gap-0.5">
                  <span className="font-headline text-headline-md text-light-on-surface">{PROFILE.name}</span>
                  <span className="font-mono text-label-sm text-light-on-surface-variant">{PROFILE.role}</span>
                </div>
              </div>
            ) : (
              <img
                src={PORTRAIT_URL}
                alt={`Portrait of ${PROFILE.name}, ${PROFILE.role}`}
                onError={() => setImageError(true)}
                className="w-full aspect-square object-cover object-top rounded-sm bg-light-surface-container-low"
              />
            )}
            <figcaption className="pt-gutter-md pb-gutter-xs px-gutter-xs flex flex-col gap-gutter-xs">
              <span className="font-mono text-label-sm text-light-secondary uppercase">
                {PROFILE.portraitLocation}
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                {PROFILE.portraitCaption}
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
