import { HOW_IT_WORKS_STEPS } from '../data/businessData';

export function HowItWorksSection() {
  return (
    <section className="py-16 sm:py-20 bg-[#0F2942] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-wide text-emerald-400">How It Works</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            From First Call to Fixed Appliance in Three Simple Steps
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <div
              key={step.number}
              className="rounded-xl border border-white/15 bg-white/[0.04] p-6 sm:p-7"
            >
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <span className="font-mono text-2xl font-semibold tabular-nums text-emerald-400">
                  {step.number}.
                </span>
                <span className="text-xs font-medium text-slate-300">Same-Day Process</span>
              </div>

              <h3 className="mt-5 font-display text-xl font-bold tracking-wide text-white">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-200">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
