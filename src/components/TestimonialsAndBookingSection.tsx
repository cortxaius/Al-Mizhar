import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Phone, Star } from 'lucide-react';
import { BUSINESS_INFO, TESTIMONIALS } from '../data/businessData';

interface TestimonialsAndBookingSectionProps {
  preselectedIssue: string;
  preselectedArea: string;
  focusTrigger: number;
}

interface BookingSubmission {
  referenceId: string;
  name: string;
  phone: string;
  issue: string;
}

export function TestimonialsAndBookingSection({
  preselectedIssue,
  preselectedArea,
  focusTrigger,
}: TestimonialsAndBookingSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [issue, setIssue] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string; issue?: string }>({});
  const [submission, setSubmission] = useState<BookingSubmission | null>(null);

  useEffect(() => {
    if (preselectedIssue) {
      setIssue(
        preselectedArea
          ? `${preselectedIssue} (Area: ${preselectedArea})`
          : preselectedIssue,
      );
      setSubmission(null);
    } else if (preselectedArea) {
      setIssue((prev) =>
        prev.trim() ? prev : `Appliance repair needed in ${preselectedArea}`,
      );
      setSubmission(null);
    }
  }, [preselectedIssue, preselectedArea]);

  useEffect(() => {
    if (focusTrigger > 0) {
      const nameInput = document.getElementById('booking-name');
      nameInput?.focus({ preventScroll: true });
    }
  }, [focusTrigger]);

  const validateForm = () => {
    const nextErrors: { name?: string; phone?: string; issue?: string } = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const digitCount = phone.replace(/\D/g, '').length;
    if (digitCount < 7) {
      nextErrors.phone = 'Please enter a valid UAE or international phone number.';
    }
    if (issue.trim().length < 4) {
      nextErrors.issue = 'Please briefly describe your appliance and issue.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validateForm()) {
      return;
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setSubmission({
      referenceId: `ASQ-${randomCode}`,
      name: name.trim(),
      phone: phone.trim(),
      issue: issue.trim(),
    });
    setName('');
    setPhone('');
    setIssue('');
    setErrors({});
  };

  return (
    <section id="contact" className="py-16 sm:py-20 bg-white border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Testimonials Grid */}
        <div>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-emerald-700">Customer Reviews</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Trusted by Families Across Al Mizhar, Mirdif &amp; Al Khawaneej
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5 text-amber-500" aria-label="5 out of 5 stars">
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
                  <p className="font-display text-sm font-bold text-slate-900">{review.name}</p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {review.appliance}
                    <span aria-hidden="true" className="mx-1.5 text-slate-300">
                      ·
                    </span>
                    {review.outcome}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Short Conversion-Focused Booking Form */}
        <div className="mt-16 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-emerald-700">Book Same-Day Service</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900">
                Request Your Technician in 30 Seconds
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Share your name, phone number, and appliance issue. Our Al Mizhar First dispatch
                coordinator will call you back within 15 minutes to confirm your arrival window.
              </p>

              <div className="mt-6 pt-6 border-t border-slate-200">
                <p className="text-xs font-semibold text-slate-500">Prefer to speak immediately?</p>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="mt-2 inline-flex min-h-[46px] items-center gap-2.5 rounded-lg bg-slate-900 px-5 py-2.5 text-base font-semibold text-white transition-colors duration-150 hover:bg-slate-800 whitespace-nowrap"
                >
                  <Phone className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
                  <span className="font-mono tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
                </a>
                <p className="mt-2 text-xs text-slate-500">{BUSINESS_INFO.hours}</p>
              </div>
            </div>

            <div className="lg:col-span-7">
              {submission ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-xl border border-emerald-200 bg-white p-6 sm:p-8"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="h-6 w-6 text-emerald-600 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-xl font-bold text-slate-900">
                        Repair Request Received
                      </h3>
                      <p className="mt-1 text-sm text-slate-600">
                        Thank you, <span className="font-semibold text-slate-900">{submission.name}</span>. Our Al Mizhar dispatch team will call{' '}
                        <span className="font-mono tabular-nums font-semibold text-slate-900">
                          {submission.phone}
                        </span>{' '}
                        within 15 minutes.
                      </p>
                    </div>
                  </div>

                  <dl className="mt-6 grid grid-cols-1 gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2 text-sm">
                    <div>
                      <dt className="text-xs text-slate-500">Request Reference</dt>
                      <dd className="mt-0.5 font-mono font-semibold tabular-nums text-slate-900">
                        {submission.referenceId}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Appliance Issue</dt>
                      <dd className="mt-0.5 font-medium text-slate-900">{submission.issue}</dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setSubmission(null)}
                      className="min-h-[42px] rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
                    >
                      Book Another Appliance
                    </button>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="text-sm font-semibold text-emerald-700 hover:text-emerald-800 hover:underline underline-offset-4"
                    >
                      Urgent? Call {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-sm font-semibold text-slate-900"
                      >
                        Your Name
                      </label>
                      <input
                        id="booking-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="e.g. Rashid Al Nuaimi"
                        className={`mt-1.5 block w-full min-h-[44px] rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                          errors.name
                            ? 'border-red-500 focus:ring-red-500/20'
                            : 'border-slate-300 focus:border-emerald-600 focus:ring-emerald-600/20'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs font-medium text-red-600">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-sm font-semibold text-slate-900"
                      >
                        Phone Number
                      </label>
                      <input
                        id="booking-phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        placeholder="9710563498367"
                        className={`mt-1.5 block w-full min-h-[44px] rounded-lg border px-3.5 py-2.5 font-mono text-sm text-slate-900 placeholder:font-sans placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                          errors.phone
                            ? 'border-red-500 focus:ring-red-500/20'
                            : 'border-slate-300 focus:border-emerald-600 focus:ring-emerald-600/20'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs font-medium text-red-600">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-issue"
                      className="block text-sm font-semibold text-slate-900"
                    >
                      Appliance Issue
                    </label>
                    <input
                      id="booking-issue"
                      name="issue"
                      type="text"
                      required
                      value={issue}
                      onChange={(e) => {
                        setIssue(e.target.value);
                        if (errors.issue) setErrors((prev) => ({ ...prev, issue: undefined }));
                      }}
                      placeholder="e.g. LG washing machine not draining in Mirdif"
                      className={`mt-1.5 block w-full min-h-[44px] rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                        errors.issue
                          ? 'border-red-500 focus:ring-red-500/20'
                          : 'border-slate-300 focus:border-emerald-600 focus:ring-emerald-600/20'
                      }`}
                    />
                    {errors.issue && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">{errors.issue}</p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-emerald-700 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
                    >
                      Book Same-Day Repair
                    </button>
                    <p className="text-xs text-slate-500">
                      No upfront payment required · Upfront quote on arrival
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
