import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";
import Hero from "@/components/Hero";

const menuTeaser = [
  {
    name: "Wagyu Striploin",
    description: "A5 Wagyu, red wine jus, bone marrow butter, crispy shallots",
    price: "$95",
    tag: "Signature",
  },
  {
    name: "Saffron Bisque",
    description: "Velvety lobster bisque, saffron cream, micro herbs, toasted brioche",
    price: "$22",
    tag: "Chef's Pick",
  },
  {
    name: "Dark Chocolate Fondant",
    description: "70% Valrhona, salted caramel core, vanilla bean ice cream",
    price: "$18",
    tag: "Dessert",
  },
];

const galleryTeaser = [
  "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=80",
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80",
  "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80",
  "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=600&q=80",
];

const features = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M14 3C8 3 3 8 3 14s5 11 11 11 11-5 11-11S20 3 14 3z" />
        <path d="M14 8v6l4 2" />
      </svg>
    ),
    title: "Open Daily",
    desc: "Lunch & Dinner, 7 days a week",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M14 2l3 7h7l-6 4.5 2.5 7.5L14 17l-6.5 4 2.5-7.5L4 9h7z" />
      </svg>
    ),
    title: "3 Michelin Stars",
    desc: "Recognised excellence since 2015",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1">
        <circle cx="14" cy="10" r="5" />
        <path d="M4 24c0-5.5 4.5-10 10-10s10 4.5 10 10" />
      </svg>
    ),
    title: "Private Dining",
    desc: "Exclusive rooms for up to 20 guests",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M5 8h18M5 14h18M5 20h10" />
      </svg>
    ),
    title: "Seasonal Menu",
    desc: "Refreshed every quarter by Chef Aria",
  },
];

