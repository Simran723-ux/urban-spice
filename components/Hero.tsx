"use client";

import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

const item = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: EASE },
});

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center text-center overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80')",
        }}
      />
      {/* Overlay */}
      <motion.div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(10,10,10,0.5) 0%, rgba(10,10,10,0.65) 60%, rgba(10,10,10,1) 100%)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
      />

      {/* Content */}
      <div className="relative z-10 px-6 max-w-4xl mx-auto">
        <motion.p
          className="text-xs tracking-[0.4em] uppercase mb-6"
          style={{ color: "var(--gold)" }}
          {...item(0.2)}
        >
          Fine Dining &bull; Urban Experience
        </motion.p>

        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-light leading-tight mb-6"
          style={{ fontFamily: "var(--font-playfair), serif" }}
          {...item(0.4)}
        >
          A Symphony
          <br />
          <em>of Flavors</em>
        </motion.h1>

        <motion.div
          className="mx-auto mb-8"
          style={{ width: 60, height: 1, backgroundColor: "var(--gold)" }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.65, ease: EASE }}
        />

        <motion.p
          className="text-base md:text-lg font-light max-w-xl mx-auto mb-12 leading-relaxed"
          style={{ color: "var(--text-muted)" }}
          {...item(0.75)}
        >
          Where bold spices meet refined technique. An unforgettable culinary journey
          crafted for those who appreciate the art of exceptional food.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          {...item(0.9)}
        >
          <a href="/reservations" className="btn-gold">Reserve a Table</a>
          <a href="/menu" className="btn-outline">Explore Menu</a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
      >
        <motion.span
          className="text-xs tracking-widest uppercase"
          style={{ color: "var(--text-muted)" }}
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          Scroll
        </motion.span>
        <motion.svg
          width="16"
          height="24"
          viewBox="0 0 16 24"
          fill="none"
          style={{ stroke: "var(--gold)" }}
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <rect x="1" y="1" width="14" height="22" rx="7" strokeWidth="1" />
          <circle cx="8" cy="7" r="2" fill="var(--gold)" />
        </motion.svg>
      </motion.div>
    </section>
  );
}
