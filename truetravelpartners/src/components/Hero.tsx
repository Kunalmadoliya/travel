import BookingCard from "./BookingCard";
import { ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden bg-deep">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        poster="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920&q=80&auto=format&fit=crop"
      >
        <source
          src="https://videos.pexels.com/video-files/2169880/2169880-uhd_3840_2160_30fps.mp4"
          type="video/mp4"
        />
      </video>

      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/15 to-black/70" />

      <div className="relative z-10 flex min-h-[100svh] flex-col">
        <div className="container-x flex-1 flex flex-col justify-end pb-[260px] md:pb-[200px] pt-32">
          <p className="eyebrow text-white/70 rise">True Travel Partners — Est. 2014</p>
          <h1 className="h-display text-white mt-5 max-w-[18ch] rise-2">
            Travel Better.<br />Experience More.
          </h1>
          <p className="mt-6 max-w-[52ch] text-[15.5px] md:text-[17px] leading-relaxed text-white/80 rise-3">
            Premium travel experiences and luxury rentals designed for modern journeys —
            curated stays, chauffeured drives, and the kind of details you remember.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3 rise-4">
            <a
              href="#destinations"
              className="btn-primary bg-white !text-ink hover:!bg-white/90"
              style={{ background: "#fff", color: "var(--ink)" }}
            >
              Plan Your Journey
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a href="#cars" className="btn-ghost">
              Rent A Luxury Car
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 md:bottom-10 inset-x-0 px-6">
          <BookingCard />
        </div>
      </div>
    </section>
  );
}
