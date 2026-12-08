import { Link } from 'react-router-dom';
import { ArrowLeft, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import { PageMeta } from '../components/PageMeta';

export function NotFoundPage() {
  return (
    <>
      <PageMeta
        title="Page Not Found | Wright Brothers Roofing"
        description="The requested page could not be found. Visit Wright Brothers Roofing or call 512.267.3308."
      />
      <section className="py-20 lg:py-28 bg-[#F5F7FA]">
        <div className="max-w-xl mx-auto px-4 text-center space-y-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#D96B27]">
            404
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#0B1F3A]">
            Page Not Found
          </h1>
          <p className="text-base text-[#253247] leading-relaxed">
            The page you requested could not be found. Return to the Wright Brothers Roofing homepage or contact us directly.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0B1F3A] hover:bg-[#102A4C] text-white text-sm font-semibold transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
            <a
              href={COMPANY_INFO.primaryPhoneHref}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#D96B27] hover:bg-[#C25A1B] text-white text-sm font-semibold transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4" />
              <span>{COMPANY_INFO.primaryPhone}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
