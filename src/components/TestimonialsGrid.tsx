import { ExternalLink, Star } from 'lucide-react';
import { COMPANY_INFO, TESTIMONIALS } from '../data/siteData';

interface TestimonialsGridProps {
  showReadMore?: boolean;
}

export function TestimonialsGrid({ showReadMore = true }: TestimonialsGridProps) {
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {TESTIMONIALS.map((item) => (
          <article
            key={item.id}
            className="flex flex-col justify-between p-6 sm:p-7 rounded-xl bg-white border border-slate-200 shadow-sm"
            itemScope
            itemType="http://schema.org/Review"
          >
            <div>
              <div
                className="flex items-center gap-1 mb-4"
                aria-label={`${item.rating} out of 5 stars`}
              >
                {Array.from({ length: item.rating }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="w-4 h-4 fill-[#D96B27] text-[#D96B27]"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p
                className="text-sm sm:text-base text-[#253247] leading-relaxed"
                itemProp="reviewBody"
              >
                &ldquo;{item.quote}&rdquo;
              </p>
            </div>

            <footer className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
              <span
                className="text-sm font-semibold text-[#0B1F3A]"
                itemProp="author"
              >
                {item.author}
              </span>
              <span className="text-xs text-slate-500">Google Review</span>
            </footer>
          </article>
        ))}
      </div>

      {showReadMore && (
        <div className="mt-8 text-center">
          <a
            href={COMPANY_INFO.googleMapsReviewsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-slate-300 bg-white hover:bg-[#F5F7FA] text-sm font-semibold text-[#0B1F3A] transition-colors"
          >
            <span>Read More on Google Maps</span>
            <ExternalLink className="w-4 h-4 text-[#D96B27]" />
          </a>
        </div>
      )}
    </div>
  );
}
