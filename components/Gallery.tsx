const images = [
  {
    src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80",
    alt: "Elegant plated dish",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
    alt: "Gourmet food close-up",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80",
    alt: "Restaurant interior",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=800&q=80",
    alt: "Fine dining plate",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&q=80",
    alt: "Chef's creation",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&q=80",
    alt: "Vibrant ingredient spread",
    tall: false,
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p
            className="text-xs tracking-[0.35em] uppercase mb-4"
            style={{ color: "var(--gold)" }}
          >
            Visual Journey
          </p>
          <h2
            className="text-4xl md:text-5xl font-light"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Our Gallery
          </h2>
          <div
            className="mx-auto mt-6"
            style={{ width: 60, height: 1, backgroundColor: "var(--gold)" }}
          />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 auto-rows-[200px] md:auto-rows-[260px]">
          {images.map((img, i) => (
            <div
              key={i}
              className="relative overflow-hidden group"
              style={{ gridRow: img.tall ? "span 2" : "span 1" }}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Hover overlay */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                style={{ backgroundColor: "rgba(10,10,10,0.55)" }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ border: "1px solid var(--gold)" }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    style={{ stroke: "var(--gold)" }}
                  >
                    <line x1="8" y1="2" x2="8" y2="14" strokeWidth="1.5" />
                    <line x1="2" y1="8" x2="14" y2="8" strokeWidth="1.5" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
