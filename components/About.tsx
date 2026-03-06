const stats = [
  { value: "2009", label: "Established" },
  { value: "3", label: "Michelin Stars" },
  { value: "50+", label: "Curated Dishes" },
  { value: "98%", label: "Guest Satisfaction" },
];

export default function About() {
  return (
    <section id="about" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Text */}
          <div>
            <p
              className="text-xs tracking-[0.35em] uppercase mb-4"
              style={{ color: "var(--gold)" }}
            >
              Our Story
            </p>
            <h2
              className="text-4xl md:text-5xl font-light leading-snug mb-8"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              Passion Plated
              <br />
              <em>with Precision</em>
            </h2>

            <div
              className="mb-8"
              style={{ width: 60, height: 1, backgroundColor: "var(--gold)" }}
            />

            <p
              className="text-base leading-relaxed mb-6"
              style={{ color: "var(--text-muted)" }}
            >
              Born from a love of bold, layered spices and modern culinary
              artistry, Urban Spice has been a landmark of sophisticated dining
              since 2009. Our philosophy is simple: extraordinary ingredients,
              meticulous craft, and a genuine warmth that makes every guest feel
              at home.
            </p>
            <p
              className="text-base leading-relaxed mb-10"
              style={{ color: "var(--text-muted)" }}
            >
              Executive Chef Aria Mehta leads our kitchen with over two decades
              of experience spanning Paris, Tokyo, and Mumbai — weaving global
              influences into a menu that is unmistakably, unapologetically
              Urban Spice.
            </p>

            <a href="/menu" className="btn-outline">
              View Our Menu
            </a>
          </div>

          {/* Image + Stats */}
          <div className="flex flex-col gap-6">
            <div className="relative overflow-hidden" style={{ height: 420 }}>
              <img
                src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=800&q=80"
                alt="Chef preparing a dish"
                className="w-full h-full object-cover"
                style={{ filter: "brightness(0.9)" }}
              />
              {/* Gold frame accent */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ border: "1px solid rgba(201,169,110,0.2)" }}
              />
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-4 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="text-center py-4" style={{ borderTop: "1px solid var(--dark-border)" }}>
                  <p
                    className="text-2xl font-light mb-1"
                    style={{
                      fontFamily: "var(--font-playfair), serif",
                      color: "var(--gold)",
                    }}
                  >
                    {s.value}
                  </p>
                  <p
                    className="text-xs tracking-widest uppercase"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
