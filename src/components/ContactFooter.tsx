import { useState } from 'react';
import { Check, Copy, FileDown, Mail, Phone } from 'lucide-react';
import { PROFILE, RESUME_PDF_URL } from '../data/portfolioData';

interface ContactFooterProps {
  onOpenInquiry: () => void;
}

export function ContactFooter({ onOpenInquiry }: ContactFooterProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (field: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2000);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <footer
      id="contact"
      className="border-t border-light-outline-variant bg-light-surface-container-lowest"
    >
      <div className="max-w-6xl mx-auto px-gutter-md md:px-page-margin py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-mono text-label-sm text-light-secondary uppercase">Connect</span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              {PROFILE.connectHeadline}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
              {PROFILE.connectBody}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-gutter-md p-gutter-lg rounded bg-light-surface-container-low border border-light-outline-variant">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-gutter-md min-w-0">
                <Mail className="w-5 h-5 text-light-primary shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-body text-body-md text-light-on-surface hover:text-light-primary transition-colors duration-state-change truncate"
                >
                  {PROFILE.email}
                </a>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('email', PROFILE.email)}
                aria-label="Copy email address"
                className="inline-flex items-center justify-center w-8 h-8 rounded text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-high transition-colors duration-state-change shrink-0 cursor-pointer"
              >
                {copiedField === 'email' ? (
                  <Check className="w-4 h-4 text-light-secondary" aria-hidden="true" />
                ) : (
                  <Copy className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>

            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-gutter-md min-w-0">
                <Phone className="w-5 h-5 text-light-primary shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${PROFILE.phoneHref}`}
                  className="font-mono text-body-md text-light-on-surface tabular-nums hover:text-light-primary transition-colors duration-state-change"
                >
                  {PROFILE.phoneDisplay}
                </a>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('phone', PROFILE.phoneDisplay)}
                aria-label="Copy phone number"
                className="inline-flex items-center justify-center w-8 h-8 rounded text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-high transition-colors duration-state-change shrink-0 cursor-pointer"
              >
                {copiedField === 'phone' ? (
                  <Check className="w-4 h-4 text-light-secondary" aria-hidden="true" />
                ) : (
                  <Copy className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>

            <div className="pt-gutter-sm flex flex-col gap-2">
              <a
                href={`mailto:${PROFILE.email}?subject=Leadership%20%26%20Delivery%20Inquiry`}
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                Send an Email
              </a>
              <button
                type="button"
                onClick={onOpenInquiry}
                className="w-full inline-flex items-center justify-center px-gutter-lg py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-md transition-colors duration-state-change hover:bg-light-surface-container-high focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
              >
                Compose Structured Inquiry
              </button>
              <a
                href={RESUME_PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-gutter-lg py-2 font-label text-label-md text-light-primary hover:text-light-primary-container transition-colors duration-state-change"
              >
                <FileDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-gutter-lg border-t border-light-outline-variant flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
          <span className="font-body text-body-sm text-light-on-surface-variant">
            © 2026 {PROFILE.name}. All rights reserved.
          </span>
          <span className="font-mono text-label-sm text-light-on-surface-variant">
            {PROFILE.locationFooter}
          </span>
        </div>
      </div>
    </footer>
  );
}
