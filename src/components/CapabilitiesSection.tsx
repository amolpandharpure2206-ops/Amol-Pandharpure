import { Network, ShieldCheck, Sparkles, Terminal } from 'lucide-react';
import { CAPABILITIES, SKILL_GROUPS, type CapabilityItem } from '../data/portfolioData';

function CapabilityIcon({ name }: { name: CapabilityItem['iconName'] }) {
  switch (name) {
    case 'network':
      return <Network className="w-5 h-5 text-light-primary" aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className="w-5 h-5 text-light-primary" aria-hidden="true" />;
    case 'terminal':
      return <Terminal className="w-5 h-5 text-light-primary" aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className="w-5 h-5 text-light-primary" aria-hidden="true" />;
  }
}

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="border-t border-light-outline-variant bg-light-surface-container-low"
    >
      <div className="max-w-6xl mx-auto px-gutter-md md:px-page-margin py-section md:py-section-lg flex flex-col gap-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <span className="font-mono text-label-sm text-light-secondary uppercase">Delivery Craft</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Grounded in engineering, built for executive governance.
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
              Starting as a .NET software engineer across British Telecom, Kimberly-Clark, ICICI
              Lombard, and Renault before moving into Technical Project Management gives me fluency
              with both executive stakeholders and engineering teams.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            {CAPABILITIES.map((capability) => (
              <div
                key={capability.id}
                className="p-gutter-lg rounded bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-sm"
              >
                <CapabilityIcon name={capability.iconName} />
                <h3 className="font-body text-title-lg text-light-on-surface">
                  {capability.title}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {capability.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Complete Technical Skills Matrix from Resume */}
        <div className="pt-8 border-t border-light-outline-variant flex flex-col gap-4">
          <span className="font-mono text-label-sm text-light-secondary uppercase">
            Technical Skills &amp; Delivery Toolkit
          </span>
          <dl className="divide-y divide-light-outline-variant border-y border-light-outline-variant bg-light-surface-container-lowest rounded">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.id}
                className="px-gutter-lg py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
              >
                <dt className="md:col-span-4 font-body text-title-md text-light-on-surface">
                  {group.category}
                </dt>
                <dd className="md:col-span-8 font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                  {group.skills}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
