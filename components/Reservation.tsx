"use client";

import { useState } from "react";

export default function Reservation() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    requests: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    backgroundColor: "transparent",
    border: "none",
    borderBottom: "1px solid var(--dark-border)",
    color: "var(--text-primary)",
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
    textTransform: "uppercase",
    color: "var(--text-muted)",
    marginBottom: "0.25rem",
  };

  const times = [
    "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM",
    "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM",
    "8:00 PM", "8:30 PM", "9:00 PM",
  ];

  return (
    <section
      id="reservations"
      className="py-32 px-6"
      style={{ backgroundColor: "var(--dark-card)" }}
    >
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p
            className="text-xs tracking-[0.35em] uppercase mb-4"
            style={{ color: "var(--gold)" }}
          >
            Join Us
          </p>
          <h2
            className="text-4xl md:text-5xl font-light"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Reserve a Table
          </h2>
          <div
            className="mx-auto mt-6"
            style={{ width: 60, height: 1, backgroundColor: "var(--gold)" }}
          />
          <p
            className="mt-6 text-sm"
            style={{ color: "var(--text-muted)" }}
          >
            For parties of 8 or more, please call us directly.
          </p>
        </div>

        {submitted ? (
          <div
            className="text-center py-20 px-8"
            style={{ border: "1px solid var(--dark-border)" }}
          >
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
              style={{ border: "1px solid var(--gold)" }}
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 28 28"
                fill="none"
                style={{ stroke: "var(--gold)" }}
              >
                <polyline points="5,14 11,20 23,8" strokeWidth="1.5" />
              </svg>
            </div>
            <h3
              className="text-2xl font-light mb-4"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              Reservation Received
            </h3>
            <p style={{ color: "var(--text-muted)" }} className="text-sm">
              Thank you, {form.name}. We&apos;ll confirm your reservation at{" "}
              {form.email} shortly.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-10">
            <div className="grid md:grid-cols-2 gap-10">
              <div>
                <label style={labelStyle}>Full Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="John Smith"
                  value={form.name}
                  onChange={handleChange}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Email Address</label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="john@example.com"
                  value={form.email}
                  onChange={handleChange}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="+1 (555) 000-0000"
                  value={form.phone}
                  onChange={handleChange}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Number of Guests</label>
                <select
                  name="guests"
                  value={form.guests}
                  onChange={handleChange}
                  style={{
                    ...inputStyle,
                    cursor: "pointer",
                    appearance: "none",
                    backgroundColor: "var(--dark-card)",
                  }}
                >
                  {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                    <option key={n} value={n} style={{ backgroundColor: "#111" }}>
                      {n} {n === 1 ? "Guest" : "Guests"}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label style={labelStyle}>Date</label>
                <input
                  type="date"
                  name="date"
                  required
                  value={form.date}
                  onChange={handleChange}
                  style={{
                    ...inputStyle,
                    colorScheme: "dark",
                  }}
                />
              </div>
              <div>
                <label style={labelStyle}>Time</label>
                <select
                  name="time"
                  required
                  value={form.time}
                  onChange={handleChange}
                  style={{
                    ...inputStyle,
                    cursor: "pointer",
                    appearance: "none",
                    backgroundColor: "var(--dark-card)",
                  }}
                >
                  <option value="" style={{ backgroundColor: "#111" }}>
                    Select a time
                  </option>
                  {times.map((t) => (
                    <option key={t} value={t} style={{ backgroundColor: "#111" }}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label style={labelStyle}>Special Requests</label>
              <textarea
                name="requests"
                rows={3}
                placeholder="Dietary requirements, allergies, special occasions..."
                value={form.requests}
                onChange={handleChange}
                style={{
                  ...inputStyle,
                  resize: "none",
                  paddingTop: "0.75rem",
                }}
              />
            </div>

            <div className="text-center">
              <button type="submit" className="btn-gold px-16">
                Confirm Reservation
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
