import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/siteData';
import { PageMeta } from '../components/PageMeta';
import { GalleryLightbox } from '../components/GalleryLightbox';
import { ContactCtaBand } from '../components/ContactCtaBand';

export function ShowcasePage() {
  return (
    <>
      <PageMeta
        title="Roofing in Lago Vista, Austin and Marble Falls | Roofing Gallery"
        description="Call Wright Brothers Roofing at 512.267.3308. Roofing Projects Gallery"
      />

      {/* Page Hero */}
      <section className="relative bg-[#0B1F3A] text-white overflow-hidden">
        <img
          src="/assets/background/bg04.jpg"
          alt="Wright Brothers Roofing Projects"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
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
            <span className="text-[#E58345] font-medium">Roofing Gallery</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Roofing Projects
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
            Browse completed residential roofing and metal roofing projects. Select any photograph to inspect full-size details.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-14 lg:py-18 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <GalleryLightbox items={GALLERY_ITEMS} />

          <div className="p-6 sm:p-8 rounded-xl bg-white border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h2 className="text-xl font-bold text-[#0B1F3A]">
                Interested in Metal or Shingle Roofing?
              </h2>
              <p className="text-sm text-[#253247]">
                Explore detailed specifications for our residential and commercial systems.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/residential-metal-roof"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-300 hover:bg-[#F5F7FA] text-sm font-semibold text-[#0B1F3A] transition-colors"
              >
                <span>Residential Metal Roofs</span>
              </Link>
              <Link
                to="/shingle-roofing"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#0B1F3A] hover:bg-[#102A4C] text-white text-sm font-semibold transition-colors"
              >
                <span>Shingle Roofing</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ContactCtaBand />
    </>
  );
}
