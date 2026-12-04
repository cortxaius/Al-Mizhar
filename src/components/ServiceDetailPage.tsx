import { ArrowLeft, ArrowRight, Check, Clock, Phone, ShieldCheck } from 'lucide-react';
import {
  BUSINESS_INFO,
  SERVICES,
  type ApplianceService,
  type PageRoute,
} from '../data/businessData';
import { PageHeader } from './PageHeader';

interface ServiceDetailPageProps {
  service: ApplianceService;
  onNavigate: (route: PageRoute) => void;
  onBookService: (issuePreset: string) => void;
}

export function ServiceDetailPage({
  service,
  onNavigate,
  onBookService,
}: ServiceDetailPageProps) {
  const otherServices = SERVICES.filter((item) => item.id !== service.id);

  return (
    <div>
      <PageHeader
        breadcrumbs={[
          { label: 'Home', onClick: () => onNavigate({ page: 'home' }) },
          { label: 'Services', onClick: () => onNavigate({ page: 'services' }) },
          { label: service.title },
        ]}
        title={service.title}
        subtitle={service.summary}
      />

      <section className="py-14 sm:py-16 bg-slate-50 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Main Diagnostic Breakdown */}
            <div className="lg:col-span-7 space-y-8">
              <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
                <h2 className="font-display text-2xl font-bold text-slate-900">
                  Common Problems We Resolve Same-Day
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Our Al Mizhar First technicians carry genuine replacement components to resolve
                  these faults on the first visit:
                </p>

                <ul className="mt-6 divide-y divide-slate-100 border-t border-slate-100">
                  {service.symptoms.map((symptom) => (
                    <li key={symptom} className="flex items-start gap-3 py-3.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-emerald-600 text-white">
                        <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                      </span>
                      <span className="text-sm font-medium text-slate-800">{symptom}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-white p-6">
                  <div className="flex items-center gap-2.5 text-slate-900">
                    <Clock className="h-5 w-5 text-emerald-700 shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-base font-bold">Typical Turnaround</h3>
                  </div>
                  <p className="mt-2 text-sm text-slate-600">{service.turnaround}</p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-6">
                  <div className="flex items-center gap-2.5 text-slate-900">
                    <ShieldCheck className="h-5 w-5 text-emerald-700 shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-base font-bold">90-Day Repair Warranty</h3>
                  </div>
                  <p className="mt-2 text-sm text-slate-600">
                    Written warranty covering all OEM parts installed and labor performed.
                  </p>
                </div>
              </div>
            </div>

            {/* Sidebar Booking & Brands Card */}
            <aside className="lg:col-span-5 space-y-6">
              <div className="rounded-xl border border-slate-200 bg-slate-900 p-6 sm:p-8 text-white">
                <p className="text-xs font-semibold tracking-wide text-emerald-400">
                  Same-Day Dubai Dispatch
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold">
                  Book {service.title} Today
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Upfront diagnostic quote before work begins. Serving Al Mizhar First, Mirdif, Al
                  Khawaneej, Muhaisnah, and all Dubai communities.
                </p>

                <div className="mt-6 space-y-3">
                  <button
                    type="button"
                    onClick={() => onBookService(service.issuePreset)}
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 cursor-pointer"
                  >
                    <span>Book {service.title}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>

                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    <Phone className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
                    <span className="font-mono tabular-nums">Call {BUSINESS_INFO.phoneDisplay}</span>
                  </a>
                </div>

                <div className="mt-6 border-t border-white/15 pt-5">
                  <p className="text-xs font-semibold text-slate-300">Supported Brands</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                    {service.brandsSupported}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-slate-900">
                    Other Repair Services
                  </h3>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'services' })}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800 cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>All Services</span>
                  </button>
                </div>
                <ul className="mt-4 divide-y divide-slate-100">
                  {otherServices.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => onNavigate({ page: 'service-detail', serviceId: item.id })}
                        className="flex w-full items-center justify-between py-2.5 text-left text-sm font-medium text-slate-700 transition-colors hover:text-emerald-700 cursor-pointer"
                      >
                        <span>
                          <span className="font-mono text-xs text-slate-400 mr-2">
                            {item.number}
                          </span>
                          {item.title}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
