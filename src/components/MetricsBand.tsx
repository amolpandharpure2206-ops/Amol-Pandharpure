import { METRICS } from '../data/portfolioData';

export function MetricsBand() {
  return (
    <section
      aria-label="Career impact metrics"
      className="border-y border-light-outline-variant bg-light-surface-container-lowest"
    >
      <div className="max-w-6xl mx-auto px-gutter-md md:px-page-margin py-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
          {METRICS.map((metric) => (
            <div key={metric.value} className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-metric text-light-primary tabular-nums">
                {metric.value}
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
