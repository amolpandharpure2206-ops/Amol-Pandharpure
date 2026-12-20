import { ArrowUpRight, FileDown } from 'lucide-react';
import {
  DOMAIN_FILTERS,
  ENGAGEMENTS,
  RESUME_PDF_URL,
  type Engagement,
  type EngagementDomain,
} from '../data/portfolioData';

interface EngagementsSectionProps {
  selectedDomain: EngagementDomain;
  onDomainChange: (domain: EngagementDomain) => void;
  onSelectEngagement: (engagement: Engagement) => void;
}

export function EngagementsSection({
  selectedDomain,
  onDomainChange,
  onSelectEngagement,
}: EngagementsSectionProps) {
  const isAll = selectedDomain === 'all';
  const featuredEngagements = ENGAGEMENTS.filter((item) => item.featured);
  const timelineEngagements = ENGAGEMENTS.filter((item) => !item.featured);
  const filteredEngagements = isAll
    ? ENGAGEMENTS
    : ENGAGEMENTS.filter((item) => item.domain === selectedDomain);

  return (
    <section
      id="engagements"
      className="max-w-6xl mx-auto px-gutter-md md:px-page-margin py-section md:py-section-lg"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg mb-10">
        <div className="flex flex-col gap-gutter-sm">
          <span className="font-mono text-label-sm text-light-secondary uppercase">
            Track Record · 2006 – 2026
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Selected Delivery Engagements
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-sm">
          <div
            className="flex flex-wrap items-center gap-gutter-sm"
            role="group"
            aria-label="Filter engagements by domain"
          >
            {DOMAIN_FILTERS.map((filter) => {
              const isActive = selectedDomain === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onDomainChange(filter.id)}
                  className={`inline-flex items-center px-3 py-1.5 rounded-full font-label text-label-md whitespace-nowrap transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer ${
                    isActive
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-high'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {isAll ? (
        <div className="flex flex-col gap-12">
          {/* Featured 3 Flagship Program Leadership Cards (Stitch Layout) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {featuredEngagements.map((engagement) => (
              <EngagementCard
                key={engagement.id}
                engagement={engagement}
                onSelect={onSelectEngagement}
              />
            ))}
          </div>

          {/* Complete Career Timeline (All Remaining Resume Roles) */}
          <div className="flex flex-col gap-6 pt-8 border-t border-light-outline-variant">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-label-sm text-light-secondary uppercase">
                  Full Career History
                </span>
                <h3 className="font-headline text-headline-md text-light-on-surface">
                  Earlier Leadership &amp; Engineering Roles
                </h3>
              </div>

              <a
                href={RESUME_PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-label text-label-md text-light-primary hover:text-light-primary-container transition-colors duration-state-change whitespace-nowrap shrink-0"
              >
                <FileDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Download Full Resume (PDF)</span>
              </a>
            </div>

            <div className="divide-y divide-light-outline-variant border-y border-light-outline-variant bg-light-surface-container-lowest rounded">
              {timelineEngagements.map((engagement) => (
                <button
                  key={engagement.id}
                  type="button"
                  onClick={() => onSelectEngagement(engagement)}
                  className="group w-full text-left px-gutter-lg py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start md:items-center hover:bg-light-surface-container-low/60 transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-light-primary cursor-pointer"
                >
                  <div className="md:col-span-3 flex flex-col gap-0.5">
                    <span className="font-mono text-label-sm text-light-secondary uppercase tabular-nums">
                      {engagement.period}
                    </span>
                    <span className="font-mono text-label-sm text-light-on-surface-variant">
                      {engagement.location}
                    </span>
                  </div>

                  <div className="md:col-span-8 flex flex-col gap-1 min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <span className="font-headline text-title-lg text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">
                        {engagement.roleTitle}
                      </span>
                      <span className="text-light-outline" aria-hidden="true">·</span>
                      <span className="font-body text-title-md text-light-on-surface-variant">
                        {engagement.organization}
                      </span>
                      {engagement.client !== 'Enterprise Applications' && (
                        <>
                          <span className="text-light-outline" aria-hidden="true">·</span>
                          <span className="font-body text-body-sm text-light-on-surface-variant">
                            Client: {engagement.client}
                          </span>
                        </>
                      )}
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                      {engagement.summary}
                    </p>
                  </div>

                  <div className="md:col-span-1 flex md:justify-end">
                    <ArrowUpRight
                      className="w-4 h-4 text-light-primary transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div
          className={`grid grid-cols-1 gap-gutter-lg items-stretch ${
            filteredEngagements.length === 1
              ? 'lg:grid-cols-1 max-w-xl'
              : filteredEngagements.length === 2
                ? 'lg:grid-cols-2'
                : 'lg:grid-cols-3'
          }`}
        >
          {filteredEngagements.map((engagement) => (
            <EngagementCard
              key={engagement.id}
              engagement={engagement}
              onSelect={onSelectEngagement}
            />
          ))}
        </div>
      )}
    </section>
  );
}

function EngagementCard({
  engagement,
  onSelect,
}: {
  engagement: Engagement;
  onSelect: (engagement: Engagement) => void;
}) {
  return (
    <article className="h-full">
      <button
        type="button"
        onClick={() => onSelect(engagement)}
        className="group w-full h-full text-left flex flex-col justify-between gap-gutter-lg p-gutter-lg rounded bg-light-surface-container-lowest border border-light-outline-variant transition-all duration-state-change ease-state-change hover:border-light-primary/60 hover:bg-light-surface-container-low/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
      >
        <div className="flex flex-col gap-gutter-md">
          <header className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-label-sm text-light-secondary uppercase tabular-nums">
              {engagement.period}
            </span>
            <h3 className="font-headline text-headline-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">
              {engagement.title}
            </h3>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {engagement.roleLine}
            </p>
          </header>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            {engagement.summary}
          </p>
        </div>

        <footer className="w-full pt-gutter-md border-t border-light-outline-variant flex items-center justify-between gap-4">
          <span className="font-mono text-label-sm text-light-on-surface-variant">
            {engagement.footerMeta}
          </span>
          <span className="inline-flex items-center gap-1 font-label text-label-sm text-light-primary">
            <span className="opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-state-change">
              View details
            </span>
            <ArrowUpRight
              className="w-4 h-4 transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </span>
        </footer>
      </button>
    </article>
  );
}