export default function Home() {
  return (
    <>
      <Navbar />

      {/* ── HERO ──────────────────────────────────────────── */}
      <Hero />

      {/* ── FEATURES BAR ──────────────────────────────────── */}
      <section style={{ backgroundColor: "var(--dark-card)", borderTop: "1px solid var(--dark-border)", borderBottom: "1px solid var(--dark-border)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <FadeIn key={f.title} delay={i * 0.1} direction="up">
              <div className="flex flex-col items-center text-center gap-3">
                <span style={{ color: "var(--gold)" }}>{f.icon}</span>
                <p className="text-sm font-medium" style={{ fontFamily: "var(--font-playfair), serif" }}>{f.title}</p>
                <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>{f.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ── ABOUT TEASER ──────────────────────────────────── */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <FadeIn direction="right">
            <div className="relative overflow-hidden" style={{ height: 500 }}>
              <img
                src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=800&q=80"
                alt="Chef Aria Mehta"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute bottom-0 left-0 right-0 px-8 py-6"
                style={{ background: "linear-gradient(to top, rgba(10,10,10,0.9), transparent)" }}
              >
                <p className="text-xs tracking-widest uppercase" style={{ color: "var(--gold)" }}>Executive Chef</p>
                <p className="text-xl mt-1" style={{ fontFamily: "var(--font-playfair), serif" }}>Aria Mehta</p>
              </div>
            </div>
          </FadeIn>
          <FadeIn direction="left" delay={0.15}>
            <div>
              <p className="text-xs tracking-[0.35em] uppercase mb-4" style={{ color: "var(--gold)" }}>Our Story</p>
              <h2 className="text-4xl md:text-5xl font-light leading-snug mb-8" style={{ fontFamily: "var(--font-playfair), serif" }}>
                Passion Plated<br /><em>with Precision</em>
              </h2>
              <div className="mb-8" style={{ width: 60, height: 1, backgroundColor: "var(--gold)" }} />
              <p className="text-base leading-relaxed mb-6" style={{ color: "var(--text-muted)" }}>
                Born from a love of bold, layered spices and modern culinary artistry, Urban Spice
                has been a landmark of sophisticated dining since 2009. Our philosophy is simple:
                extraordinary ingredients, meticulous craft, genuine warmth.
              </p>
              <p className="text-base leading-relaxed mb-10" style={{ color: "var(--text-muted)" }}>
                Chef Aria Mehta leads our kitchen with over two decades of experience spanning
                Paris, Tokyo, and Mumbai — weaving global influences into a menu that is
                unmistakably Urban Spice.
              </p>
              <Link href="/about" className="btn-outline">Our Full Story</Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── MENU TEASER ───────────────────────────────────── */}
      <section className="py-32 px-6" style={{ backgroundColor: "var(--dark-card)" }}>
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <div className="text-center mb-16">
              <p className="text-xs tracking-[0.35em] uppercase mb-4" style={{ color: "var(--gold)" }}>Culinary Highlights</p>
              <h2 className="text-4xl md:text-5xl font-light" style={{ fontFamily: "var(--font-playfair), serif" }}>
                Featured Dishes
              </h2>
              <div className="mx-auto mt-6" style={{ width: 60, height: 1, backgroundColor: "var(--gold)" }} />
            </div>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-px" style={{ backgroundColor: "var(--dark-border)" }}>
            {menuTeaser.map((item, i) => (
              <FadeIn key={item.name} delay={i * 0.12} direction="up">
                <div className="p-8 flex flex-col gap-4 h-full" style={{ backgroundColor: "var(--dark-card)" }}>
                  <span
                    className="text-xs px-2 py-0.5 tracking-wider uppercase self-start"
                    style={{ border: "1px solid var(--gold)", color: "var(--gold)" }}
                  >
                    {item.tag}
                  </span>
                  <h3 className="text-xl font-medium" style={{ fontFamily: "var(--font-playfair), serif" }}>{item.name}</h3>
                  <p className="text-sm leading-relaxed flex-1" style={{ color: "var(--text-muted)" }}>{item.description}</p>
                  <p className="text-lg" style={{ fontFamily: "var(--font-playfair), serif", color: "var(--gold)" }}>{item.price}</p>
                </div>
              </FadeIn>
            ))}
          </div>
          <FadeIn delay={0.2}>
            <div className="text-center mt-12">
              <Link href="/menu" className="btn-outline">View Full Menu</Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── GALLERY TEASER ────────────────────────────────── */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <p className="text-xs tracking-[0.35em] uppercase mb-4" style={{ color: "var(--gold)" }}>Visual Journey</p>
                <h2 className="text-4xl md:text-5xl font-light" style={{ fontFamily: "var(--font-playfair), serif" }}>Our Gallery</h2>
                <div className="mt-6" style={{ width: 60, height: 1, backgroundColor: "var(--gold)" }} />
              </div>
              <Link href="/gallery" className="btn-outline shrink-0">View All Photos</Link>
            </div>
          </FadeIn>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {galleryTeaser.map((src, i) => (
              <FadeIn key={i} delay={i * 0.1} direction="up">
                <div className="relative overflow-hidden group" style={{ height: 280 }}>
                  <img
                    src={src}
                    alt={`Gallery image ${i + 1}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ backgroundColor: "rgba(10,10,10,0.4)" }}
                  />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── RESERVATION CTA BANNER ────────────────────────── */}
      <section
        className="relative py-32 px-6 text-center overflow-hidden"
        style={{ backgroundColor: "var(--dark-card)" }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=60')" }}
        />
        <FadeIn className="relative z-10 max-w-2xl mx-auto">
          <p className="text-xs tracking-[0.35em] uppercase mb-4" style={{ color: "var(--gold)" }}>Join Us</p>
          <h2 className="text-4xl md:text-5xl font-light mb-6" style={{ fontFamily: "var(--font-playfair), serif" }}>
            Reserve Your<br /><em>Evening</em>
          </h2>
          <div className="mx-auto mb-8" style={{ width: 60, height: 1, backgroundColor: "var(--gold)" }} />
          <p className="text-sm mb-12 leading-relaxed" style={{ color: "var(--text-muted)" }}>
            Whether it&apos;s an intimate dinner for two or a special celebration,
            we&apos;ll craft an experience you&apos;ll never forget.
          </p>
          <Link href="/reservations" className="btn-gold px-16">Make a Reservation</Link>
        </FadeIn>
      </section>

      <Footer />
    </>
  );
}
