import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, Mail, X } from 'lucide-react';
import { INQUIRY_TOPICS, PROFILE } from '../data/portfolioData';

interface InquiryModalProps {
  isOpen: boolean;
  initialSubject?: string;
  onClose: () => void;
}

export function InquiryModal({ isOpen, initialSubject, onClose }: InquiryModalProps) {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [topic, setTopic] = useState<string>(INQUIRY_TOPICS[0]);
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    if (initialSubject) {
      setTopic(initialSubject);
    }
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
  }, [isOpen, initialSubject, onClose]);

  if (!isOpen) return null;

  const formattedBody = [
    `Hello Amol,`,
    '',
    message.trim() || 'I would like to schedule a conversation regarding a leadership or delivery opportunity.',
    '',
    name.trim() ? `Best regards,\n${name.trim()}${organization.trim() ? `\n${organization.trim()}` : ''}` : 'Best regards,',
  ].join('\n');

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(topic)}&body=${encodeURIComponent(formattedBody)}`;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    window.location.href = mailtoHref;
  };

  const handleCopyDraft = async () => {
    const draft = `To: ${PROFILE.email}\nSubject: ${topic}\n\n${formattedBody}`;
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const hasCustomTopic =
    initialSubject && !INQUIRY_TOPICS.some((preset) => preset === initialSubject);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-light-on-surface/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="border-b border-light-outline-variant px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="font-mono text-label-sm text-light-secondary uppercase">Direct Outreach</span>
            <h2 id="inquiry-modal-title" className="font-headline text-headline-md text-light-on-surface">
              Schedule a Conversation
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inquiry dialog"
            className="inline-flex items-center justify-center w-9 h-9 rounded-md text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Compose your inquiry below to open a pre-filled email to{' '}
            <span className="font-mono text-light-on-surface">{PROFILE.email}</span> or copy the draft directly.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">Your Name</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Priya Kulkarni"
                className="px-3 py-2 rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-light-primary"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">Organization</span>
              <input
                type="text"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="Company or team"
                className="px-3 py-2 rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-light-primary"
              />
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">Topic</span>
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="px-3 py-2 rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-light-primary"
            >
              {hasCustomTopic && (
                <option value={initialSubject}>{initialSubject}</option>
              )}
              {INQUIRY_TOPICS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">Context &amp; Timing</span>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share role scope, program context, or preferred time windows for a call..."
              className="px-3 py-2 rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-sm resize-y focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-light-primary"
            />
          </label>

          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button
              type="submit"
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Open Email Draft</span>
            </button>

            <button
              type="button"
              onClick={handleCopyDraft}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md border border-light-outline-variant bg-light-surface-container-low text-light-on-surface font-label text-label-md hover:bg-light-surface-container-high transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-light-secondary" aria-hidden="true" />
                  <span>Copied Draft</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>Copy Draft</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
