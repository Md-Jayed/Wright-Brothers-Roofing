import { Link } from 'react-router-dom';
import { CheckCircle2, Phone } from 'lucide-react';
import { COMPANY_INFO, WHAT_SETS_US_APART } from '../data/siteData';

interface WhyChooseSectionProps {
  variant?: 'light' | 'navy';
}

export function WhyChooseSection({ variant = 'light' }: WhyChooseSectionProps) {
  const isNavy = variant === 'navy';

  return (
    <section
      className={`py-16 lg:py-20 ${
        isNavy ? 'bg-[#0B1F3A] text-white' : 'bg-[#F5F7FA] text-[#253247]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#D96B27]">
              Wright Brothers Standard
            </p>
            <h2
              className={`text-3xl sm:text-4xl font-bold tracking-tight ${
                isNavy ? 'text-white' : 'text-[#0B1F3A]'
              }`}
            >
              {WHAT_SETS_US_APART.heading}
            </h2>
            <p
              className={`text-base leading-relaxed ${
                isNavy ? 'text-slate-300' : 'text-[#253247]'
              }`}
            >
              {WHAT_SETS_US_APART.closing}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                to="/contact-us"
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[#D96B27] hover:bg-[#C25A1B] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                Request an Estimate
              </Link>
              <a
                href={COMPANY_INFO.primaryPhoneHref}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-lg border text-sm font-semibold transition-colors whitespace-nowrap tabular-nums ${
                  isNavy
                    ? 'border-white/25 text-white hover:bg-white/10'
                    : 'border-slate-300 text-[#0B1F3A] bg-white hover:bg-slate-50'
                }`}
              >
                <Phone className="w-4 h-4 text-[#D96B27]" />
                {COMPANY_INFO.primaryPhone}
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {WHAT_SETS_US_APART.items.map((item, idx) => (
                <div
                  key={item}
                  className={`p-5 rounded-xl border transition-colors ${
                    isNavy
                      ? 'bg-[#102A4C] border-white/10'
                      : 'bg-white border-slate-200/90'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2 className="w-5 h-5 text-[#D96B27] shrink-0 mt-0.5" />
                    <div>
                      <span
                        className={`block text-xs font-medium mb-1 tabular-nums ${
                          isNavy ? 'text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <p
                        className={`text-sm sm:text-base font-semibold leading-snug ${
                          isNavy ? 'text-white' : 'text-[#0B1F3A]'
                        }`}
                      >
                        {item}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
