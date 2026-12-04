import { useState, type MouseEvent } from 'react';
import { Clock, MapPin, Phone, X } from 'lucide-react';
import { BUSINESS_INFO, type PageRoute } from '../data/businessData';

type LegalDoc = 'privacy' | 'terms' | null;

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

const FOOTER_PAGES: { label: string; route: PageRoute; href: string }[] = [
  { label: 'Home', route: { page: 'home' }, href: '#/' },
  { label: 'Services', route: { page: 'services' }, href: '#/services' },
  { label: 'Why Al Saqr', route: { page: 'why-us' }, href: '#/why-us' },
  { label: 'Service Areas', route: { page: 'areas' }, href: '#/areas' },
  { label: 'Book Repair', route: { page: 'contact' }, href: '#/contact' },
];

export function Footer({ onNavigate }: FooterProps) {
  const [activeDoc, setActiveDoc] = useState<LegalDoc>(null);

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, route: PageRoute) => {
    event.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-display text-lg font-bold text-white">{BUSINESS_INFO.name}</p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-400">
              {BUSINESS_INFO.tagline}. Licensed same-day residential appliance repair serving{' '}
              {BUSINESS_INFO.serviceAreasSummary}.
            </p>
          </div>

          <div className="md:col-span-2 space-y-2.5 text-sm">
            <p className="font-display font-semibold text-white">Pages</p>
            <ul className="space-y-2">
              {FOOTER_PAGES.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.route)}
                    className="text-slate-300 transition-colors hover:text-white hover:underline underline-offset-4"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3 text-sm">
            <p className="font-display font-semibold text-white">Location &amp; Hours</p>
            <div className="flex items-start gap-2.5 text-slate-300">
              <MapPin className="h-4 w-4 text-emerald-400 shrink-0 mt-1" aria-hidden="true" />
              <span>{BUSINESS_INFO.address}</span>
            </div>
            <div className="flex items-start gap-2.5 text-slate-300">
              <Clock className="h-4 w-4 text-emerald-400 shrink-0 mt-1" aria-hidden="true" />
              <span>{BUSINESS_INFO.hours}</span>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3 text-sm">
            <p className="font-display font-semibold text-white">Direct Dispatch</p>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 font-mono text-base font-semibold tabular-nums text-white transition-colors hover:bg-white/10 whitespace-nowrap"
            >
              <Phone className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <p className="text-xs text-slate-400">
              Call anytime 7:00 AM – 10:00 PM for immediate scheduling.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setActiveDoc('privacy')}
              className="hover:text-white underline-offset-4 hover:underline cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setActiveDoc('terms')}
              className="hover:text-white underline-offset-4 hover:underline cursor-pointer"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>

      {/* Legal Policy Modal */}
      {activeDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4"
        >
          <div className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-6 text-slate-900 shadow-xl">
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-3">
              <h3 id="legal-modal-title" className="font-display text-lg font-bold">
                {activeDoc === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
              </h3>
              <button
                type="button"
                onClick={() => setActiveDoc(null)}
                aria-label="Close modal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
              {activeDoc === 'privacy' ? (
                <>
                  <p>
                    Al Saqr Appliance Repair collects only the contact details (name, phone number,
                    and appliance issue description) needed to coordinate technician dispatch in
                    Dubai.
                  </p>
                  <p>
                    We never sell or share customer phone numbers or residential addresses with third
                    parties. You may request removal of your service records at any time by calling{' '}
                    <span className="font-mono font-semibold text-slate-900">
                      {BUSINESS_INFO.phoneDisplay}
                    </span>
                    .
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Every completed repair by Al Saqr Appliance Repair carries a 90-day workmanship
                    and replaced-parts warranty under normal residential use.
                  </p>
                  <p>
                    Diagnostic quotes are presented upfront for homeowner approval before any repair
                    proceeds. Same-day availability applies to bookings confirmed before 7:00 PM
                    across Dubai.
                  </p>
                </>
              )}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveDoc(null)}
                className="min-h-[40px] rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
