import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2, ChevronRight, Star } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { TestimonialsGrid } from '../components/TestimonialsGrid';
import { ContactCtaBand } from '../components/ContactCtaBand';

const NAME_REGEX = /^[a-zA-Z\s']+$/;

type TestimonialSubmitStatus =
  | { type: 'idle' }
  | { type: 'submitting' }
  | { type: 'success'; message: string }
  | { type: 'error'; message: string }
  | { type: 'unconfigured' };

export function TestimonialsPage() {
  const [nickname, setNickname] = useState('');
  const [rating, setRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [comment, setComment] = useState('');
  const [errors, setErrors] = useState<{ nickname?: string; comment?: string; rating?: string }>({});
  const [status, setStatus] = useState<TestimonialSubmitStatus>({ type: 'idle' });

  const endpoint = import.meta.env.VITE_TESTIMONIAL_FORM_ENDPOINT as string | undefined;

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    const nextErrors: { nickname?: string; comment?: string; rating?: string } = {};
    if (!nickname.trim() || !NAME_REGEX.test(nickname.trim())) {
      nextErrors.nickname = 'Please enter a valid nickname (letters, spaces, and apostrophes only).';
    }
    if (!comment.trim()) {
      nextErrors.comment = 'Please enter your comment before submitting.';
    }
    if (rating === 0) {
      nextErrors.rating = 'Please select a star rating between 1 and 5.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus({
        type: 'error',
        message: 'Please verify all fields and try again.',
      });
      return;
    }

    if (!endpoint) {
      setStatus({ type: 'unconfigured' });
      return;
    }

    setStatus({ type: 'submitting' });
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          testimonialName: nickname.trim(),
          testimonialRating: rating,
          testimonialComment: comment.trim(),
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      setStatus({
        type: 'success',
        message:
          'Your testimonial has been sent for moderation. Once accepted it will appear on the website.',
      });
      setNickname('');
      setRating(0);
      setComment('');
    } catch {
      setStatus({
        type: 'error',
        message: 'Unable to submit your testimonial at this time. Please try again later.',
      });
    }
  };

  return (
    <>
      <PageMeta
        title="Wright Brothers Roofing Testimonials"
        description="Call Wright Brothers Roofing at 512.267.3308. Lago Vista, Austin and Marble Falls Roofer"
      />

      {/* Page Hero */}
      <section className="relative bg-[#0B1F3A] text-white overflow-hidden">
        <img
          src="/assets/background/bg01.jpg"
          alt="Wright Brothers Roofing client testimonials"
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
            <span>Company</span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-[#E58345] font-medium">Testimonials</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Client Testimonials
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
            Verified customer reviews from homeowners across Lago Vista, Austin, and Marble Falls.
          </p>
        </div>
      </section>

      {/* Verified Testimonials */}
      <section className="py-14 lg:py-18 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <TestimonialsGrid showReadMore />
        </div>
      </section>

      {/* Testimonial Submission Form */}
      <section className="py-14 lg:py-18 bg-white border-t border-slate-200/80">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 sm:p-8 rounded-xl bg-[#F5F7FA] border border-slate-200">
            <div className="space-y-2 mb-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D96B27]">
                Share Your Experience
              </p>
              <h2 className="text-2xl font-bold text-[#0B1F3A]">
                Submit a Testimonial
              </h2>
              <p className="text-sm text-[#253247]">
                All submitted testimonials are reviewed prior to publication.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {status.type === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <p>{status.message}</p>
                </div>
              )}

              {status.type === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-4 rounded-lg bg-red-50 border border-red-200 text-red-900 text-sm"
                >
                  <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <p>{status.message}</p>
                </div>
              )}

              {status.type === 'unconfigured' && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-4 rounded-lg bg-amber-50 border border-amber-200 text-[#0B1F3A] text-sm"
                >
                  <AlertCircle className="w-5 h-5 text-[#D96B27] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">
                      Testimonial submission requires a configured moderation backend.
                    </p>
                    <p className="mt-1 text-[#253247] leading-relaxed">
                      Your review inputs are valid, but this static deployment is not connected to the legacy{' '}
                      <code className="px-1 py-0.5 bg-white rounded border border-amber-200 text-xs">
                        insert.php
                      </code>{' '}
                      database handler. Configure{' '}
                      <code className="px-1 py-0.5 bg-white rounded border border-amber-200 text-xs">
                        VITE_TESTIMONIAL_FORM_ENDPOINT
                      </code>{' '}
                      to persist and moderate new submissions, or leave a public review on Google Maps.
                    </p>
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="testimonialName"
                  className="block text-sm font-medium text-[#0B1F3A] mb-1.5"
                >
                  Nickname <span className="text-[#D96B27]">*</span>
                </label>
                <input
                  id="testimonialName"
                  name="testimonialName"
                  type="text"
                  placeholder="Your name or nickname"
                  value={nickname}
                  onChange={(e) => {
                    setNickname(e.target.value);
                    if (errors.nickname) setErrors((prev) => ({ ...prev, nickname: undefined }));
                  }}
                  className={`w-full px-3.5 py-2.5 rounded-lg border text-sm bg-white text-[#253247] focus:outline-none focus:ring-2 focus:ring-[#D96B27] ${
                    errors.nickname ? 'border-red-500' : 'border-slate-300'
                  }`}
                />
                {errors.nickname && (
                  <p className="mt-1 text-xs text-red-600">{errors.nickname}</p>
                )}
              </div>

              <div>
                <span className="block text-sm font-medium text-[#0B1F3A] mb-1.5">
                  Rating <span className="text-[#D96B27]">*</span>
                </span>
                <div className="flex items-center gap-1.5" role="radiogroup" aria-label="Star rating">
                  {[1, 2, 3, 4, 5].map((starValue) => {
                    const filled = (hoverRating || rating) >= starValue;
                    return (
                      <button
                        key={starValue}
                        type="button"
                        role="radio"
                        aria-checked={rating === starValue}
                        aria-label={`${starValue} star${starValue > 1 ? 's' : ''}`}
                        onMouseEnter={() => setHoverRating(starValue)}
                        onMouseLeave={() => setHoverRating(0)}
                        onClick={() => {
                          setRating(rating === starValue ? 0 : starValue);
                          if (errors.rating) setErrors((prev) => ({ ...prev, rating: undefined }));
                        }}
                        className="p-1.5 rounded-md hover:bg-white transition-colors cursor-pointer"
                      >
                        <Star
                          className={`w-6 h-6 transition-colors ${
                            filled
                              ? 'fill-[#D96B27] text-[#D96B27]'
                              : 'text-slate-300 fill-transparent'
                          }`}
                        />
                      </button>
                    );
                  })}
                  <span className="ml-2 text-xs text-slate-600 tabular-nums">
                    {rating > 0 ? `${rating} / 5` : 'Select rating'}
                  </span>
                </div>
                {errors.rating && (
                  <p className="mt-1 text-xs text-red-600">{errors.rating}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="testimonialComment"
                  className="block text-sm font-medium text-[#0B1F3A] mb-1.5"
                >
                  Comment <span className="text-[#D96B27]">*</span>
                </label>
                <textarea
                  id="testimonialComment"
                  name="testimonialComment"
                  rows={5}
                  placeholder="Tell us about your experience with Wright Brothers Roofing..."
                  value={comment}
                  onChange={(e) => {
                    setComment(e.target.value);
                    if (errors.comment) setErrors((prev) => ({ ...prev, comment: undefined }));
                  }}
                  className={`w-full px-3.5 py-2.5 rounded-lg border text-sm bg-white text-[#253247] focus:outline-none focus:ring-2 focus:ring-[#D96B27] ${
                    errors.comment ? 'border-red-500' : 'border-slate-300'
                  }`}
                />
                {errors.comment && (
                  <p className="mt-1 text-xs text-red-600">{errors.comment}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={status.type === 'submitting'}
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[#0B1F3A] hover:bg-[#102A4C] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {status.type === 'submitting' ? 'Submitting...' : 'Submit'}
              </button>
            </form>
          </div>
        </div>
      </section>

      <ContactCtaBand />
    </>
  );
}
