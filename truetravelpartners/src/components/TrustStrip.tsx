export default function TrustStrip() {
  const partners = [
    "Conde Nast Traveler",
    "Forbes Travel Guide",
    "World Travel Awards",
    "Virtuoso Partner",
    "ASTA Member",
    "TripAdvisor Cert.",
  ];

  return (
    <section className="border-y border-hairline bg-white py-5">
      <div className="container-travel">
        <div className="flex items-center gap-8 overflow-x-auto scrollbar-hide">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-muted flex-shrink-0">
            Recognized by
          </span>
          <div className="flex items-center gap-8 flex-shrink-0">
            {partners.map((p) => (
              <span
                key={p}
                className="text-sm font-medium text-muted/50 whitespace-nowrap"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
