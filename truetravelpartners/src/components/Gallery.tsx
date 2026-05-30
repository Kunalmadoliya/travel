const galleryImages = [
    {
      src: 'https://images.pexels.com/photos/1285625/pexels-photo-1285625.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Amalfi Coast cliffside road',
      caption: 'Amalfi Coast, Italy',
      tall: true,
    },
    {
      src: 'https://images.pexels.com/photos/1371360/pexels-photo-1371360.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Overwater villa in the Maldives',
      caption: 'Maldives',
      tall: false,
    },
    {
      src: 'https://images.pexels.com/photos/3155666/pexels-photo-3155666.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Coastal mountain road',
      caption: 'French Riviera',
      tall: false,
    },
    {
      src: 'https://images.pexels.com/photos/2101137/pexels-photo-2101137.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Snow-capped Alps',
      caption: 'Swiss Alps',
      tall: true,
    },
    {
      src: 'https://images.pexels.com/photos/1010657/pexels-photo-1010657.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Santorini white buildings',
      caption: 'Santorini, Greece',
      tall: false,
    },
    {
      src: 'https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Bali rice terrace',
      caption: 'Bali, Indonesia',
      tall: false,
    },
    {
      src: 'https://images.pexels.com/photos/417173/pexels-photo-417173.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Patagonian glacier',
      caption: 'Patagonia, Argentina',
      tall: true,
    },
    {
      src: 'https://images.pexels.com/photos/1592384/pexels-photo-1592384.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Luxury car on mountain pass',
      caption: 'Dolomites, Italy',
      tall: false,
    },
    {
      src: 'https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Luxury sedan interior',
      caption: 'Mercedes S-Class',
      tall: false,
    },
  ];
  
  export default function Gallery() {
    return (
      <section className="section-py bg-warm">
        <div className="container-travel">
          <div className="mb-10">
            <p className="text-sm font-semibold uppercase tracking-widest text-sand mb-3">Gallery</p>
            <h2 className="text-heading text-ink">Moments Worth Capturing</h2>
          </div>
  
          {/* Masonry columns */}
          <div className="columns-2 md:columns-3 gap-4 space-y-4">
            {galleryImages.map((img) => (
              <div
                key={img.caption}
                className="relative group overflow-hidden rounded-2xl break-inside-avoid"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className={`w-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ${
                    img.tall ? 'aspect-[3/4]' : 'aspect-square'
                  }`}
                />
                <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/30 transition-all duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white text-sm font-medium">{img.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
  