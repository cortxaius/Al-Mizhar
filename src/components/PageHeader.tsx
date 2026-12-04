import { Fragment } from 'react';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  onClick?: () => void;
}

interface PageHeaderProps {
  breadcrumbs: BreadcrumbItem[];
  title: string;
  subtitle: string;
}

export function PageHeader({ breadcrumbs, title, subtitle }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-white py-12 sm:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 opacity-[0.04] text-slate-900"
      >
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-20 w-full object-cover"
          preserveAspectRatio="none"
        >
          <path
            d="M0 120V82H64V52H112V82H196V38H254V82H344V64H390V82H460V24H470V4L474 0L478 4V24H488V82H590V44H650V82H760V56H830V82H950V36H1012V82H1140V48H1208V82H1320V60H1388V82H1440V120H0Z"
            fill="currentColor"
          />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
          {breadcrumbs.map((crumb, index) => {
            const isLast = index === breadcrumbs.length - 1;
            return (
              <Fragment key={crumb.label}>
                {index > 0 && (
                  <ChevronRight className="h-3.5 w-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                )}
                {crumb.onClick && !isLast ? (
                  <button
                    type="button"
                    onClick={crumb.onClick}
                    className="font-medium text-slate-600 transition-colors hover:text-emerald-700 hover:underline underline-offset-4 cursor-pointer"
                  >
                    {crumb.label}
                  </button>
                ) : (
                  <span className={isLast ? 'font-semibold text-emerald-700' : 'text-slate-600'}>
                    {crumb.label}
                  </span>
                )}
              </Fragment>
            );
          })}
        </nav>

        <h1 className="mt-4 max-w-3xl font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
