'use client';

import { useEffect, useRef, useState } from 'react';

const stats = [
  { value: 12800, label: 'Trips Delivered', suffix: '+' },
  { value: 64, label: 'Cities Covered', suffix: '' },
  { value: 340, label: 'Partner Hotels', suffix: '+' },
  { value: 4.9, label: 'Avg Rating', suffix: '' },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const isDecimal = value % 1 !== 0;
          const duration = 1500;
          const steps = 60;
          const increment = value / steps;
          let current = 0;
          const interval = setInterval(() => {
            current += increment;
            if (current >= value) {
              current = value;
              clearInterval(interval);
            }
            setCount(isDecimal ? Math.round(current * 10) / 10 : Math.floor(current));
          }, duration / steps);
        }
      },
      { threshold: 0.4 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="section-py bg-warm">
      <div className="container-travel">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden">
              <img
                src="https://images.pexels.com/photos/3155666/pexels-photo-3155666.jpeg?auto=compress&cs=tinysrgb&w=900"
                alt="Luxury travel experience"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating card */}
            <div className="absolute bottom-6 -right-4 md:-right-8 bg-white rounded-2xl shadow-card p-5 max-w-[160px]">
              <p className="text-2xl font-semibold text-ink">8+ yrs</p>
              <p className="text-sm text-muted mt-0.5 leading-snug">of crafting perfect journeys</p>
            </div>
          </div>

          {/* Text */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-sand mb-4">Our Story</p>
            <h2 className="text-heading text-ink mb-6">
              Built by travelers,<br />for discerning travelers.
            </h2>
            <p className="text-muted leading-relaxed mb-4">
              True Travel Partners was founded on a simple belief: great travel shouldn't be complicated. We combine deep destination knowledge with white-glove service to create journeys that are as effortless as they are extraordinary.
            </p>
            <p className="text-muted leading-relaxed mb-10">
              From a weekend coastal drive to a multi-country expedition, our team handles every detail — so you can focus on the moments that matter.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat) => (
                <div key={stat.label} className="border-l-2 border-sand pl-4">
                  <p className="text-2xl font-semibold text-ink">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="text-sm text-muted mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
