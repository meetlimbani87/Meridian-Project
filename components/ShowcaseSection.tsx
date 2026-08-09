"use client";

import { motion } from "framer-motion";

export interface ShowcaseItem {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  reverse: boolean;
}

const easeExpo = [0.16, 1, 0.3, 1] as const;

export default function ShowcaseSection({ item }: { item: ShowcaseItem }) {
  // Alternating entry direction: image slides in from left (-100px) if not reversed, or right (+100px) if reversed
  const imageXInitial = item.reverse ? 100 : -100;
  const imageRotateInitial = item.reverse ? 3 : -3;
  const textXInitial = item.reverse ? -70 : 70;

  return (
    <div className="bg-charcoal overflow-hidden py-6 sm:py-10" data-cursor-theme="dark">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-12 md:grid-cols-2 md:gap-16 md:py-20 lg:px-10 overflow-hidden">
        {/* Dynamic Image Reveal: Slides in from alternating sides (Left/Right), rotates straight, and re-triggers on scroll both ways */}
        <motion.div
          initial={{ opacity: 0, x: imageXInitial, scale: 0.9, rotate: imageRotateInitial }}
          whileInView={{ opacity: 1, x: 0, scale: 1, rotate: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{
            type: "spring",
            damping: 24,
            stiffness: 85,
            mass: 0.9,
          }}
          className={`group relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl ${
            item.reverse ? "md:order-2" : "md:order-1"
          }`}
        >
          {item.image ? (
            <div className="overflow-hidden aspect-[4/5] w-full">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          ) : (
            <div className="aspect-[4/5] w-full animate-pulse bg-stone/20" />
          )}

          {/* Ambient subtle image sheen overlay */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-30" />
        </motion.div>

        {/* Counter-balanced Staggered Text Entrance: Re-triggers on scroll both ways */}
        <motion.div
          initial={{ opacity: 0, x: textXInitial }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 1.0, ease: easeExpo, delay: 0.1 }}
          className={item.reverse ? "md:order-1" : "md:order-2"}
        >
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.8, ease: easeExpo, delay: 0.15 }}
            className="eyebrow text-brass-light tracking-widest uppercase text-xs"
          >
            {item.eyebrow}
          </motion.span>

          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.9, ease: easeExpo, delay: 0.2 }}
            className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-light leading-tight text-ivory"
          >
            {item.title}
          </motion.h3>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.9, ease: easeExpo, delay: 0.25 }}
            className="mt-5 max-w-md text-sm sm:text-base leading-relaxed text-stone/90"
          >
            {item.description}
          </motion.p>

          {item.eyebrow === "Luxury Architecture" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.8, ease: easeExpo, delay: 0.3 }}
              className="mt-8"
            >
              <a
                href="/architecture"
                data-cursor-hover
                className="inline-flex items-center gap-3 rounded-full border border-brass-light/40 bg-brass-light/10 px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-brass-light backdrop-blur-md transition-all hover:bg-brass-light hover:text-charcoal hover:scale-105 shadow-lg"
              >
                <span>Explore Architectural Blueprint</span>
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
