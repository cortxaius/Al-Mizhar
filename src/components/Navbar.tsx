import { useState, type MouseEvent } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BUSINESS_INFO, type PageRoute } from '../data/businessData';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const NAV_ITEMS: { label: string; route: PageRoute; href: string }[] = [
  { label: 'Home', route: { page: 'home' }, href: '#/' },
  { label: 'Services', route: { page: 'services' }, href: '#/services' },
  { label: 'Why Us', route: { page: 'why-us' }, href: '#/why-us' },
  { label: 'Areas', route: { page: 'areas' }, href: '#/areas' },
  { label: 'Contact', route: { page: 'contact' }, href: '#/contact' },
];

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isRouteActive = (itemRoute: PageRoute) => {
    if (itemRoute.page === 'services' && currentRoute.page === 'service-detail') {
      return true;
    }
    return itemRoute.page === currentRoute.page;
  };

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, route: PageRoute) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#/"
          onClick={(e) => handleNavClick(e, { page: 'home' })}
          className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600"
        >
          Al Saqr Appliance Repair
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const active = isRouteActive(item.route);
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => handleNavClick(e, item.route)}
                className={`whitespace-nowrap shrink-0 py-1 transition-colors duration-150 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600 ${
                  active
                    ? 'font-semibold text-slate-900 underline decoration-emerald-600 decoration-2'
                    : 'text-slate-600 hover:text-slate-900 hover:underline hover:decoration-emerald-600 hover:decoration-2'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Hamburger Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-emerald-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="font-mono tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
          </a>

          <a
            href={BUSINESS_INFO.phoneHref}
            aria-label={`Call ${BUSINESS_INFO.phoneDisplay}`}
            className="inline-flex sm:hidden items-center justify-center min-h-[44px] px-3 rounded-lg bg-emerald-600 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-emerald-700"
          >
            <Phone className="h-4 w-4 mr-1.5 shrink-0" aria-hidden="true" />
            Call Now
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden items-center justify-center min-h-[44px] min-w-[44px] rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1"
        >
          {NAV_ITEMS.map((item) => {
            const active = isRouteActive(item.route);
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => handleNavClick(e, item.route)}
                className={`flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium ${
                  active
                    ? 'bg-emerald-50 font-semibold text-emerald-800'
                    : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <div className="pt-2 border-t border-slate-100">
            <a
              href={BUSINESS_INFO.phoneHref}
              onClick={() => setMobileMenuOpen(false)}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="font-mono tabular-nums">Call {BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
