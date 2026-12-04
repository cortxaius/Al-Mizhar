import { useState } from 'react';
import { ArrowRight, Check, Wrench } from 'lucide-react';
import { BUSINESS_INFO, MAJOR_BRANDS, WHY_US_BENEFITS } from '../data/businessData';

interface WhyAlSaqrSectionProps {
  onBookRepairClick: () => void;
}

export function WhyAlSaqrSection({ onBookRepairClick }: WhyAlSaqrSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="why-us" className="py-16 sm:py-20 bg-white border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Local Story, Photo & CTA */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-sm font-semibold text-emerald-700">Why Al Saqr</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Local Dubai Technicians Who Respect Your Home &amp; Time
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Based right in Al Mizhar First, Al Saqr Appliance Repair was built for Dubai
                households that expect punctual arrival, honest diagnostics, and lasting repairs.
                We never push unnecessary replacements when a genuine OEM part restores your
                appliance for a fraction of the cost.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onBookRepairClick}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
                >
                  <span>Schedule a Certified Visit</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="text-sm font-semibold text-emerald-700 hover:text-emerald-800 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                >
                  Call <span className="font-mono tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 aspect-[4/3]">
              {!imageError ? (
                <img
                  src={BUSINESS_INFO.whyUsImage}
                  alt="Certified Al Saqr technician testing a washing machine control board with a digital multimeter in Dubai"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-slate-900 p-8 text-center text-white">
                  <Wrench className="h-9 w-9 text-emerald-400 mb-3" aria-hidden="true" />
                  <p className="font-display text-lg font-bold">Precision Diagnostics</p>
                  <p className="mt-1 text-sm text-slate-300">
                    OEM Parts &amp; 90-Day Service Warranty
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Benefits Checklist & Major Brands */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8 lg:col-span-6">
            <div>
              <h3 className="font-display text-xl font-bold text-slate-900">
                What You Get With Every Repair
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Backed by transparent diagnostic standards and genuine spare parts.
              </p>

              <ul className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
                {WHY_US_BENEFITS.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3.5 py-4">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-emerald-600 text-white">
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                    </span>
                    <span className="text-sm leading-relaxed font-medium text-slate-800 sm:text-base">
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <p className="text-xs font-semibold tracking-wide text-slate-500">
                Brands We Service Daily Across Dubai
              </p>
              <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-5 text-sm font-semibold text-slate-700">
                {MAJOR_BRANDS.map((brand) => (
                  <div
                    key={brand}
                    className="rounded-md border border-slate-200 bg-white px-3 py-2 text-center text-xs sm:text-sm"
                  >
                    {brand}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
