import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import Reservation from "@/components/Reservation";
import Footer from "@/components/Footer";

const faqs = [
  {
    q: "How far in advance should I book?",
    a: "We recommend booking at least 3–5 days ahead for weekday dining, and 1–2 weeks for Friday and Saturday evenings.",
  },
  {
    q: "Do you accommodate dietary requirements?",
    a: "Absolutely. Please note any dietary needs or allergies in your reservation and our kitchen will prepare accordingly.",
  },
  {
    q: "What is your cancellation policy?",
    a: "We ask for at least 24 hours' notice for cancellations. No-shows may be subject to a $30 per person charge.",
  },
  {
    q: "Can I host a private event?",
    a: "Yes — our private dining room seats up to 20 guests. Contact us directly to discuss bespoke menus and arrangements.",
  },
];

export default function ReservationsPage() {
  return (
    <>
      <Navbar />
      <div className="pt-20">
        <PageHero
          tag="Join Us"
          title="Reservations"
          subtitle="Secure your table at Urban Spice — and let us take care of everything else."
          image="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80"
        />
      </div>

      <Reservation />

      {/* Info cards */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-px" style={{ backgroundColor: "var(--dark-border)" }}>
          {[
            { label: "Location", lines: ["42 Spice Lane", "Manhattan, NY 10001"] },
            { label: "Hours", lines: ["Mon–Thu: 12pm – 10pm", "Fri–Sat: 12pm – 11pm", "Sunday: 1pm – 9pm"] },
            { label: "Reservations", lines: ["+1 (212) 555-0147", "hello@urbanspice.com"] },
          ].map((card) => (
            <div key={card.label} className="p-10" style={{ backgroundColor: "var(--dark)" }}>
              <p className="text-xs tracking-widest uppercase mb-4" style={{ color: "var(--gold)" }}>{card.label}</p>
              {card.lines.map((line) => (
                <p key={line} className="text-sm leading-loose" style={{ color: "var(--text-muted)" }}>{line}</p>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6" style={{ backgroundColor: "var(--dark-card)" }}>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.35em] uppercase mb-4" style={{ color: "var(--gold)" }}>Need to Know</p>
            <h2 className="text-3xl font-light" style={{ fontFamily: "var(--font-playfair), serif" }}>
              Frequently Asked Questions
            </h2>
            <div className="mx-auto mt-6" style={{ width: 60, height: 1, backgroundColor: "var(--gold)" }} />
          </div>
          <div className="flex flex-col gap-8">
            {faqs.map((faq) => (
              <div
                key={faq.q}
                className="pb-8"
                style={{ borderBottom: "1px solid var(--dark-border)" }}
              >
                <h3 className="text-base font-medium mb-3" style={{ fontFamily: "var(--font-playfair), serif" }}>
                  {faq.q}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
