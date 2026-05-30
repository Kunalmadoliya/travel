'use client';

import useEmblaCarousel from 'embla-carousel-react';
import { useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    quote: 'Every detail was taken care of before we even thought to ask. The car was waiting, the hotel was perfect, and the whole trip felt effortless.',
    name: 'Sarah & James Whitmore',
    role: 'Honeymoon Travelers',
    location: 'London, UK',
  },
  {
    quote: 'I travel for work constantly — True Travel Partners is the only service that understands what "seamless" actually means. The S-Class was immaculate.',
    name: 'Marcus Chen',
    role: 'Executive Director',
    location: 'Singapore',
  },
  {
    quote: 'We booked a custom 10-day Amalfi itinerary. Every restaurant, every villa, every coastal drive was exactly right. Pure luxury without the fuss.',
    name: 'Isabelle Laurent',
    role: 'Lifestyle Blogger',
    location: 'Paris, France',
  },
  {
    quote: 'The 24/7 support actually works. They rearranged our entire schedule when a flight changed, with zero stress on our end. Remarkable service.',
    name: 'David & Priya Nair',
    role: 'Adventure Travelers',
    location: 'Dubai, UAE',
  },
];

export default function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="section-py bg-white">
      <div className="container-travel">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-sand mb-3">Reviews</p>
            <h2 className="text-heading text-ink">What Our Guests Say</h2>
          </div>
          <div className="flex gap-2">
            <button
              onClick={scrollPrev}
              className="w-10 h-10 rounded-full border border-hairline flex items-center justify-center text-ink hover:bg-warm transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={scrollNext}
              className="w-10 h-10 rounded-full border border-hairline flex items-center justify-center text-ink hover:bg-warm transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-5">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="flex-shrink-0 w-[85vw] md:w-[calc(50%-10px)] bg-warm rounded-2xl border border-hairline p-8"
              >
                <span className="block text-5xl leading-none font-serif text-sand/40 mb-4">&ldquo;</span>
                <p className="text-ink leading-relaxed text-base mb-6">{t.quote}</p>
                <div className="border-t border-hairline pt-5">
                  <p className="font-semibold text-sm text-ink">{t.name}</p>
                  <p className="text-sm text-muted mt-0.5">
                    {t.role} &middot; {t.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
