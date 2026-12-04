import { useState } from 'react';
import { ArrowRight, Clock, MapPin, Navigation } from 'lucide-react';
import { BUSINESS_INFO, NEIGHBORHOODS } from '../data/businessData';

interface ServiceAreaSectionProps {
  onSelectAreaForBooking: (areaName: string) => void;
}

export function ServiceAreaSection({ onSelectAreaForBooking }: ServiceAreaSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(NEIGHBORHOODS[0].id);

  const selectedArea =
    NEIGHBORHOODS.find((area) => area.id === selectedId) ?? NEIGHBORHOODS[0];

  return (
    <section id="service-area" className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-emerald-700">Local Coverage</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Serving Al Mizhar First, Mirdif, and All Dubai Communities
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Dispatched directly from <span className="font-semibold text-slate-900">{BUSINESS_INFO.address}</span>. Select a neighborhood below to check typical technician arrival times.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Interactive Dubai Neighborhood Map */}
          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[340px] sm:min-h-[400px] overflow-hidden rounded-xl border border-slate-200 bg-[#0F2942] p-5 sm:p-6 text-white">
              {/* Architectural Road Grid SVG */}
              <svg
                aria-hidden="true"
                viewBox="0 0 800 460"
                className="absolute inset-0 h-full w-full opacity-25"
                preserveAspectRatio="xMidYMid slice"
              >
                <defs>
                  <pattern
                    id="dubai-grid"
                    width="48"
                    height="48"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 48 0 L 0 0 0 48"
                      fill="none"
                      stroke="#94A3B8"
                      strokeWidth="0.7"
                    />
                  </pattern>
                </defs>
                <rect width="800" height="460" fill="url(#dubai-grid)" />
                {/* Stylized Major Dubai Arteries (E311 Sheikh Mohammed Bin Zayed Rd / D89 / E611) */}
                <path
                  d="M 40 380 Q 280 280 760 120"
                  fill="none"
                  stroke="#34D399"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                />
                <path
                  d="M 80 120 Q 410 190 740 330"
                  fill="none"
                  stroke="#60A5FA"
                  strokeWidth="2"
                />
                <path
                  d="M 160 430 Q 430 230 620 40"
                  fill="none"
                  stroke="#CBD5E1"
                  strokeWidth="1.5"
                />
              </svg>

              {/* Map Header Info */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-200">
                <span className="font-semibold text-white">
                  East Dubai Hub · Al Mizhar First (6CPV+5RG)
                </span>
                <span className="font-mono tabular-nums text-emerald-300">
                  Click any zone pin
                </span>
              </div>

              {/* Interactive Pins */}
              <div className="relative z-10 mt-4 h-[260px] sm:h-[310px] w-full">
                {NEIGHBORHOODS.map((area) => {
                  const isSelected = area.id === selectedArea.id;
                  return (
                    <button
                      key={area.id}
                      type="button"
                      onClick={() => setSelectedId(area.id)}
                      style={{ left: `${area.x}%`, top: `${area.y}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-transform duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                        isSelected
                          ? 'z-20 scale-105 border-emerald-400 bg-emerald-600 text-white shadow-md'
                          : 'z-10 border-white/25 bg-slate-900/90 text-slate-100 hover:border-white/60 hover:bg-slate-800'
                      }`}
                    >
                      <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{area.name.split(' &')[0]}</span>
                    </button>
                  );
                })}
              </div>

              <div className="relative z-10 mt-2 flex items-center justify-between border-t border-white/15 pt-3 text-xs text-slate-300">
                <span>Sheikh Mohammed Bin Zayed Rd (E311) Corridor</span>
                <span className="font-mono tabular-nums">Dubai, UAE</span>
              </div>
            </div>
          </div>

          {/* Selected Zone Details + Quick Area Selector */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <p className="text-xs font-semibold text-emerald-700">
                    {selectedArea.isHub ? 'Primary Dispatch Hub' : 'Active Service Zone'}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-slate-900">
                    {selectedArea.name}
                  </h3>
                </div>
                <div className="text-right shrink-0">
                  <span className="block text-xs text-slate-500">Avg. Arrival</span>
                  <span className="font-mono text-lg font-semibold tabular-nums text-slate-900">
                    {selectedArea.dispatchMinutes}
                  </span>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                {selectedArea.description}
              </p>

              <div className="mt-4 flex items-center gap-2 text-xs font-medium text-slate-500">
                <Navigation className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
                <span>{selectedArea.landmark}</span>
              </div>

              <div className="mt-6">
                <p className="text-xs font-semibold text-slate-500">
                  Select a Dubai Community
                </p>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {NEIGHBORHOODS.map((area) => {
                    const active = area.id === selectedArea.id;
                    return (
                      <button
                        key={area.id}
                        type="button"
                        onClick={() => setSelectedId(area.id)}
                        className={`min-h-[40px] rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors duration-150 truncate cursor-pointer ${
                          active
                            ? 'border-slate-900 bg-slate-900 text-white'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {area.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-slate-600">
                <Clock className="h-4 w-4 text-emerald-700 shrink-0" aria-hidden="true" />
                <span>Open 7 Days · 7:00 AM – 10:00 PM</span>
              </div>
              <button
                type="button"
                onClick={() => onSelectAreaForBooking(selectedArea.name)}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-emerald-700 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Request Technician</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
