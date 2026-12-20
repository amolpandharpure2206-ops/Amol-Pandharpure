import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, X } from 'lucide-react';
import type { Engagement } from '../data/portfolioData';

interface EngagementModalProps {
  engagement: Engagement | null;
  allEngagements: Engagement[];
  onClose: () => void;
  onSelect: (engagement: Engagement) => void;
  onInquire: (topic: string) => void;
}

export function EngagementModal({
  engagement,
  allEngagements,
  onClose,
  onSelect,
  onInquire,
}: EngagementModalProps) {
  useEffect(() => {
    if (!engagement) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [engagement, onClose]);

  if (!engagement) return null;

  const currentIndex = allEngagements.findIndex((item) => item.id === engagement.id);
  const prevEngagement = allEngagements[(currentIndex - 1 + allEngagements.length) % allEngagements.length];
  const nextEngagement = allEngagements[(currentIndex + 1) % allEngagements.length];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-light-on-surface/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="engagement-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-light-surface-container-lowest border-b border-light-outline-variant px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-mono text-label-sm text-light-secondary uppercase tabular-nums">
            <span>{engagement.domainLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{engagement.period}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close engagement details"
            className="inline-flex items-center justify-center w-9 h-9 rounded-md text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8 flex flex-col gap-6">
          <header className="flex flex-col gap-2">
            <h2
              id="engagement-modal-title"
              className="font-headline text-headline-lg-mobile sm:text-headline-lg text-light-on-surface text-balance"
            >
              {engagement.title}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {engagement.roleLine}
            </p>
          </header>

          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-y border-light-outline-variant">
            <div className="flex flex-col gap-0.5">
              <dt className="font-mono text-label-sm text-light-on-surface-variant uppercase">Client</dt>
              <dd className="font-body text-body-sm font-semibold text-light-on-surface">{engagement.client}</dd>
            </div>
            <div className="flex flex-col gap-0.5">
              <dt className="font-mono text-label-sm text-light-on-surface-variant uppercase">Delivery Partner</dt>
              <dd className="font-body text-body-sm font-semibold text-light-on-surface">{engagement.organization}</dd>
            </div>
            <div className="flex flex-col gap-0.5">
              <dt className="font-mono text-label-sm text-light-on-surface-variant uppercase">Geography</dt>
              <dd className="font-body text-body-sm font-semibold text-light-on-surface">{engagement.location}</dd>
            </div>
          </dl>

          <p className="font-body text-body-md text-light-on-surface leading-relaxed text-pretty">
            {engagement.summary}
          </p>

          <div className="flex flex-col gap-3">
            <h3 className="font-mono text-label-sm text-light-secondary uppercase">Key Delivery Scope</h3>
            <ul className="flex flex-col gap-2.5">
              {engagement.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2.5 font-body text-body-md text-light-on-surface-variant">
                  <CheckCircle2 className="w-4 h-4 text-light-secondary mt-1 shrink-0" aria-hidden="true" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div className="flex flex-col gap-2">
              <h3 className="font-mono text-label-sm text-light-secondary uppercase">Governance &amp; Artifacts</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                {engagement.governanceArtifacts.join(' · ')}
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="font-mono text-label-sm text-light-secondary uppercase">Focus &amp; Tooling</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                {engagement.tooling.join(' · ')}
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-light-outline-variant bg-light-surface-container-low px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSelect(prevEngagement)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md hover:bg-light-surface-container-high transition-colors duration-state-change cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Previous</span>
            </button>
            <span className="px-2 font-mono text-label-sm text-light-on-surface-variant tabular-nums">
              {currentIndex + 1} / {allEngagements.length}
            </span>
            <button
              type="button"
              onClick={() => onSelect(nextEngagement)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md hover:bg-light-surface-container-high transition-colors duration-state-change cursor-pointer"
            >
              <span>Next</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onInquire(`Discussion regarding ${engagement.title}`);
            }}
            className="inline-flex items-center justify-center px-4 py-2 rounded-md bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer"
          >
            Discuss This Experience
          </button>
        </div>
      </div>
    </div>
  );
}
