import { Link } from 'react-router-dom';
import { ChevronRight, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { ACCEPTED_PAYMENTS, COMPANY_INFO } from '../data/siteData';
import { PageMeta } from '../components/PageMeta';
import { ContactForm } from '../components/ContactForm';

export function ContactPage() {
  return (
    <>
      <PageMeta
        title="Contact Wright Brothers Roofing: Lago Vista, Austin and Marble Falls Roofer"
        description="Call Wright Brothers Roofing at 512.267.3308. Lago Vista, Austin and Marble Falls Roofer"
      />

      {/* Page Hero */}
      <section className="relative bg-[#0B1F3A] text-white overflow-hidden">
        <img
          src="/assets/background/bg01.jpg"
          alt="Contact Wright Brothers Roofing"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#08172C]/95 via-[#0B1F3A]/88 to-[#0B1F3A]/70"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm text-slate-300 mb-4">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-[#E58345] font-medium">Contact</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Contact Wright Brothers Roofing
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
            Call us directly or send a message below to schedule a roof inspection, repair consultation, or roofing estimate in {COMPANY_INFO.serviceAreaShort}.
          </p>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-14 lg:py-18 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Info & Map */}
            <div className="lg:col-span-5 space-y-6">
              <div
                className="p-6 sm:p-8 rounded-xl bg-white border border-slate-200 shadow-sm space-y-6"
                itemScope
                itemType="http://schema.org/LocalBusiness"
              >
                <meta itemProp="name" content={COMPANY_INFO.name} />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#D96B27]">
                    Direct Contact
                  </p>
                  <h2 className="text-2xl font-bold text-[#0B1F3A] mt-1">
                    {COMPANY_INFO.name}
                  </h2>
                </div>

                <div className="space-y-4 text-sm sm:text-base text-[#253247]">
                  <div
                    className="flex items-start gap-3"
                    itemProp="address"
                    itemScope
                    itemType="http://schema.org/PostalAddress"
                  >
                    <MapPin className="w-5 h-5 text-[#D96B27] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#0B1F3A]">Location</p>
                      <p>
                        <span itemProp="streetAddress">{COMPANY_INFO.streetAddress}</span>
                        <br />
                        <span itemProp="addressLocality">Lago Vista</span>,{' '}
                        <span itemProp="addressRegion">TX</span>{' '}
                        <span itemProp="postalCode">78645</span>
                      </p>
                      <a
                        href={COMPANY_INFO.googleMapsPlaceUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#D96B27] hover:underline mt-1"
                      >
                        <span>Open in Google Maps</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#D96B27] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#0B1F3A]">Phone</p>
                      <div className="flex flex-wrap items-center gap-2 tabular-nums">
                        <a
                          href={COMPANY_INFO.primaryPhoneHref}
                          itemProp="telephone"
                          className="font-semibold text-[#0B1F3A] hover:text-[#D96B27] transition-colors"
                        >
                          {COMPANY_INFO.primaryPhone}
                        </a>
                        <span className="text-slate-400">|</span>
                        <a
                          href={COMPANY_INFO.secondaryPhoneHref}
                          itemProp="telephone"
                          className="font-semibold text-[#0B1F3A] hover:text-[#D96B27] transition-colors"
                        >
                          {COMPANY_INFO.secondaryPhone}
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#D96B27] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#0B1F3A]">Email</p>
                      <a
                        href={COMPANY_INFO.emailHref}
                        itemProp="email"
                        className="text-[#0B1F3A] hover:text-[#D96B27] font-medium transition-colors break-all"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Accepted Payment Methods */}
                <div className="pt-5 border-t border-slate-200 space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Accepted Payment Methods
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {ACCEPTED_PAYMENTS.map((payment) => (
                      <div
                        key={payment.name}
                        className="inline-flex items-center justify-center p-1.5 rounded border border-slate-200 bg-[#F5F7FA]"
                        title={payment.name}
                      >
                        <meta itemProp="paymentAccepted" content={payment.name} />
                        <img
                          src={payment.src}
                          alt={payment.name}
                          className="h-6 w-auto object-contain"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Embedded Google Map */}
              <div className="rounded-xl overflow-hidden border border-slate-200 bg-white shadow-sm">
                <iframe
                  title="Wright Brothers Roofing Map"
                  src={COMPANY_INFO.googleMapsEmbedUrl}
                  className="w-full h-64 border-0"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Right Contact Form */}
            <div className="lg:col-span-7">
              <div className="p-6 sm:p-8 rounded-xl bg-white border border-slate-200 shadow-sm space-y-6">
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#D96B27]">
                    Request an Estimate
                  </p>
                  <h2 className="text-2xl font-bold text-[#0B1F3A]">
                    Send Us a Message
                  </h2>
                  <p className="text-sm text-[#253247]">
                    Share your name, phone number, email, and project details below.
                  </p>
                </div>

                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
