import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MapPin, Phone, ShieldCheck, Wrench } from 'lucide-react';
import {
  ABOUT_INTRO_PARAGRAPHS,
  COMPANY_INFO,
  CONTENT_PAGES,
  GALLERY_ITEMS,
  HERO_SLIDES,
  PAGE_BY_SLUG,
} from '../data/siteData';
import { PageMeta } from '../components/PageMeta';
import { WhyChooseSection } from '../components/WhyChooseSection';
import { TestimonialsGrid } from '../components/TestimonialsGrid';
import { GalleryLightbox } from '../components/GalleryLightbox';
import { ContactCtaBand } from '../components/ContactCtaBand';

export function HomePage() {
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  const serviceSlugs = [
    'roofing-services',
    'residential-roofing',
    'residential-roofing-repair',
    'commercial-roofing',
    'commercial-roof-maintenance-programs',
    'gutters',
    'siding',
  ];

  const serviceCards = serviceSlugs
    .map((slug) => PAGE_BY_SLUG[slug])
    .filter(Boolean);

  const roofTypePages = CONTENT_PAGES.filter((page) => page.category === 'roof-type');

  return (
    <>
      <PageMeta
        title="Lago Vista Roofer: Roofing, Roofing Repairs and Roof Inspections Specialists in Lago Vista, Austin and Marble Falls"
        description="Call Wright Brothers Roofing at 512.267.3308. Lago Vista, Austin and Marble Falls Roofer"
      />

      {/* 1. Full-Width Photographic Hero */}
      <section className="relative bg-[#0B1F3A] text-white overflow-hidden">
        <div className="absolute inset-0">
          {HERO_SLIDES.map((slide, idx) => (
            <img
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                idx === slideIndex ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#08172C]/92 via-[#0B1F3A]/80 to-[#0B1F3A]/45"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-22 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#E58345]">
                {COMPANY_INFO.serviceAreaShort}
              </p>
              <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-tight leading-[1.12] text-white">
                Lago Vista Roofing, Roofing Repairs and Roof Inspections
              </h1>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
                Wright Brothers Roofing has been established in the Lago Vista roofing sector for several years as the perennial leader of roofing materials and workmanship—offering competitive pricing, hand-driven nails, and a 7 year labor warranty.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <Link
                  to="/contact-us"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#D96B27] hover:bg-[#C25A1B] text-white text-sm sm:text-base font-semibold transition-colors shadow-lg whitespace-nowrap"
                >
                  <span>Request an Estimate</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={COMPANY_INFO.primaryPhoneHref}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-white text-[#0B1F3A] hover:bg-slate-100 text-sm sm:text-base font-semibold transition-colors whitespace-nowrap tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#D96B27]" />
                  <span>{COMPANY_INFO.primaryPhone}</span>
                </a>
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-300">
                <a
                  href={COMPANY_INFO.secondaryPhoneHref}
                  className="hover:text-white transition-colors tabular-nums"
                >
                  Alternate: {COMPANY_INFO.secondaryPhone}
                </a>
                <span className="text-slate-500">&middot;</span>
                <a
                  href={COMPANY_INFO.googleMapsPlaceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#E58345]" />
                  <span>{COMPANY_INFO.fullAddress}</span>
                </a>
              </div>
            </div>

            {/* Hero Right Feature Summary Card */}
            <div className="lg:col-span-5">
              <div className="rounded-xl bg-white/97 text-[#253247] p-6 sm:p-8 shadow-2xl border border-white/20 space-y-5">
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#D96B27]">
                      Our Commitment
                    </p>
                    <h2 className="text-xl font-bold text-[#0B1F3A] mt-0.5">
                      What sets us apart
                    </h2>
                  </div>
                  <ShieldCheck className="w-7 h-7 text-[#0B1F3A] shrink-0" />
                </div>
                <ul className="space-y-3 text-sm text-[#253247]">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#D96B27] shrink-0 mt-0.5" />
                    <span>Cobra 3 Ridge Vent installed on every home</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#D96B27] shrink-0 mt-0.5" />
                    <span>1 ½ X 1 ½ Painted Metal Drip Edge installed on every home</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#D96B27] shrink-0 mt-0.5" />
                    <span>4 Sheets ½&quot; Decking free of charge if needed</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#D96B27] shrink-0 mt-0.5" />
                    <span>New Valley Metal installed on every home</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#D96B27] shrink-0 mt-0.5" />
                    <span>Hand Drive Nails (no guns)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#D96B27] shrink-0 mt-0.5" />
                    <span className="font-semibold text-[#0B1F3A]">7 year labor warranty</span>
                  </li>
                </ul>
                <div className="pt-2 flex items-center justify-between gap-4 border-t border-slate-100">
                  <Link
                    to="/about-us"
                    className="text-sm font-semibold text-[#0B1F3A] hover:text-[#D96B27] inline-flex items-center gap-1 transition-colors"
                  >
                    <span>About Wright Brothers Roofing</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <a
                    href={COMPANY_INFO.googleMapsPlaceUrl}
                    target="_blank"
                    rel="noreferrer"
                    title="View on Google Maps"
                    className="shrink-0 rounded overflow-hidden border border-slate-200 hover:border-[#D96B27] transition-colors"
                  >
                    <img
                      src={COMPANY_INFO.mapMarkerSrc}
                      alt="Wright Brothers Roofing Location"
                      className="w-9 h-9 object-cover"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Slide Indicators */}
          <div className="mt-10 flex items-center gap-2" aria-label="Hero photo controls">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.src}
                type="button"
                onClick={() => setSlideIndex(idx)}
                aria-label={`View slide ${idx + 1}: ${slide.alt}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === slideIndex
                    ? 'w-8 bg-[#D96B27]'
                    : 'w-4 bg-white/35 hover:bg-white/60'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 2. Company Introduction (Split Layout) */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D96B27]">
                About Wright Brothers Roofing
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
                Integrity and Customer Satisfaction Breeds Customer Loyalty
              </h2>
              <p className="text-base text-[#253247] leading-relaxed">
                {ABOUT_INTRO_PARAGRAPHS[0]}
              </p>
              <p className="text-base text-[#253247] leading-relaxed">
                {ABOUT_INTRO_PARAGRAPHS[1]}
              </p>
              <p className="text-base text-[#253247] leading-relaxed">
                {ABOUT_INTRO_PARAGRAPHS[2]}
              </p>
              <div className="pt-2">
                <Link
                  to="/about-us"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0B1F3A] hover:bg-[#102A4C] text-white text-sm font-semibold transition-colors"
                >
                  <span>Read Full Company Story</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[300px] rounded-xl overflow-hidden border border-slate-200 shadow-sm">
                <img
                  src="/assets/background/bg02.jpg"
                  alt="Wright Brothers Roofing residential craftsmanship"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Roofing Services Grid */}
      <section className="py-16 lg:py-20 bg-[#F5F7FA] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D96B27]">
              Roofing &amp; Exterior Services
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
              Complete Residential &amp; Commercial Roofing Services
            </h2>
            <p className="text-base text-[#253247]">
              Explore our dedicated service pages for Lago Vista, Austin, and Marble Falls homes and businesses.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {serviceCards.map((service, index) => (
              <Link
                key={service.slug}
                to={service.path}
                className="group flex flex-col justify-between p-6 sm:p-7 rounded-xl bg-white border border-slate-200 hover:border-[#0B1F3A]/40 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-semibold text-[#D96B27] tabular-nums">
                      0{index + 1}
                    </span>
                    <span>Service</span>
                  </div>
                  <h3 className="text-xl font-bold text-[#0B1F3A] group-hover:text-[#D96B27] transition-colors">
                    {service.navTitle}
                  </h3>
                  <p className="text-sm text-[#253247] leading-relaxed">
                    {service.summary}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-sm font-semibold text-[#0B1F3A]">
                  <span>View {service.navTitle}</span>
                  <ArrowRight className="w-4 h-4 text-[#D96B27] group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Residential & Commercial Roofing Split Spotlights */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Residential Card */}
            <div className="rounded-xl border border-slate-200 overflow-hidden bg-[#F5F7FA] flex flex-col">
              <div className="grid grid-cols-2 gap-1 bg-slate-200">
                <img
                  src="/assets/services/residential-roofing.jpg"
                  alt="Austin residential roofing services"
                  loading="lazy"
                  className="w-full h-48 object-cover"
                />
                <img
                  src="/assets/services/residential-roofing-2.jpg"
                  alt="Lago Vista residential roofing installation"
                  loading="lazy"
                  className="w-full h-48 object-cover"
                />
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#D96B27]">
                    Homeowners
                  </p>
                  <h3 className="text-2xl font-bold text-[#0B1F3A]">
                    Residential Roofing &amp; Repair
                  </h3>
                  <p className="text-sm sm:text-base text-[#253247] leading-relaxed">
                    Wright Brothers Roofing provides customized residential roofing solutions including metal, tile, shingle, and flat roofs, plus emergency and scheduled roof repair services on sloped or flat roofs.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    to="/residential-roofing"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#0B1F3A] hover:bg-[#102A4C] text-white text-sm font-semibold transition-colors"
                  >
                    <span>Residential Roofing</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/residential-roofing-repair"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-[#0B1F3A] text-sm font-semibold transition-colors"
                  >
                    <Wrench className="w-4 h-4 text-[#D96B27]" />
                    <span>Roof Repair</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Commercial Card */}
            <div className="rounded-xl border border-slate-200 overflow-hidden bg-[#F5F7FA] flex flex-col">
              <div className="bg-white border-b border-slate-200 flex items-center justify-center gap-6 p-6 h-48">
                <img
                  src="/assets/services/commercial-roofing.png"
                  alt="Lago Vista commercial roofing"
                  loading="lazy"
                  className="h-36 w-auto object-contain"
                />
                <img
                  src="/assets/services/roof-repair.jpg"
                  alt="Commercial and flat roof membrane torch application"
                  loading="lazy"
                  className="h-36 w-28 rounded-lg object-cover border border-slate-200"
                />
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#D96B27]">
                    Commercial &amp; Industrial
                  </p>
                  <h3 className="text-2xl font-bold text-[#0B1F3A]">
                    Commercial Roofing &amp; Maintenance Programs
                  </h3>
                  <p className="text-sm sm:text-base text-[#253247] leading-relaxed">
                    State-of-the-art commercial restorations, full roof installations, reflective coatings, pre-evaluation reports, and fixed-annual, bi-annual, or 24/7 emergency maintenance plans.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    to="/commercial-roofing"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#0B1F3A] hover:bg-[#102A4C] text-white text-sm font-semibold transition-colors"
                  >
                    <span>Commercial Roofing</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/commercial-roof-maintenance-programs"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-[#0B1F3A] text-sm font-semibold transition-colors"
                  >
                    <span>Maintenance Programs</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Types of Roofs Grid */}
      <section className="py-16 lg:py-20 bg-[#F5F7FA] border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D96B27]">
              Roofing Systems &amp; Materials
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
              Types of Roofs We Install &amp; Service
            </h2>
            <p className="text-base text-[#253247]">
              Explore technical specifications, material advantages, and options across all 10 roofing systems.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {roofTypePages.map((roof) => (
              <Link
                key={roof.slug}
                to={roof.path}
                className="group rounded-xl bg-white border border-slate-200 hover:border-[#D96B27]/60 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col"
              >
                <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                  <img
                    src={roof.heroImage}
                    alt={roof.heroImageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-300"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-[#0B1F3A] group-hover:text-[#D96B27] transition-colors">
                      {roof.navTitle}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#253247] leading-relaxed line-clamp-3">
                      {roof.summary}
                    </p>
                  </div>
                  <span className="mt-3 text-xs font-semibold text-[#D96B27] inline-flex items-center gap-1">
                    Learn more <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why Choose Wright Brothers Roofing */}
      <WhyChooseSection variant="navy" />

      {/* 7. Customer Testimonials */}
      <section className="py-16 lg:py-20 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D96B27]">
                Client Reviews
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
                Testimonials
              </h2>
            </div>
            <Link
              to="/testimonials"
              className="text-sm font-semibold text-[#0B1F3A] hover:text-[#D96B27] inline-flex items-center gap-1.5 transition-colors"
            >
              <span>View Testimonials &amp; Submit a Review</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <TestimonialsGrid showReadMore />
        </div>
      </section>

      {/* 8. Roofing Gallery Preview */}
      <section className="py-16 lg:py-20 bg-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D96B27]">
                Project Showcase
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
                Roofing Gallery
              </h2>
            </div>
            <Link
              to="/showcase"
              className="text-sm font-semibold text-[#0B1F3A] hover:text-[#D96B27] inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Open Full Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <GalleryLightbox items={GALLERY_ITEMS} />
        </div>
      </section>

      {/* 9. Contact CTA */}
      <ContactCtaBand />
    </>
  );
}
