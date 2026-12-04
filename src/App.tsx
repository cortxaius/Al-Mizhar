import { useCallback, useEffect, useState } from 'react';
import { ArrowRight, MapPin, Phone, Star } from 'lucide-react';
import { ContactPage } from './components/ContactPage';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { Navbar } from './components/Navbar';
import { PageHeader } from './components/PageHeader';
import { ServiceAreaSection } from './components/ServiceAreaSection';
import { ServiceDetailPage } from './components/ServiceDetailPage';
import { ServicesSection } from './components/ServicesSection';
import { WhyAlSaqrSection } from './components/WhyAlSaqrSection';
import {
  BUSINESS_INFO,
  NEIGHBORHOODS,
  SERVICES,
  TESTIMONIALS,
  type PageRoute,
} from './data/businessData';

function parseHashRoute(hash: string): PageRoute {
  const normalized = hash.replace(/^#\/?/, '').trim();
  if (!normalized || normalized === 'home') {
    return { page: 'home' };
  }
  if (normalized === 'services') {
    return { page: 'services' };
  }
  if (normalized.startsWith('services/')) {
    const serviceId = normalized.slice('services/'.length);
    const matched = SERVICES.find((item) => item.id === serviceId);
    if (matched) {
      return { page: 'service-detail', serviceId: matched.id };
    }
    return { page: 'services' };
  }
  if (normalized === 'why-us') {
    return { page: 'why-us' };
  }
  if (normalized === 'areas') {
    return { page: 'areas' };
  }
  if (normalized === 'contact') {
    return { page: 'contact' };
  }
  return { page: 'home' };
}

function routeToHash(route: PageRoute): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'services':
      return '#/services';
    case 'service-detail':
      return `#/services/${route.serviceId}`;
    case 'why-us':
      return '#/why-us';
    case 'areas':
      return '#/areas';
    case 'contact':
      return '#/contact';
  }
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => parseHashRoute(window.location.hash));
  const [preselectedIssue, setPreselectedIssue] = useState('');
  const [preselectedArea, setPreselectedArea] = useState('');
  const [focusTrigger, setFocusTrigger] = useState(0);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = useCallback((nextRoute: PageRoute) => {
    const nextHash = routeToHash(nextRoute);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const navigateToBooking = useCallback(
    (issuePreset = '', areaName = '') => {
      if (issuePreset) setPreselectedIssue(issuePreset);
      if (areaName) setPreselectedArea(areaName);
      setFocusTrigger((prev) => prev + 1);
      navigateTo({ page: 'contact' });
    },
    [navigateTo],
  );

  const activeService =
    route.page === 'service-detail'
      ? SERVICES.find((item) => item.id === route.serviceId) ?? SERVICES[0]
      : null;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar currentRoute={route} onNavigate={navigateTo} />

      <main className="flex-1">
        {route.page === 'home' && (
          <>
            <HeroSection onBookRepairClick={() => navigateToBooking()} />

            <ServicesSection
              onSelectServiceForBooking={(issue) => navigateToBooking(issue)}
              onViewServiceDetail={(serviceId) =>
                navigateTo({ page: 'service-detail', serviceId })
              }
            />

            {/* Home Page Proof & Multipage Directory Bridge */}
            <section className="bg-white py-16 sm:py-20 border-b border-slate-200">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                  <div className="max-w-2xl">
                    <p className="text-sm font-semibold text-emerald-700">
                      Al Mizhar &amp; Dubai Residents
                    </p>
                    <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                      Verified Reviews From Local Neighborhoods
                    </h2>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => navigateTo({ page: 'why-us' })}
                      className="text-sm font-semibold text-slate-700 hover:text-emerald-700 hover:underline underline-offset-4 cursor-pointer"
                    >
                      Why Choose Al Saqr
                    </button>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <button
                      type="button"
                      onClick={() => navigateTo({ page: 'areas' })}
                      className="text-sm font-semibold text-slate-700 hover:text-emerald-700 hover:underline underline-offset-4 cursor-pointer"
                    >
                      View Coverage Map
                    </button>
                  </div>
                </div>

                <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
                  {TESTIMONIALS.map((review) => (
                    <article
                      key={review.id}
                      className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-6"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <div
                            className="flex items-center gap-0.5 text-amber-500"
                            aria-label="5 out of 5 stars"
                          >
                            {Array.from({ length: 5 }).map((_, index) => (
                              <Star
                                key={index}
                                className="h-4 w-4 fill-current"
                                aria-hidden="true"
                              />
                            ))}
                          </div>
                          <span className="text-xs font-medium text-slate-500">
                            {review.neighborhood}
                          </span>
                        </div>
                        <p className="mt-4 text-sm leading-relaxed text-slate-700">
                          &ldquo;{review.quote}&rdquo;
                        </p>
                      </div>
                      <div className="mt-6 pt-4 border-t border-slate-200">
                        <p className="font-display text-sm font-bold text-slate-900">
                          {review.name}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {review.appliance} · {review.outcome}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>

                <div className="mt-10 rounded-xl border border-slate-200 bg-[#0F2942] p-6 sm:p-8 text-white flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-xs font-semibold text-emerald-400">
                      Al Mizhar First Dispatch Hub
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold">
                      Ready to book your same-day technician?
                    </h3>
                    <p className="mt-1 text-sm text-slate-200">
                      Serving Al Mizhar, Mirdif, Al Khawaneej, Muhaisnah &amp; all Dubai daily
                      until 10:00 PM.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => navigateToBooking()}
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 cursor-pointer whitespace-nowrap"
                    >
                      <span>Go to Booking Form</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10 whitespace-nowrap"
                    >
                      <Phone className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
                      <span className="font-mono tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
                    </a>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {route.page === 'services' && (
          <>
            <PageHeader
              breadcrumbs={[
                { label: 'Home', onClick: () => navigateTo({ page: 'home' }) },
                { label: 'Services' },
              ]}
              title="Home Appliance Repair Services in Dubai"
              subtitle="Select an appliance category below or open any repair guide to inspect common faults, supported brands, and same-day booking options."
            />
            <ServicesSection
              showSectionHeading={false}
              onSelectServiceForBooking={(issue) => navigateToBooking(issue)}
              onViewServiceDetail={(serviceId) =>
                navigateTo({ page: 'service-detail', serviceId })
              }
            />
            <HowItWorksSection />
          </>
        )}

        {route.page === 'service-detail' && activeService && (
          <ServiceDetailPage
            service={activeService}
            onNavigate={navigateTo}
            onBookService={(issuePreset) => navigateToBooking(issuePreset)}
          />
        )}

        {route.page === 'why-us' && (
          <>
            <PageHeader
              breadcrumbs={[
                { label: 'Home', onClick: () => navigateTo({ page: 'home' }) },
                { label: 'Why Al Saqr' },
              ]}
              title="Why Al Mizhar & Dubai Homeowners Trust Al Saqr"
              subtitle="Transparent quotes before we lift a wrench, stocked OEM spare parts on every van, and a 90-day written repair warranty."
            />
            <WhyAlSaqrSection onBookRepairClick={() => navigateToBooking()} />
            <HowItWorksSection />
          </>
        )}

        {route.page === 'areas' && (
          <>
            <PageHeader
              breadcrumbs={[
                { label: 'Home', onClick: () => navigateTo({ page: 'home' }) },
                { label: 'Service Areas' },
              ]}
              title="Dubai Service Coverage & Dispatch Times"
              subtitle="Operating from 6CPV+5RG in Al Mizhar First for rapid arrival across Mirdif, Al Khawaneej, Muhaisnah, and greater Dubai."
            />
            <ServiceAreaSection
              onSelectAreaForBooking={(areaName) => navigateToBooking('', areaName)}
            />
            <section className="py-14 sm:py-16 bg-white border-b border-slate-200">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <h2 className="font-display text-2xl font-bold text-slate-900">
                  Community Dispatch Directory
                </h2>
                <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200">
                  <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                    <thead className="bg-slate-50 text-xs font-semibold text-slate-600">
                      <tr>
                        <th className="px-5 py-3.5">Community</th>
                        <th className="px-5 py-3.5">Avg. Arrival</th>
                        <th className="px-5 py-3.5">Nearby Landmarks</th>
                        <th className="px-5 py-3.5 text-right">Dispatch</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      {NEIGHBORHOODS.map((area) => (
                        <tr key={area.id} className="hover:bg-slate-50">
                          <td className="px-5 py-4 font-semibold text-slate-900">
                            <span className="inline-flex items-center gap-2">
                              <MapPin
                                className="h-4 w-4 text-emerald-700 shrink-0"
                                aria-hidden="true"
                              />
                              {area.name}
                            </span>
                          </td>
                          <td className="px-5 py-4 font-mono tabular-nums text-slate-700">
                            {area.dispatchMinutes}
                          </td>
                          <td className="px-5 py-4 text-slate-600">{area.landmark}</td>
                          <td className="px-5 py-4 text-right">
                            <button
                              type="button"
                              onClick={() => navigateToBooking('', area.name)}
                              className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
                            >
                              Book in {area.name.split(' &')[0]}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          </>
        )}

        {route.page === 'contact' && (
          <ContactPage
            preselectedIssue={preselectedIssue}
            preselectedArea={preselectedArea}
            focusTrigger={focusTrigger}
            onNavigate={navigateTo}
          />
        )}
      </main>

      <Footer onNavigate={navigateTo} />
    </div>
  );
}
