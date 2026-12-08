import { Link } from 'react-router-dom';
import { ArrowRight, Mail, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';

export function ContactCtaBand() {
  return (
    <section className="bg-[#102A4C] text-white py-14 lg:py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#E58345]">
              Lago Vista &middot; Austin &middot; Marble Falls
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Need a Roof Inspection, Repair, or Replacement Estimate?
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Call Wright Brothers Roofing today or send us a message to discuss residential or commercial roofing options for your property.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
            <a
              href={COMPANY_INFO.primaryPhoneHref}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-white text-[#0B1F3A] hover:bg-slate-100 text-sm font-semibold transition-colors whitespace-nowrap tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#D96B27]" />
              <span>{COMPANY_INFO.primaryPhone}</span>
            </a>
            <Link
              to="/contact-us"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#D96B27] hover:bg-[#C25A1B] text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <span>Request an Estimate</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-300">
          <span>
            Alternate Line:{' '}
            <a href={COMPANY_INFO.secondaryPhoneHref} className="text-white hover:text-[#E58345] font-medium tabular-nums">
              {COMPANY_INFO.secondaryPhone}
            </a>
          </span>
          <span className="hidden sm:inline text-slate-500">&middot;</span>
          <span className="inline-flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5 text-[#E58345]" />
            <a href={COMPANY_INFO.emailHref} className="text-white hover:text-[#E58345] font-medium">
              {COMPANY_INFO.email}
            </a>
          </span>
          <span className="hidden sm:inline text-slate-500">&middot;</span>
          <span>{COMPANY_INFO.fullAddress}</span>
        </div>
      </div>
    </section>
  );
}
