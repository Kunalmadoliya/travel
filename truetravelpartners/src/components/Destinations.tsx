'use client';

import { useState } from 'react';

const tags = ['All', 'Beaches', 'Mountains', 'Adventure', 'Luxury', 'Honeymoon'];

const destinations = [
  {
    name: 'Amalfi Coast',
    country: 'Italy',
    tag: 'Luxury',
    image: 'https://images.pexels.com/photos/1285625/pexels-photo-1285625.jpeg?auto=compress&cs=tinysrgb&w=1200',
    size: 'large',
  },
  {
    name: 'Maldives Overwater',
    country: 'Maldives',
    tag: 'Honeymoon',
    image: 'https://images.pexels.com/photos/1371360/pexels-photo-1371360.jpeg?auto=compress&cs=tinysrgb&w=800',
    size: 'small',
  },
  {
    name: 'Swiss Alps',
    country: 'Switzerland',
    tag: 'Mountains',
    image: 'https://images.pexels.com/photos/2101137/pexels-photo-2101137.jpeg?auto=compress&cs=tinysrgb&w=800',
    size: 'small',
  },
  {
    name: 'Santorini',
    country: 'Greece',
    tag: 'Beaches',
    image: 'https://images.pexels.com/photos/1010657/pexels-photo-1010657.jpeg?auto=compress&cs=tinysrgb&w=1200',
    size: 'large',
  },
  {
    name: 'Patagonia Trek',
    country: 'Argentina',
    tag: 'Adventure',
    image: 'https://images.pexels.com/photos/417173/pexels-photo-417173.jpeg?auto=compress&cs=tinysrgb&w=800',
    size: 'small',
  },
  {
    name: 'Bali Retreat',
    country: 'Indonesia',
    tag: 'Honeymoon',
    image: 'https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg?auto=compress&cs=tinysrgb&w=800',
    size: 'small',
  },
];

export default function Destinations() {
  const [activeTag, setActiveTag] = useState('All');

  const filtered = activeTag === 'All'
    ? destinations
    : destinations.filter((d) => d.tag === activeTag);

  return (
    <section id="destinations" className="section-py">
      <div className="container-travel">
        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-sand mb-3">Destinations</p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2 className="text-heading text-ink">The World, Curated</h2>
            {/* Filter tags */}
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setActiveTag(tag)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all ${
                    activeTag === tag
                      ? 'bg-ink text-white border-ink'
                      : 'border-hairline text-muted hover:border-ink hover:text-ink'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {filtered.slice(0, 6).map((dest, i) => {
            const isLarge = dest.size === 'large' && i % 3 === 0;
            return (
              <div
                key={dest.name}
                className={`relative overflow-hidden rounded-2xl group cursor-pointer ${
                  isLarge ? 'md:col-span-2 aspect-[16/9]' : 'aspect-square'
                }`}
              >
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <span className="inline-block bg-white/20 backdrop-blur-sm text-white text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full mb-2">
                    {dest.tag}
                  </span>
                  <p className="text-white font-semibold text-base leading-tight">{dest.name}</p>
                  <p className="text-white/70 text-sm">{dest.country}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
