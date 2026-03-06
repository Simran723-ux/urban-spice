import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";
import Link from "next/link";

const images = [
  { src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=900&q=80", alt: "Elegant plated dish", tall: true, wide: false },
  { src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&q=80", alt: "Gourmet food close-up", tall: false, wide: false },
  { src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=900&q=80", alt: "Restaurant interior", tall: false, wide: false },
  { src: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=900&q=80", alt: "Fine dining plate", tall: true, wide: false },
  { src: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=900&q=80", alt: "Chef's creation", tall: false, wide: false },
  { src: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=900&q=80", alt: "Vibrant ingredient spread", tall: false, wide: false },
  { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=80", alt: "Ambient dining room", tall: false, wide: true },
  { src: "https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=900&q=80", alt: "Dessert artistry", tall: false, wide: false },
  { src: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=900&q=80", alt: "Cocktail bar", tall: false, wide: false },
];

export default function GalleryPage() {
  return (
    <>
      <Navbar />
      <div className="pt-20">
        <PageHero
          tag="Visual Journey"
          title="Our Gallery"
          subtitle="A glimpse into the world of Urban Spice — from kitchen to table."
          image="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1920&q=80"
        />
      </div>

      {/* Masonry grid */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div
            className="grid grid-cols-2 md:grid-cols-3 gap-3"
            style={{ gridAutoRows: "240px" }}
          >
            {images.map((img, i) => (
              <FadeIn
                key={i}
                delay={i * 0.07}
                direction="up"
                style={{
                  gridRow: img.tall ? "span 2" : "span 1",
                  gridColumn: img.wide ? "span 2" : "span 1",
                }}
              >
              <div
                className="relative overflow-hidden group w-full h-full"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end p-6"
                  style={{ background: "linear-gradient(to top, rgba(10,10,10,0.7) 0%, transparent 60%)" }}
                >
                  <p className="text-xs tracking-widest uppercase translate-y-2 group-hover:translate-y-0 transition-transform duration-300" style={{ color: "var(--gold)" }}>
                    {img.alt}
                  </p>
                </div>
              </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Atmosphere section */}
      <section className="py-24 px-6" style={{ backgroundColor: "var(--dark-card)" }}>
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs tracking-[0.35em] uppercase mb-4" style={{ color: "var(--gold)" }}>The Ambiance</p>
          <h2 className="text-3xl md:text-4xl font-light mb-6" style={{ fontFamily: "var(--font-playfair), serif" }}>
            Designed for Moments
          </h2>
          <div className="mx-auto mb-8" style={{ width: 60, height: 1, backgroundColor: "var(--gold)" }} />
          <p className="text-sm leading-loose mb-4" style={{ color: "var(--text-muted)" }}>
            Every corner of Urban Spice was designed by award-winning studio Atelier Noir — a space that
            balances warmth and drama, intimacy and grandeur. Soft candlelight, hand-crafted ceramics, and
            bespoke fixtures create a setting worthy of the food it frames.
          </p>
          <p className="text-sm leading-loose mb-12" style={{ color: "var(--text-muted)" }}>
            From our main dining room to the private cave &agrave; vin, every seat tells a story.
          </p>
          <Link href="/reservations" className="btn-gold">Reserve Your Table</Link>
        </div>
      </section>

      {/* Private events strip */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="relative overflow-hidden" style={{ height: 400 }}>
            <img
              src="https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=900&q=80"
              alt="Private event dining"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <p className="text-xs tracking-[0.35em] uppercase mb-4" style={{ color: "var(--gold)" }}>Private Events</p>
            <h2 className="text-3xl font-light mb-6" style={{ fontFamily: "var(--font-playfair), serif" }}>
              Celebrate in Style
            </h2>
            <div className="mb-6" style={{ width: 60, height: 1, backgroundColor: "var(--gold)" }} />
            <p className="text-sm leading-relaxed mb-8" style={{ color: "var(--text-muted)" }}>
              Our private dining room seats up to 20 guests and is available for corporate dinners,
              celebrations, and bespoke events. Our events team will design a custom menu and experience
              tailored entirely to you.
            </p>
            <Link href="/contact" className="btn-outline">Enquire Now</Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
