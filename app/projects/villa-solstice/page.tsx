"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import LoadingScreen from "@/components/LoadingScreen";
import Hero from "@/components/Hero";
import Divider from "@/components/Divider";
import { useLenis } from "@/hooks/useLenis";

export default function VillaSolsticePage() {
  useLenis();
  const [selectedImage, setSelectedImage] = useState<{
    id: number;
    title: string;
    perspective: string;
    src: string;
  } | null>(null);

  return (
    <>
      <LoadingScreen />
      <CustomCursor />
      <Navbar />

      <main className="relative min-h-screen w-full max-w-full overflow-x-hidden bg-charcoal text-white">
        {/* Interactive Sequence Showcase Hero (Powered by 120fps Canvas Image Sequence) */}
        <section className="relative w-full">
          <Hero
            leftTitle="Villa Solstice"
            rightTitle="Alpine Masterpiece"
            subtitle="St. Moritz, Switzerland • 1,420 m² Bespoke Thermal Residence"
          />
        </section>

        {/* Project Overview & Key Statistics Bar */}
        <section className="relative z-20 mx-auto max-w-7xl px-6 lg:px-10 py-16 sm:py-24">
          <div className="flex flex-col lg:flex-row items-start justify-between gap-12 border-b border-white/10 pb-16">
            <div className="max-w-2xl space-y-4">
              <span className="eyebrow text-brass-light text-xs tracking-widest uppercase">
                Estate Case Study • St. Moritz, Switzerland
              </span>
              <h1 className="font-display text-3xl sm:text-5xl font-light text-white leading-snug">
                Villa Solstice — <br />
                <span className="italic font-normal text-brass-light">Alpine Thermal Architecture.</span>
              </h1>
              <p className="eyebrow text-sm sm:text-base text-white/70 leading-relaxed font-light">
                Perched on a private hillside in St. Moritz, Villa Solstice is a 1,420 m² masterwork of high-altitude architecture. Engineered to withstand harsh alpine winters down to -25°C, the estate seamlessly combines zero-carbon geothermal heating, triple-glazed acoustic glass, and a cantilevered heated infinity pool.
              </p>
            </div>

            {/* Quick Metrics Cards */}
            <div className="grid grid-cols-2 gap-4 w-full lg:w-auto">
              <div className="rounded-2xl bg-charcoal-light/40 border border-white/10 p-5 backdrop-blur-md">
                <span className="eyebrow text-[0.62rem] text-white/50 uppercase block">Interior Area</span>
                <span className="font-display text-2xl font-light text-brass-light">1,420 m²</span>
              </div>
              <div className="rounded-2xl bg-charcoal-light/40 border border-white/10 p-5 backdrop-blur-md">
                <span className="eyebrow text-[0.62rem] text-white/50 uppercase block">Elevation</span>
                <span className="font-display text-2xl font-light text-white">1,822 m</span>
              </div>
              <div className="rounded-2xl bg-charcoal-light/40 border border-white/10 p-5 backdrop-blur-md">
                <span className="eyebrow text-[0.62rem] text-white/50 uppercase block">Bedrooms</span>
                <span className="font-display text-2xl font-light text-white">6 Suites</span>
              </div>
              <div className="rounded-2xl bg-charcoal-light/40 border border-white/10 p-5 backdrop-blur-md">
                <span className="eyebrow text-[0.62rem] text-white/50 uppercase block">Car Vault</span>
                <span className="font-display text-2xl font-light text-brass-light">6 Subterranean</span>
              </div>
            </div>
          </div>

          {/* Detailed Engineering Specifications Grid */}
          <div className="mt-16 sm:mt-24">
            <div className="mb-10 text-center max-w-xl mx-auto">
              <span className="eyebrow text-brass-light text-xs tracking-widest uppercase">Engineering Integrity</span>
              <h2 className="font-display text-3xl font-light text-white mt-2">
                Architectural Breakdown
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="rounded-2xl bg-charcoal-light/30 border border-white/10 p-6 backdrop-blur-md">
                <div className="eyebrow text-xl font-light text-brass-light mb-3">01</div>
                <h3 className="font-display text-xl font-light text-white mb-2">Cantilever Deck</h3>
                <p className="eyebrow text-xs text-white/65 leading-relaxed font-light">
                  Post-tensioned steel frame supporting a 4.2-meter floating outdoor pool terrace over the mountain slope.
                </p>
              </div>

              <div className="rounded-2xl bg-charcoal-light/30 border border-white/10 p-6 backdrop-blur-md">
                <div className="eyebrow text-xl font-light text-brass-light mb-3">02</div>
                <h3 className="font-display text-xl font-light text-white mb-2">Thermal Envelope</h3>
                <p className="eyebrow text-xs text-white/65 leading-relaxed font-light">
                  Triple-layer Low-E argon-filled curtain glass with 98% UV mitigation and active snow-melt heating elements.
                </p>
              </div>

              <div className="rounded-2xl bg-charcoal-light/30 border border-white/10 p-6 backdrop-blur-md">
                <div className="eyebrow text-xl font-light text-brass-light mb-3">03</div>
                <h3 className="font-display text-xl font-light text-white mb-2">Subterranean Vault</h3>
                <p className="eyebrow text-xs text-white/65 leading-relaxed font-light">
                  Climate-controlled 6-car subterranean vault with automated turntable, EV rapid chargers, and biometric access.
                </p>
              </div>

              <div className="rounded-2xl bg-charcoal-light/30 border border-white/10 p-6 backdrop-blur-md">
                <div className="eyebrow text-xl font-light text-brass-light mb-3">04</div>
                <h3 className="font-display text-xl font-light text-white mb-2">Geothermal Core</h3>
                <p className="eyebrow text-xs text-white/65 leading-relaxed font-light">
                  Deep-borehole geothermal heat pumps coupled with floor radiant heating for zero-carbon year-round thermal balance.
                </p>
              </div>
            </div>
          </div>
        </section>

        <Divider label="Architectural Gallery & Perspectives" />

        {/* Estate Image Gallery Grid */}
        <section className="mx-auto max-w-7xl px-6 lg:px-10 my-16 sm:my-24">
          <div className="mb-10 sm:mb-14 text-center max-w-2xl mx-auto">
            <span className="eyebrow text-brass-light text-xs tracking-widest uppercase">Spatial Perspectives</span>
            <h2 className="font-display text-3xl sm:text-4xl font-light text-white mt-2">
              Estate Architectural Gallery
            </h2>
            <p className="eyebrow text-xs text-white/60 mt-2 font-light">
              Explore high-resolution spatial captures across the interior salons, pool decks, subterranean vaults, and alpine elevations.
            </p>
          </div>

          {/* Interactive Bento Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                id: 1,
                title: "Cantilever Infinity Pool Deck",
                perspective: "01 • Exterior West Elevation",
                src: "/projects/villa-solstice/render/hero.jpg",
                span: "lg:col-span-2 aspect-[16/10]",
              },
              {
                id: 2,
                title: "Double-Height Grand Salon",
                perspective: "02 • Interior Living Space",
                src: "/projects/casa-marbella/render/hero.jpg",
                span: "aspect-[4/3]",
              },
              {
                id: 3,
                title: "Subterranean Car Vault",
                perspective: "03 • Subterranean Level -1",
                src: "/projects/smart-sanctuary/render/hero.jpg",
                span: "aspect-[4/3]",
              },
              {
                id: 4,
                title: "Panoramic Alpine Suite",
                perspective: "04 • Master Bedroom Terrace",
                src: "/projects/the-olive-estate/render/hero.jpg",
                span: "aspect-[4/3]",
              },
              {
                id: 5,
                title: "Biophilic Courtyard & Fire Pit",
                perspective: "05 • Central Atrium",
                src: "/projects/botanical-pavilion/render/hero.jpg",
                span: "aspect-[4/3]",
              },
              {
                id: 6,
                title: "Modernist Monolithic Facade",
                perspective: "06 • North Approach",
                src: "/projects/villa-aurea/render/hero.jpg",
                span: "lg:col-span-2 aspect-[16/10]",
              },
            ].map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedImage(item)}
                className={`group relative overflow-hidden rounded-3xl bg-charcoal-light/40 border border-white/10 backdrop-blur-md cursor-pointer transition-all duration-500 hover:border-brass-light/60 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(0,0,0,0.8)] ${item.span}`}
                data-cursor-hover
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                {/* Perspective Tag & Title Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end">
                  <span className="eyebrow text-[0.62rem] text-brass-light tracking-widest uppercase font-mono mb-1">
                    {item.perspective}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-light text-white group-hover:text-brass-light transition-colors">
                    {item.title}
                  </h3>
                </div>

                {/* Expand Icon */}
                <div className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 border border-white/20 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Lightbox Modal */}
        {selectedImage && (
          <div className="fixed inset-0 z-[9990] flex items-center justify-center bg-black/90 p-4 sm:p-8 backdrop-blur-xl animate-fadeIn">
            <div className="relative max-w-5xl w-full rounded-3xl overflow-hidden bg-charcoal border border-brass-light/40 shadow-2xl">
              <button
                type="button"
                data-cursor-hover
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/80 text-white border border-white/20 hover:border-brass-light hover:text-brass-light transition-all"
              >
                ✕
              </button>

              <div className="relative aspect-[16/10] w-full bg-black">
                <img
                  src={selectedImage.src}
                  alt={selectedImage.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8 bg-charcoal-light/90 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <span className="eyebrow text-xs text-brass-light uppercase tracking-widest font-mono">
                    {selectedImage.perspective}
                  </span>
                  <h3 className="font-display text-2xl font-light text-white mt-1">
                    {selectedImage.title}
                  </h3>
                </div>

                <button
                  type="button"
                  data-cursor-hover
                  onClick={() => setSelectedImage(null)}
                  className="rounded-full border border-white/30 px-6 py-2 text-xs uppercase tracking-widest text-white hover:border-brass-light hover:text-brass-light transition-colors"
                >
                  Close Preview
                </button>
              </div>
            </div>
          </div>
        )}

        {/* CTA Section */}
        <section className="mx-auto max-w-7xl px-6 lg:px-10 mt-16 sm:mt-24 mb-20">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 rounded-2xl bg-gradient-to-r from-brass-dark/30 via-charcoal-light/60 to-charcoal-light/30 border border-brass-light/30 p-6 sm:p-8 backdrop-blur-lg">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-light text-white">Interested in Villa Solstice?</h3>
              <p className="eyebrow text-xs text-white/70 mt-1">Schedule a private site briefing or request full CAD structural drawings with our Zurich studio.</p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
              <Link
                href="/contact"
                className="rounded-full bg-brass-light px-7 py-3 text-center text-xs font-medium uppercase tracking-[0.14em] text-charcoal transition-all hover:bg-white hover:scale-105"
              >
                Schedule Briefing
              </Link>
              <Link
                href="/projects"
                className="rounded-full border border-white/30 px-6 py-3 text-center text-xs font-medium uppercase tracking-[0.14em] text-white transition-all hover:border-brass-light hover:text-brass-light"
              >
                All Projects
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
