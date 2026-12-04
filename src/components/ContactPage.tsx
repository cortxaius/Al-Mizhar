import { Clock, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO, type PageRoute } from '../data/businessData';
import { PageHeader } from './PageHeader';
import { TestimonialsAndBookingSection } from './TestimonialsAndBookingSection';

interface ContactPageProps {
  preselectedIssue: string;
  preselectedArea: string;
  focusTrigger: number;
  onNavigate: (route: PageRoute) => void;
}

export function ContactPage({
  preselectedIssue,
  preselectedArea,
  focusTrigger,
  onNavigate,
}: ContactPageProps) {
  return (
    <div>
      <PageHeader
        breadcrumbs={[
          { label: 'Home', onClick: () => onNavigate({ page: 'home' }) },
          { label: 'Contact & Booking' },
        ]}
        title="Book Same-Day Appliance Repair in Dubai"
        subtitle="Call our Al Mizhar First dispatch desk directly or submit the short form below for a 15-minute callback."
      />

      {/* Quick Dispatch Info Strip */}
      <section className="border-b border-slate-200 bg-slate-50 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-white p-5">
              <Phone className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-slate-500">Direct Phone Dispatch</p>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="mt-1 block font-mono text-lg font-bold tabular-nums text-slate-900 hover:text-emerald-700"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-white p-5">
              <MapPin className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-slate-500">Workshop &amp; Dispatch Hub</p>
                <p className="mt-1 text-sm font-medium text-slate-900">{BUSINESS_INFO.address}</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-white p-5">
              <Clock className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-slate-500">Operating Hours</p>
                <p className="mt-1 text-sm font-medium text-slate-900">{BUSINESS_INFO.hours}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TestimonialsAndBookingSection
        preselectedIssue={preselectedIssue}
        preselectedArea={preselectedArea}
        focusTrigger={focusTrigger}
      />
    </div>
  );
}
