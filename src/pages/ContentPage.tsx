import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ChevronRight, Phone } from 'lucide-react';
import { COMPANY_INFO, PAGE_BY_SLUG, PageDefinition } from '../data/siteData';
import { PageMeta } from '../components/PageMeta';
import { WhyChooseSection } from '../components/WhyChooseSection';
import { TestimonialsGrid } from '../components/TestimonialsGrid';
import { ContactCtaBand } from '../components/ContactCtaBand';

interface ContentPageProps {
  slug: string;
}

export function ContentPage({ slug }: ContentPageProps) {
  const page: PageDefinition | undefined = PAGE_BY_SLUG[slug];

  if (!page) {
    return null;
  }

  const relatedPages = page.relatedSlugs
    .map((relSlug) => {
      if (relSlug === 'testimonials') {
        return {
          title: 'Testimonials',
          path: '/testimonials',
          summary: 'Read verified reviews from Lago Vista, Austin, and Marble Falls homeowners.',
        };
      }
      if (relSlug === 'showcase') {
        return {
          title: 'Roofing Gallery',
          path: '/showcase',
          summary: 'Inspect recent residential and metal roofing project photography.',
        };
      }
      if (relSlug === 'contact-us') {
        return {
          title: 'Contact Wright Brothers Roofing',
          path: '/contact-us',
          summary: 'Request an estimate or schedule an inspection by phone or online.',
        };
      }
      const match = PAGE_BY_SLUG[relSlug];
      return match
        ? { title: match.navTitle, path: match.path, summary: match.summary }
        : null;
    })
    .filter((item): item is { title: string; path: string; summary: string } => Boolean(item));

  const categoryLabel =
    page.category === 'company'
      ? 'Company'
      : page.category === 'roofing'
      ? 'Roofing Services'
      : 'Types of Roofs';

  return (
    <>
      <PageMeta title={page.seoTitle} description={page.seoDescription} />

      {/* Photographic Inner Page Hero */}
      <section className="relative bg-[#0B1F3A] text-white overflow-hidden">
        <img
          src={page.heroImage}
          alt={page.heroImageAlt}
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#08172C]/95 via-[#0B1F3A]/88 to-[#0B1F3A]/70"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-300 mb-4">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span>{categoryLabel}</span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-[#E58345] font-medium">{page.navTitle}</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white max-w-3xl">
            {page.h1}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
            {page.heroSubtitle}
          </p>
        </div>
      </section>

      {/* Main Content + Sidebar */}
      <section className="py-14 lg:py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Primary Content */}
            <article className="lg:col-span-8 space-y-8">
              {page.sections.map((section, sectionIdx) => (
                <div key={sectionIdx} className="space-y-4">
                  {section.heading && (
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1F3A] pt-2">
                      {section.heading}
                    </h2>
                  )}

                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-base text-[#253247] leading-relaxed"
                    >
                      {paragraph}
                    </p>
                  ))}

                  {section.bulletItems && section.bulletItems.length > 0 && (
                    <div className="pt-2 space-y-4">
                      {section.bulletItems.map((item, bIdx) => (
                        <div
                          key={bIdx}
                          className="p-5 rounded-xl bg-[#F5F7FA] border border-slate-200/90"
                        >
                          <div className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-[#D96B27] shrink-0 mt-0.5" />
                            <div className="space-y-1">
                              <h3 className="text-base font-bold text-[#0B1F3A]">
                                {item.title}
                              </h3>
                              <p className="text-sm sm:text-base text-[#253247] leading-relaxed">
                                {item.body}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </article>

            {/* Right Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              {page.sideImages && page.sideImages.length > 0 && (
                <div className="space-y-4">
                  {page.sideImages.map((img) => (
                    <div
                      key={img.src}
                      className={`rounded-xl overflow-hidden border border-slate-200 shadow-sm ${
                        img.isGraphic ? 'bg-[#F5F7FA] p-6 flex justify-center' : 'bg-white'
                      }`}
                    >
                      <img
                        src={img.src}
                        alt={img.alt}
                        loading="lazy"
                        className={
                          img.isGraphic
                            ? 'max-h-64 w-auto object-contain'
                            : 'w-full h-auto object-cover'
                        }
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* Direct Contact Card */}
              <div className="p-6 rounded-xl bg-[#0B1F3A] text-white space-y-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#E58345]">
                  Free Consultation &amp; Estimates
                </p>
                <h2 className="text-xl font-bold text-white">
                  Speak With Wright Brothers Roofing
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Serving {COMPANY_INFO.serviceAreaShort}. Call directly or request an estimate online.
                </p>
                <div className="space-y-2.5 pt-1">
                  <a
                    href={COMPANY_INFO.primaryPhoneHref}
                    className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-lg bg-white text-[#0B1F3A] hover:bg-slate-100 text-sm font-semibold transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#D96B27]" />
                    <span>{COMPANY_INFO.primaryPhone}</span>
                  </a>
                  <Link
                    to="/contact-us"
                    className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-lg bg-[#D96B27] hover:bg-[#C25A1B] text-white text-sm font-semibold transition-colors"
                  >
                    <span>Request an Estimate</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Related Pages */}
              {relatedPages.length > 0 && (
                <div className="p-6 rounded-xl bg-[#F5F7FA] border border-slate-200 space-y-4">
                  <h2 className="text-base font-bold text-[#0B1F3A]">
                    Related Roofing Pages
                  </h2>
                  <div className="space-y-2.5">
                    {relatedPages.map((rel) => (
                      <Link
                        key={rel.path}
                        to={rel.path}
                        className="group block p-3.5 rounded-lg bg-white border border-slate-200 hover:border-[#D96B27]/60 transition-colors"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-[#0B1F3A] group-hover:text-[#D96B27] transition-colors">
                            {rel.title}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#D96B27] shrink-0" />
                        </div>
                        <p className="mt-1 text-xs text-slate-600 line-clamp-2">
                          {rel.summary}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>

      {/* About Us extras matching original page sections */}
      {page.slug === 'about-us' && (
        <>
          <WhyChooseSection variant="light" />
          <section className="py-16 lg:py-20 bg-white border-t border-slate-200/80">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#D96B27]">
                  Client Reviews
                </p>
                <h2 className="text-3xl font-bold text-[#0B1F3A]">Testimonials</h2>
              </div>
              <TestimonialsGrid showReadMore />
            </div>
          </section>
        </>
      )}

      <ContactCtaBand />
    </>
  );
}
