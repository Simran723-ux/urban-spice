import Link from "next/link";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";

const timeline = [
  { year: "2009", event: "Urban Spice opens in Manhattan's Flatiron District." },
  { year: "2012", event: "First Michelin Star awarded. Chef Aria joins as Head Chef." },
  { year: "2015", event: "Second and Third Michelin Stars — a defining moment." },
  { year: "2019", event: "Expansion: private dining wing and rooftop bar launch." },
  { year: "2024", event: "Named #4 on World's 50 Best Restaurants list." },
];

const values = [
  {
    title: "Sourcing",
    description:
      "Every ingredient is hand-selected — from heritage grain farms in Vermont to small-boat fishermen off the Maine coast. We source with conscience.",
  },
  {
    title: "Craft",
    description:
      "Technique is our foundation. Classical French training fused with the instinctive boldness of South Asian cooking defines our kitchen's language.",
  },
  {
    title: "Hospitality",
    description:
      "A great meal is about more than food. From the first greeting to the final bite, we craft every moment with warmth and attention.",
  },
];

const team = [
  {
    name: "Aria Mehta",
    role: "Executive Chef & Co-Founder",
    bio: "Trained at Le Cordon Bleu Paris, with stints at Nobu Tokyo and The Fat Duck. Aria's cooking is her autobiography.",
    img: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=600&q=80",
  },
  {
    name: "James Holloway",
    role: "Head Pastry Chef",
    bio: "A wizard with chocolate and spice, James brings a scientific precision to dessert that borders on the poetic.",
    img: "https://images.unsplash.com/photo-1581299894007-aaa50297cf16?w=600&q=80",
  },
  {
    name: "Priya Nair",
    role: "Sommelier",
    bio: "A Master Sommelier with a gift for finding the unexpected pairing. Priya's wine list has won three consecutive awards.",
    img: "https://images.unsplash.com/photo-1567529684892-09290a1b2d05?w=600&q=80",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <div className="pt-20">
        <PageHero
          tag="Who We Are"
          title="Our Story"
          subtitle="A restaurant born of obsession — with flavour, craft, and the people we serve."
          image="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=1920&q=80"
        />
      </div>

      {/* ── INTRO ──────────────────────────────────────────── */}
      <section className="py-24 px-6">
        <FadeIn className="max-w-3xl mx-auto text-center">
          <p className="text-xs tracking-[0.35em] uppercase mb-6" style={{ color: "var(--gold)" }}>Philosophy</p>
          <h2 className="text-3xl md:text-4xl font-light leading-relaxed mb-8" style={{ fontFamily: "var(--font-playfair), serif" }}>
            &ldquo;Food is the most universal form of love. At Urban Spice, we cook with both.&rdquo;
          </h2>
          <div className="mx-auto mb-8" style={{ width: 60, height: 1, backgroundColor: "var(--gold)" }} />
          <p className="text-sm leading-loose" style={{ color: "var(--text-muted)" }}>
            — Chef Aria Mehta
          </p>
        </FadeIn>
      </section>

      {/* ── VALUES ─────────────────────────────────────────── */}
      <section className="py-24 px-6" style={{ backgroundColor: "var(--dark-card)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.35em] uppercase mb-4" style={{ color: "var(--gold)" }}>What We Stand For</p>
            <h2 className="text-3xl md:text-4xl font-light" style={{ fontFamily: "var(--font-playfair), serif" }}>Our Values</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-px" style={{ backgroundColor: "var(--dark-border)" }}>
            {values.map((v, i) => (
              <FadeIn key={v.title} delay={i * 0.12} direction="up">
              <div className="p-10 h-full" style={{ backgroundColor: "var(--dark-card)" }}>
                <h3
                  className="text-xl mb-6 pb-4"
                  style={{
                    fontFamily: "var(--font-playfair), serif",
                    color: "var(--gold)",
                    borderBottom: "1px solid var(--dark-border)",
                  }}
                >
                  {v.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{v.description}</p>
              </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── TIMELINE ───────────────────────────────────────── */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.35em] uppercase mb-4" style={{ color: "var(--gold)" }}>Our Journey</p>
            <h2 className="text-3xl md:text-4xl font-light" style={{ fontFamily: "var(--font-playfair), serif" }}>Milestones</h2>
            <div className="mx-auto mt-6" style={{ width: 60, height: 1, backgroundColor: "var(--gold)" }} />
          </div>
          <div className="relative">
            <div
              className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px"
              style={{ backgroundColor: "var(--dark-border)" }}
            />
            {timeline.map((item, i) => (
              <div
                key={item.year}
                className={`relative flex items-center gap-8 mb-12 ${i % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
              >
                <div className={`flex-1 ${i % 2 === 0 ? "text-right" : "text-left"}`}>
                  <p
                    className="text-2xl mb-2"
                    style={{ fontFamily: "var(--font-playfair), serif", color: "var(--gold)" }}
                  >
                    {item.year}
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{item.event}</p>
                </div>
                <div
                  className="shrink-0 w-4 h-4 rounded-full border-2 z-10"
                  style={{ borderColor: "var(--gold)", backgroundColor: "var(--dark)" }}
                />
                <div className="flex-1" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAM ───────────────────────────────────────────── */}
      <section className="py-24 px-6" style={{ backgroundColor: "var(--dark-card)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.35em] uppercase mb-4" style={{ color: "var(--gold)" }}>The People</p>
            <h2 className="text-3xl md:text-4xl font-light" style={{ fontFamily: "var(--font-playfair), serif" }}>Meet the Team</h2>
            <div className="mx-auto mt-6" style={{ width: 60, height: 1, backgroundColor: "var(--gold)" }} />
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <FadeIn key={member.name} delay={i * 0.15} direction="up">
              <div className="group">
                <div className="relative overflow-hidden mb-6" style={{ height: 360 }}>
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ backgroundColor: "rgba(201,169,110,0.08)" }}
                  />
                </div>
                <p className="text-xs tracking-widest uppercase mb-1" style={{ color: "var(--gold)" }}>{member.role}</p>
                <h3 className="text-xl mb-3" style={{ fontFamily: "var(--font-playfair), serif" }}>{member.name}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{member.bio}</p>
              </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────── */}
      <section className="py-24 px-6 text-center">
        <p className="text-xs tracking-[0.35em] uppercase mb-4" style={{ color: "var(--gold)" }}>Experience It</p>
        <h2 className="text-3xl md:text-4xl font-light mb-8" style={{ fontFamily: "var(--font-playfair), serif" }}>
          Come Dine With Us
        </h2>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/reservations" className="btn-gold">Reserve a Table</Link>
          <Link href="/menu" className="btn-outline">View Menu</Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
