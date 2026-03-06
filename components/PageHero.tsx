"use client";

import { motion } from "framer-motion";

type PageHeroProps = {
  tag: string;
  title: string;
  subtitle?: string;
  image: string;
};

export default function PageHero({ tag, title, subtitle, image }: PageHeroProps) {
  return (
    <section
      className="relative flex items-end justify-start overflow-hidden"
      style={{ height: "55vh", minHeight: 380 }}
    >
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${image}')` }}
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] as const }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, rgba(10,10,10,0.85) 40%, rgba(10,10,10,0.3) 100%), linear-gradient(to top, rgba(10,10,10,0.6) 0%, transparent 60%)",
        }}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pb-16 w-full">
        <motion.p
          className="text-xs tracking-[0.35em] uppercase mb-4"
          style={{ color: "var(--gold)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] as const }}
        >
          {tag}
        </motion.p>
        <motion.h1
          className="text-5xl md:text-6xl font-light leading-tight"
          style={{ fontFamily: "var(--font-playfair), serif" }}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.28, ease: [0.22, 1, 0.36, 1] as const }}
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            className="mt-4 text-sm max-w-md"
            style={{ color: "var(--text-muted)" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42, ease: [0.22, 1, 0.36, 1] as const }}
          >
            {subtitle}
          </motion.p>
        )}
        <motion.div
          className="mt-6"
          style={{ width: 60, height: 1, backgroundColor: "var(--gold)" }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.7, delay: 0.55, ease: [0.22, 1, 0.36, 1] as const }}
        />
      </div>
    </section>
  );
}
