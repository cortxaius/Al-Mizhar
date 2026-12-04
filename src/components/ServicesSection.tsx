import { useState } from 'react';
import {
  AirVent,
  ArrowRight,
  Flame,
  Phone,
  Refrigerator,
  UtensilsCrossed,
  WashingMachine,
  Wind,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  SERVICES,
  type ApplianceService,
  type ServiceCategory,
} from '../data/businessData';

interface ServicesSectionProps {
  onSelectServiceForBooking: (issuePreset: string) => void;
  onViewServiceDetail?: (serviceId: string) => void;
  showSectionHeading?: boolean;
}

const FILTER_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Appliances' },
  { id: 'kitchen', label: 'Kitchen' },
  { id: 'laundry', label: 'Laundry' },
  { id: 'cooling', label: 'Cooling & AC' },
];

function ServiceIcon({ name }: { name: ApplianceService['iconName'] }) {
  switch (name) {
    case 'refrigerator':
      return <Refrigerator className="h-5 w-5" aria-hidden="true" />;
    case 'washing-machine':
      return <WashingMachine className="h-5 w-5" aria-hidden="true" />;
    case 'dryer':
      return <Wind className="h-5 w-5" aria-hidden="true" />;
    case 'oven':
      return <Flame className="h-5 w-5" aria-hidden="true" />;
    case 'dishwasher':
      return <UtensilsCrossed className="h-5 w-5" aria-hidden="true" />;
    case 'ac':
      return <AirVent className="h-5 w-5" aria-hidden="true" />;
  }
}

export function ServicesSection({
  onSelectServiceForBooking,
  onViewServiceDetail,
  showSectionHeading = true,
}: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');

  const filteredServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section id="services" className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`flex flex-col gap-6 ${
            showSectionHeading
              ? 'md:flex-row md:items-end md:justify-between'
              : 'md:flex-row md:items-center md:justify-between'
          }`}
        >
          {showSectionHeading ? (
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-emerald-700">Our Services</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Expert Repairs for Every Essential Home Appliance
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Our mobile service vans carry genuine OEM components across Al Mizhar, Mirdif, Al
                Khawaneej, and Muhaisnah to complete most repairs in a single visit.
              </p>
            </div>
          ) : (
            <p className="text-sm font-medium text-slate-600">
              Filter by appliance category or open any service page for fault diagnostics.
            </p>
          )}

          {/* Interactive Category Filter Control */}
          <div
            role="tablist"
            aria-label="Filter appliance repair services"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-white p-1 self-start md:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
                    isActive
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Services Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service) => (
            <article
              key={service.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-slate-300"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100 text-slate-900">
                    <ServiceIcon name={service.iconName} />
                  </div>
                  <span className="font-mono text-sm font-semibold tabular-nums text-slate-400">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-slate-900">
                  {onViewServiceDetail ? (
                    <button
                      type="button"
                      onClick={() => onViewServiceDetail(service.id)}
                      className="text-left transition-colors hover:text-emerald-700 cursor-pointer"
                    >
                      {service.title}
                    </button>
                  ) : (
                    service.title
                  )}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{service.summary}</p>

                <p className="mt-4 pt-4 border-t border-slate-100 text-xs leading-relaxed text-slate-500">
                  {service.commonIssues}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onSelectServiceForBooking(service.issuePreset)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 transition-colors duration-150 hover:text-emerald-800 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600"
                >
                  <span>Book Repair</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>

                {onViewServiceDetail && (
                  <button
                    type="button"
                    onClick={() => onViewServiceDetail(service.id)}
                    className="text-xs font-semibold text-slate-600 transition-colors hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    View Details
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Post-Services Conversion Callout */}
        <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h3 className="font-display text-xl font-bold text-slate-900">
              Need an appliance fixed today in Dubai?
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Speak directly with our Al Mizhar dispatch desk or schedule your visit online.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onSelectServiceForBooking('General appliance inspection')}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-emerald-700 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Book Your Repair</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition-colors duration-150 hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              <Phone className="h-4 w-4 text-emerald-700 shrink-0" aria-hidden="true" />
              <span className="font-mono tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
