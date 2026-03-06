import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import Menu from "@/components/Menu";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function MenuPage() {
  return (
    <>
      <Navbar />
      <div className="pt-20">
        <PageHero
          tag="Culinary Experience"
          title="Our Menu"
          subtitle="Seasonal ingredients, bold spices, and classical technique — curated by Chef Aria Mehta."
          image="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920&q=80"
        />
      </div>

      {/* Info bar */}
      <div
        className="py-6 px-6 text-center text-xs tracking-widest uppercase"
        style={{ backgroundColor: "var(--dark-card)", borderBottom: "1px solid var(--dark-border)", color: "var(--text-muted)" }}
      >
        Menu changes seasonally &bull; Please inform us of allergies &bull; Prices exclude tax &amp; service
      </div>

      <Menu />

      {/* Wine & pairing note */}
      <section className="py-24 px-6" style={{ backgroundColor: "var(--dark-card)" }}>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs tracking-[0.35em] uppercase mb-4" style={{ color: "var(--gold)" }}>Sommelier Selection</p>
            <h2 className="text-3xl font-light mb-6" style={{ fontFamily: "var(--font-playfair), serif" }}>
              Wine &amp; Pairing
            </h2>
            <div className="mb-6" style={{ width: 60, height: 1, backgroundColor: "var(--gold)" }} />
            <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--text-muted)" }}>
              Our sommelier Priya Nair has curated a 400-label cellar spanning old-world classics and
              exciting new-world discoveries. Ask your server for a personalised pairing — we&apos;ll
              match every dish to its perfect glass.
            </p>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              We also offer a six-course Chef&apos;s Tasting Menu with optional wine flight — available
              Tuesday through Saturday, from 6 PM. Advance reservation recommended.
            </p>
          </div>
          <div className="relative overflow-hidden" style={{ height: 380 }}>
            <img
              src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&q=80"
              alt="Wine selection"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 text-center">
        <p className="text-sm mb-8" style={{ color: "var(--text-muted)" }}>
          Ready to experience it in person?
        </p>
        <Link href="/reservations" className="btn-gold px-16">Reserve a Table</Link>
      </section>

      <Footer />
    </>
  );
}
