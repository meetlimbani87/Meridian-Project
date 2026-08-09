"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface CarouselSlide {
  id: string;
  title: string;
  location: string;
  tag: string;
  image: string;
}

const SLIDES: CarouselSlide[] = [
  {
    id: "1",
    title: "Villa Aurea",
    location: "Marbella, Spain",
    tag: "Modern Cantilevered Estate",
    image: "/projects/villa-aurea.jpg",
  },
  {
    id: "2",
    title: "Casa Marbella",
    location: "Costa del Sol, Spain",
    tag: "Mediterranean Horizon Residence",
    image: "/projects/casa-marbella.jpg",
  },
  {
    id: "3",
    title: "The Olive Estate",
    location: "Tuscany, Italy",
    tag: "Contemporary Hillside Sanctuary",
    image: "/projects/the-olive-estate.jpg",
  },
  {
    id: "4",
    title: "Villa Solstice",
    location: "St. Moritz, Switzerland",
    tag: "Alpine Thermal Architecture",
    image: "/projects/villa-solstice.jpg",
  },
  {
    id: "5",
    title: "Botanical Pavilion",
    location: "Majorca, Spain",
    tag: "Indoor-Outdoor Courtyard Estate",
    image: "/projects/showcase-garden.jpg",
  },
  {
    id: "6",
    title: "Smart Sanctuary",
    location: "Lake Como, Italy",
    tag: "Integrated Automation Residence",
    image: "/projects/showcase-technology.jpg",
  },
];

const easeExpo = [0.16, 1, 0.3, 1] as const;

export default function CurvedCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  // Auto-play interval: 3.8s
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [isPaused]);

  function handleNext() {
    setActiveIndex((prev) => (prev + 1) % SLIDES.length);
  }

  function handlePrev() {
    setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }

  function handleTouchStart(e: React.TouchEvent) {
    setIsPaused(true);
    touchStartX.current = e.touches[0].clientX;
  }

  function handleTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (deltaX > 40) handlePrev();
    else if (deltaX < -40) handleNext();
    touchStartX.current = null;
    setTimeout(() => setIsPaused(false), 2500);
  }

  return (
    <section
      className="relative w-full overflow-hidden bg-[#16130F] py-14 md:py-20 select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      data-cursor-theme="dark"
    >
      {/* Background Soft Gold Ambient Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brass-light/5 blur-[160px]" />

      {/* Section Header */}
      <div className="mx-auto max-w-7xl px-6 lg:px-10 mb-8 md:mb-10 text-center">
        <span className="eyebrow text-brass-light text-xs tracking-widest uppercase">
          Curated Portfolio Arc
        </span>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-light text-white mt-2">
          Architectural Masterpieces
        </h2>
      </div>

      {/* Flawless 3D Coverflow Stage (Proportional 4:3 Aspect Ratio Cards) */}
      <div className="relative mx-auto flex h-[320px] sm:h-[400px] md:h-[470px] w-full max-w-[1400px] items-center justify-center perspective-[1200px] px-4">
        {SLIDES.map((slide, idx) => {
          const total = SLIDES.length;
          let diff = idx - activeIndex;

          if (diff > total / 2) diff -= total;
          if (diff < -total / 2) diff += total;

          const isVisible = Math.abs(diff) <= 2;
          if (!isVisible) return null;

          const isActive = diff === 0;

          // Compute 3D Coverflow Parameters based on relative offset 'diff'
          let translateX = 0;
          let scale = 1;
          let rotateY = 0;
          let opacity = 1;
          let zIndex = 10;
          let brightness = 1;

          if (diff === 0) {
            translateX = 0;
            scale = 1.05;
            rotateY = 0;
            opacity = 1;
            zIndex = 30;
            brightness = 1;
          } else if (diff === 1) {
            translateX = 62; // 62% right shift
            scale = 0.82;
            rotateY = -22; // 22 deg 3D curve rotation
            opacity = 0.65;
            zIndex = 20;
            brightness = 0.5;
          } else if (diff === -1) {
            translateX = -62; // 62% left shift
            scale = 0.82;
            rotateY = 22; // 22 deg 3D curve rotation
            opacity = 0.65;
            zIndex = 20;
            brightness = 0.5;
          } else if (diff === 2) {
            translateX = 110;
            scale = 0.65;
            rotateY = -38;
            opacity = 0.3;
            zIndex = 10;
            brightness = 0.3;
          } else if (diff === -2) {
            translateX = -110;
            scale = 0.65;
            rotateY = 38;
            opacity = 0.3;
            zIndex = 10;
            brightness = 0.3;
          }

          return (
            <motion.div
              key={slide.id}
              onClick={() => setActiveIndex(idx)}
              animate={{
                x: `${translateX}%`,
                scale,
                rotateY,
                opacity,
              }}
              transition={{
                type: "spring",
                stiffness: 140,
                damping: 20,
                mass: 0.8,
              }}
              style={{ zIndex, transformStyle: "preserve-3d" }}
              className={`absolute top-1/2 h-[250px] sm:h-[330px] md:h-[400px] w-[310px] sm:w-[410px] md:w-[500px] -translate-y-1/2 cursor-pointer overflow-hidden rounded-2xl border transition-colors duration-500 will-change-transform ${
                isActive
                  ? "border-brass-light/80 shadow-[0_25px_60px_rgba(0,0,0,0.9),0_0_35px_rgba(212,175,55,0.3)]"
                  : "border-white/10 shadow-xl hover:border-white/30"
              }`}
            >
              {/* Photorealistic Estate Image */}
              <motion.img
                src={slide.image}
                alt={slide.title}
                animate={{ filter: `brightness(${brightness})` }}
                transition={{ duration: 0.5 }}
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />

              {/* Title Caption Overlay (Fades in smoothly ONLY on the Active Center Card) */}
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    transition={{ duration: 0.35, ease: easeExpo }}
                    className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent p-6 flex flex-col justify-end pointer-events-none"
                  >
                    <span className="eyebrow text-[0.65rem] tracking-[0.2em] text-brass-light uppercase">
                      0{activeIndex + 1} / 0{SLIDES.length} • {slide.location}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-light text-white mt-1">
                      {slide.title}
                    </h3>
                    <p className="eyebrow text-xs text-white/70 mt-1 font-light line-clamp-1">
                      {slide.tag}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* Sleek Control Bar (Arrows + Gold Dots Indicator) */}
      <div className="mx-auto mt-6 md:mt-8 flex items-center justify-center gap-5">
        {/* Prev Arrow */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous project"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white backdrop-blur-md transition-all hover:border-brass-light hover:bg-brass-light hover:text-charcoal active:scale-95 shadow-md"
          data-cursor-hover
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Gold Dots Indicator */}
        <div className="flex items-center gap-2.5">
          {SLIDES.map((_, dotIdx) => (
            <button
              key={dotIdx}
              type="button"
              onClick={() => setActiveIndex(dotIdx)}
              aria-label={`Go to slide ${dotIdx + 1}`}
              className={`h-2.5 rounded-full transition-all duration-500 ${
                dotIdx === activeIndex
                  ? "w-8 bg-brass-light shadow-[0_0_12px_rgba(212,175,55,0.8)]"
                  : "w-2.5 bg-white/25 hover:bg-white/50"
              }`}
            />
          ))}
        </div>

        {/* Next Arrow */}
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next project"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white backdrop-blur-md transition-all hover:border-brass-light hover:bg-brass-light hover:text-charcoal active:scale-95 shadow-md"
          data-cursor-hover
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </section>
  );
}
