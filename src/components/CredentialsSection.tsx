import { useState } from 'react';
import { CREDENTIALS, EDUCATION } from '../data/portfolioData';

export function CredentialsSection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <section
      id="credentials"
      className="max-w-6xl mx-auto px-gutter-md md:px-page-margin py-section flex flex-col gap-10"
    >
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-gutter-sm">
          <span className="font-mono text-label-sm text-light-secondary uppercase">
            Certifications
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
            Verified Credentials
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
          {CREDENTIALS.map((credential) => {
            const isSelected = selectedId === credential.id;
            return (
              <button
                key={credential.id}
                type="button"
                aria-expanded={isSelected}
                onClick={() => setSelectedId((prev) => (prev === credential.id ? null : credential.id))}
                className={`text-left p-gutter-md rounded bg-light-surface-container-lowest border transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer flex flex-col gap-2 ${
                  isSelected
                    ? 'border-light-primary'
                    : 'border-light-outline-variant hover:border-light-outline'
                }`}
              >
                <div className="w-full flex items-start justify-between gap-gutter-md">
                  <div className="flex flex-col gap-0.5">
                    <h3 className="font-body text-title-md text-light-on-surface">
                      {credential.title}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {credential.issuer}
                    </p>
                  </div>
                  <span className="font-mono text-label-sm text-light-primary tabular-nums shrink-0">
                    {credential.year}
                  </span>
                </div>

                {isSelected && (
                  <p className="pt-2 border-t border-light-outline-variant font-body text-body-sm text-light-on-surface-variant text-pretty">
                    {credential.focus}
                  </p>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Education */}
      <div className="pt-8 border-t border-light-outline-variant flex flex-col gap-4">
        <span className="font-mono text-label-sm text-light-secondary uppercase">
          Education
        </span>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          {EDUCATION.map((item) => (
            <div
              key={item.id}
              className="p-gutter-md rounded bg-light-surface-container-lowest border border-light-outline-variant flex items-start justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-0.5">
                <h3 className="font-body text-title-md text-light-on-surface">
                  {item.degree}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {item.institution}
                </p>
              </div>
              <span className="font-mono text-label-sm text-light-primary tabular-nums shrink-0">
                {item.year}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
