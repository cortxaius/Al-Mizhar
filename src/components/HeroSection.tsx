import { useState } from 'react';
import { ArrowRight, Clock, Phone, Receipt, ShieldCheck, Wrench } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';

interface HeroSectionProps {
  onBookRepairClick: () => void;
}

export function HeroSection({ onBookRepairClick }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="home" className="relative overflow-hidden bg-white border-b border-slate-200">
      {/* Subtle Dubai Skyline Architectural Silhouette Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-24 opacity-[0.045] text-slate-900"
      >
        <svg
          viewBox="0 0 1440 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-36 sm:h-48 object-cover"
          preserveAspectRatio="none"
        >
          <path
            d="M0 220V172H48V130H88V172H124V104H172V172H214V146H256V172H310V116H348V172H388V84H402V46H409V10L413 0L417 10V46H424V84H438V172H492V122H540V172H590V136H642V172H704V96H756V172H816V142H868V172H928V110H978V172H1038V128H1092V172H1154V90H1192V172H1250V134H1302V172H1360V114H1402V172H1440V220H0Z"
            fill="currentColor"
          />
        </svg>
      </div>

      {/* Hero Split Grid */}
      <div className="relative mx-auto max-w-7xl px-4 pt-10 pb-12 sm:px-6 sm:pt-14 sm:pb-16 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium text-slate-600">
              <span>Al Mizhar First, Dubai</span>
              <span aria-hidden="true" className="mx-2 text-slate-300">
                ·
              </span>
              <span className="text-emerald-700 font-semibold">
                {BUSINESS_INFO.tagline}
              </span>
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-slate-900">
              Same-Day Appliance Repair in Al Mizhar &amp; Dubai.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              From washing machines to refrigerators, get expert repairs today. Licensed &amp;
              Insured.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookRepairClick}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-emerald-600 px-6 py-3 text-base font-semibold text-white transition-colors duration-150 hover:bg-emerald-700 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
              >
                <span>Book Your Repair</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-base font-semibold text-slate-900 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
              >
                <Phone className="h-4 w-4 text-emerald-700 shrink-0" aria-hidden="true" />
                <span className="font-mono tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-sm text-slate-600">
              <span>All Major Brands</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>Genuine OEM Parts</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>90-Day Repair Warranty</span>
            </div>
          </div>

          {/* Right Media Column */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] sm:min-h-[380px] overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              {!imageError ? (
                <img
                  src={BUSINESS_INFO.heroImage}
                  alt="Al Saqr Appliance Repair certified technician inspecting a refrigerator for a family in a Dubai villa kitchen"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950 p-8 text-center text-white">
                  <Wrench className="h-10 w-10 text-emerald-400 mb-3" aria-hidden="true" />
                  <p className="font-display text-xl font-bold">Al Saqr Appliance Repair</p>
                  <p className="mt-1 text-sm text-slate-300">
                    Same-Day Technicians in Al Mizhar First &amp; Mirdif
                  </p>
                </div>
              )}

              {/* Bottom Scrim Caption */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-transparent p-5 sm:p-6">
                <p className="text-sm font-medium text-white">
                  Dispatched from Al Mizhar First across Mirdif, Al Khawaneej &amp; Muhaisnah
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trust / Benefits Bar (Full-Width 3-Item Row) */}
      <div className="relative border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 divide-y divide-slate-200 md:grid-cols-3 md:divide-x md:divide-y-0">
            <div className="flex items-start gap-4 py-6 md:pr-8">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-white">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-display text-base font-bold text-slate-900">Fast Response</h2>
                <p className="mt-1 text-sm text-slate-600">
                  Same-day arrival across Al Mizhar, Mirdif, and neighboring Dubai communities.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 py-6 md:px-8">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-white">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-display text-base font-bold text-slate-900">
                  Certified Technicians
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Licensed, insured specialists equipped with genuine manufacturer spare parts.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 py-6 md:pl-8">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-white">
                <Receipt className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-display text-base font-bold text-slate-900">
                  Transparent Pricing
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Clear diagnostic quotes approved by you before any repair work begins.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
