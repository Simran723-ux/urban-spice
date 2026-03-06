"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";

const inputStyle: React.CSSProperties = {
  width: "100%",
  backgroundColor: "transparent",
  border: "none",
  borderBottom: "1px solid #1e1e1e",
  color: "#f5f0e8",
  padding: "0.75rem 0",
  fontSize: "0.875rem",
  outline: "none",
  fontFamily: "var(--font-inter), sans-serif",
  transition: "border-color 0.2s",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "0.65rem",
  letterSpacing: "0.25em",
  textTransform: "uppercase" as const,
  color: "var(--text-muted)",
  marginBottom: "0.25rem",
};

const contactInfo = [
  {
    label: "Address",
    lines: ["42 Spice Lane", "Manhattan, NY 10001", "United States"],
  },
  {
    label: "Phone",
    lines: ["+1 (212) 555-0147", "Reservations & Enquiries"],
  },
  {
    label: "Email",
    lines: ["hello@urbanspice.com", "events@urbanspice.com"],
  },
  {
    label: "Hours",
    lines: ["Mon–Thu  12pm – 10pm", "Fri–Sat   12pm – 11pm", "Sunday    1pm – 9pm"],
  },
];

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <>
      <Navbar />
      <div className="pt-20">
        <PageHero
          tag="Get In Touch"
          title="Contact Us"
          subtitle="We'd love to hear from you — whether it's a question, a special request, or a private event enquiry."
          image="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1920&q=80"
        />
      </div>

      {/* Contact grid */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20">
          {/* Info */}
          <div>
            <p className="text-xs tracking-[0.35em] uppercase mb-6" style={{ color: "var(--gold)" }}>Find Us</p>
            <h2 className="text-3xl font-light mb-8" style={{ fontFamily: "var(--font-playfair), serif" }}>
              We&apos;re Always Here
            </h2>
            <div className="mb-10" style={{ width: 60, height: 1, backgroundColor: "var(--gold)" }} />

            <div className="grid grid-cols-2 gap-8 mb-12">
              {contactInfo.map((info) => (
                <div key={info.label}>
                  <p className="text-xs tracking-widest uppercase mb-3" style={{ color: "var(--gold)" }}>{info.label}</p>
                  {info.lines.map((line) => (
                    <p key={line} className="text-sm leading-loose" style={{ color: "var(--text-muted)", fontFamily: "monospace" }}>{line}</p>
                  ))}
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div
              className="relative overflow-hidden flex items-center justify-center"
              style={{ height: 280, backgroundColor: "var(--dark-card)", border: "1px solid var(--dark-border)" }}
            >
              <div
                className="absolute inset-0 bg-cover bg-center opacity-30"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&q=60')" }}
              />
              <div className="relative z-10 text-center px-6">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-3"
                  style={{ border: "1px solid var(--gold)" }}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ stroke: "var(--gold)" }}>
                    <path d="M8 1C5.2 1 3 3.2 3 6c0 4 5 9 5 9s5-5 5-9c0-2.8-2.2-5-5-5z" strokeWidth="1" />
                    <circle cx="8" cy="6" r="1.5" strokeWidth="1" />
                  </svg>
                </div>
                <p className="text-xs tracking-widest uppercase" style={{ color: "var(--gold)" }}>42 Spice Lane, Manhattan</p>
                <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>New York, NY 10001</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div>
            <p className="text-xs tracking-[0.35em] uppercase mb-6" style={{ color: "var(--gold)" }}>Send a Message</p>
            <h2 className="text-3xl font-light mb-8" style={{ fontFamily: "var(--font-playfair), serif" }}>
              Write to Us
            </h2>
            <div className="mb-10" style={{ width: 60, height: 1, backgroundColor: "var(--gold)" }} />

            {sent ? (
              <div
                className="py-16 px-8 text-center"
                style={{ border: "1px solid var(--dark-border)" }}
              >
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5"
                  style={{ border: "1px solid var(--gold)" }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" style={{ stroke: "var(--gold)" }}>
                    <polyline points="4,12 9,17 20,6" strokeWidth="1.5" />
                  </svg>
                </div>
                <h3 className="text-xl font-light mb-3" style={{ fontFamily: "var(--font-playfair), serif" }}>Message Sent</h3>
                <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                  Thank you, {form.name}. We&apos;ll be in touch within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="flex flex-col gap-10">
                <div className="grid md:grid-cols-2 gap-10">
                  <div>
                    <label style={labelStyle}>Your Name</label>
                    <input type="text" name="name" required placeholder="John Smith" value={form.name} onChange={handleChange} style={inputStyle} />
                  </div>
                  <div>
                    <label style={labelStyle}>Email Address</label>
                    <input type="email" name="email" required placeholder="john@example.com" value={form.email} onChange={handleChange} style={inputStyle} />
                  </div>
                </div>
                <div>
                  <label style={labelStyle}>Subject</label>
                  <select
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    style={{ ...inputStyle, appearance: "none", backgroundColor: "transparent", cursor: "pointer" }}
                  >
                    <option value="" style={{ backgroundColor: "#111" }}>Select a topic</option>
                    <option value="general" style={{ backgroundColor: "#111" }}>General Enquiry</option>
                    <option value="private" style={{ backgroundColor: "#111" }}>Private Events</option>
                    <option value="press" style={{ backgroundColor: "#111" }}>Press & Media</option>
                    <option value="feedback" style={{ backgroundColor: "#111" }}>Feedback</option>
                    <option value="careers" style={{ backgroundColor: "#111" }}>Careers</option>
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Message</label>
                  <textarea
                    name="message"
                    rows={5}
                    required
                    placeholder="Tell us how we can help..."
                    value={form.message}
                    onChange={handleChange}
                    style={{ ...inputStyle, resize: "none" }}
                  />
                </div>
                <div>
                  <button type="submit" className="btn-gold px-14">Send Message</button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Social / press */}
      <section className="py-20 px-6 text-center" style={{ backgroundColor: "var(--dark-card)", borderTop: "1px solid var(--dark-border)" }}>
        <p className="text-xs tracking-[0.35em] uppercase mb-4" style={{ color: "var(--gold)" }}>Follow Our Journey</p>
        <h2 className="text-2xl font-light mb-8" style={{ fontFamily: "var(--font-playfair), serif" }}>
          @urbanspicenyc
        </h2>
        <div className="flex justify-center gap-8">
          {["Instagram", "Facebook", "Twitter"].map((s) => (
            <a
              key={s}
              href="#"
              className="text-xs tracking-widest uppercase transition-colors duration-200"
              style={{ color: "var(--text-muted)" }}
            >
              {s}
            </a>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
