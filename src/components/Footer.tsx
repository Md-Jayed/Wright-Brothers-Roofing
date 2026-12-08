import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { ACCEPTED_PAYMENTS, COMPANY_INFO, NAVIGATION } from '../data/siteData';

export function Footer() {
  const companyGroup = NAVIGATION.find((g) => g.label === 'Company');
  const roofingGroup = NAVIGATION.find((g) => g.label === 'Roofing');
  const roofTypesGroup = NAVIGATION.find((g) => g.label === 'Types of Roofs');

  return (
    <footer className="bg-[#0B1F3A] text-slate-200 border-t border-[#102A4C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              to="/"
              className="inline-block bg-white rounded-lg px-4 py-2.5 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B27]"
              aria-label="Wright Brothers Roofing Home"
            >
              <img
                src={COMPANY_INFO.logoSrc}
                alt={COMPANY_INFO.logoAlt}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              {COMPANY_INFO.tagline}. Delivering competitive pricing, quality materials, and hand-driven workmanship with a 7 year labor warranty.
            </p>
            <div className="space-y-2.5 text-sm">
              <div className="flex items-start gap-2.5 text-slate-300">
                <MapPin className="w-4 h-4 text-[#D96B27] shrink-0 mt-0.5" />
                <a
                  href={COMPANY_INFO.googleMapsPlaceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_INFO.fullAddress}
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-slate-300">
                <Phone className="w-4 h-4 text-[#D96B27] shrink-0" />
                <div className="flex flex-wrap items-center gap-2 tabular-nums">
                  <a href={COMPANY_INFO.primaryPhoneHref} className="hover:text-white font-medium transition-colors">
                    {COMPANY_INFO.primaryPhone}
                  </a>
                  <span className="text-slate-500">|</span>
                  <a href={COMPANY_INFO.secondaryPhoneHref} className="hover:text-white font-medium transition-colors">
                    {COMPANY_INFO.secondaryPhone}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2.5 text-slate-300">
                <Mail className="w-4 h-4 text-[#D96B27] shrink-0" />
                <a
                  href={COMPANY_INFO.emailHref}
                  className="hover:text-white transition-colors break-all"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>
          </div>

          {/* Company & Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-semibold text-white tracking-wide">Company</h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link to="/" className="hover:text-[#E58345] transition-colors">
                  Home
                </Link>
              </li>
              {companyGroup?.items?.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="hover:text-[#E58345] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/showcase" className="hover:text-[#E58345] transition-colors">
                  Roofing Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact-us" className="hover:text-[#E58345] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Roofing Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold text-white tracking-wide">Roofing & Exterior</h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {roofingGroup?.items?.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="hover:text-[#E58345] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Types of Roofs */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold text-white tracking-wide">Types of Roofs</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 text-sm text-slate-300">
              {roofTypesGroup?.items?.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="hover:text-[#E58345] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Accepted Payments & Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs text-slate-400 mr-1">Accepted Payments:</span>
            <div className="flex flex-wrap items-center gap-2">
              {ACCEPTED_PAYMENTS.map((payment) => (
                <span
                  key={payment.name}
                  className="inline-flex items-center justify-center bg-white/95 rounded px-1.5 py-1"
                  title={payment.name}
                >
                  <img
                    src={payment.src}
                    alt={payment.name}
                    className="h-5 w-auto object-contain"
                    loading="lazy"
                  />
                </span>
              ))}
            </div>
          </div>

          <p className="text-xs text-slate-400">
            &copy; {new Date().getFullYear()} {COMPANY_INFO.name}. Serving Lago Vista, Austin &amp; Marble Falls, TX.
          </p>
        </div>
      </div>
    </footer>
  );
}
