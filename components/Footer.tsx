"use client";

export default function Footer() {
  return (
    <footer id="contact" style={{ backgroundColor: "#050505", borderTop: "1px solid var(--dark-border)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-1">
            <h3
              className="text-2xl tracking-widest mb-4"
              style={{
                fontFamily: "var(--font-playfair), serif",
                color: "var(--gold)",
              }}
            >
              Urban Spice
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              A premium dining destination where bold flavors meet refined elegance.
            </p>
          </div>

          {/* Visit */}
          <div>
            <p
              className="text-xs tracking-widest uppercase mb-6"
              style={{ color: "var(--gold)" }}
            >
              Visit Us
            </p>
            <address className="not-italic text-sm leading-loose" style={{ color: "var(--text-muted)" }}>
              42 Spice Lane<br />
              Manhattan, NY 10001<br />
              United States
            </address>
          </div>

          {/* Hours */}
          <div>
            <p
              className="text-xs tracking-widest uppercase mb-6"
              style={{ color: "var(--gold)" }}
            >
              Hours
            </p>
            <ul className="text-sm space-y-2" style={{ color: "var(--text-muted)" }}>
              <li className="flex justify-between gap-8">
                <span>Mon – Thu</span>
                <span>12pm – 10pm</span>
              </li>
              <li className="flex justify-between gap-8">
                <span>Fri – Sat</span>
                <span>12pm – 11pm</span>
              </li>
              <li className="flex justify-between gap-8">
                <span>Sunday</span>
                <span>1pm – 9pm</span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p
              className="text-xs tracking-widest uppercase mb-6"
              style={{ color: "var(--gold)" }}
            >
              Contact
            </p>
            <ul className="text-sm space-y-3" style={{ color: "var(--text-muted)" }}>
              <li>+1 (212) 555-0147</li>
              <li>hello@urbanspice.com</li>
            </ul>
            {/* Social icons */}
            <div className="flex gap-4 mt-6">
              {["IG", "FB", "TW"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="text-xs tracking-wider transition-colors duration-200"
                  style={{ color: "var(--text-muted)" }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "var(--gold)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "var(--text-muted)")
                  }
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: 1, backgroundColor: "var(--dark-border)" }} />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8">
          <p className="text-xs tracking-wider" style={{ color: "var(--text-muted)" }}>
            &copy; {new Date().getFullYear()} Urban Spice. All rights reserved.
          </p>
          <div className="flex gap-8">
            {["Privacy Policy", "Terms of Service"].map((l) => (
              <a
                key={l}
                href="#"
                className="text-xs tracking-wider transition-colors duration-200"
                style={{ color: "var(--text-muted)" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--gold)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--text-muted)")
                }
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
