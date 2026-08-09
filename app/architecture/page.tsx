"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import LoadingScreen from "@/components/LoadingScreen";
import BlueprintReveal from "@/components/BlueprintReveal";
import Divider from "@/components/Divider";
import { useLenis } from "@/hooks/useLenis";

export default function ArchitecturePage() {
  useLenis();

  return (
    <>
      <LoadingScreen />
      <CustomCursor />
      <Navbar />

      <main className="relative min-h-screen w-full max-w-full overflow-x-hidden bg-charcoal pt-32 sm:pt-40 md:pt-44 pb-24 text-white">
        {/* Architectural Hero Header */}
        <section className="mx-auto max-w-7xl px-6 lg:px-10 mb-10 sm:mb-16">
          <div className="flex flex-col items-start space-y-4 sm:space-y-6 max-w-3xl">
            <span className="eyebrow text-brass-light text-xs tracking-widest uppercase">
              Architectural Blueprint Gallery
            </span>
            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-light leading-snug sm:leading-[1.08] text-white">
              Precision Architecture, <br />
              <span className="italic font-normal text-brass-light">Mastercrafted.</span>
            </h1>

            <p className="eyebrow text-sm sm:text-base text-white/70 leading-relaxed max-w-2xl font-light">
              Explore the structural geometry, thermal envelope design, and raw engineering blueprints behind Meridian’s landmark luxury residences. Hover your cursor over any architecture blueprint to inspect the photorealistic render in real-time.
            </p>
          </div>
        </section>

        {/* Interactive Blueprint Reveal Gallery — Block 01: Meridian Grand Villa */}
        <section className="mx-auto max-w-[1450px] px-4 sm:px-6 lg:px-8 mb-16 sm:mb-24">
          <div className="mb-4 px-2">
            <span className="eyebrow text-brass-light text-xs tracking-widest uppercase">Blueprint 01</span>
          </div>
          <BlueprintReveal
            renderSrc="/architecture/meridian-grand-villa/blueprint.png"
            blueprintSrc="/architecture/meridian-grand-villa/render.png"
            title="Meridian Grand Residence — Front Elevation"
            subtitle="Hover your cursor over the architecture blueprint to inspect the photorealistic render in real-time."
            lensRadius={270}
          />
        </section>

        {/* Interactive Blueprint Reveal Gallery — Block 02: Serenity Heights Residential Complex */}
        <section className="mx-auto max-w-[1450px] px-4 sm:px-6 lg:px-8 mb-16 sm:mb-24">
          <div className="mb-4 px-2">
            <span className="eyebrow text-brass-light text-xs tracking-widest uppercase">Blueprint 02</span>
          </div>
          <BlueprintReveal
            renderSrc="/architecture/serenity-heights/blueprint.png"
            blueprintSrc="/architecture/serenity-heights/render.png"
            title="Serenity Heights Residential Complex — Master Site Plan (G + 20)"
            subtitle="Interactive CAD isometric master plan reveal featuring 7 residential towers, central clubhouse, and infinity pool."
            lensRadius={270}
          />
        </section>

        {/* Interactive Blueprint Reveal Gallery — Block 03: Residential Flat Complex */}
        <section className="mx-auto max-w-[1450px] px-4 sm:px-6 lg:px-8 mb-16 sm:mb-24">
          <div className="mb-4 px-2">
            <span className="eyebrow text-brass-light text-xs tracking-widest uppercase">Blueprint 03</span>
          </div>
          <BlueprintReveal
            renderSrc="/architecture/residential-complex/blueprint.jpg"
            blueprintSrc="/architecture/residential-complex/render.jpg"
            title="Residential Flat Complex — 8-Tower Master Site Plan"
            subtitle="Isometric site plan inspection detailing 640 luxury units, G+18 tower setbacks, jogging track, and multi-sports court."
            lensRadius={270}
          />
        </section>

        {/* Interactive Blueprint Reveal Gallery — Block 04: Meridian Curved Horizon Residence */}
        <section className="mx-auto max-w-[1450px] px-4 sm:px-6 lg:px-8 mb-16 sm:mb-24">
          <div className="mb-4 px-2">
            <span className="eyebrow text-brass-light text-xs tracking-widest uppercase">Blueprint 04</span>
          </div>
          <BlueprintReveal
            renderSrc="/architecture/residence-a/blueprint.png"
            blueprintSrc="/architecture/residence-a/render.png"
            title="Meridian Curved Horizon Residence — Front Elevation & Car Vault"
            subtitle="Interactive inspection of 5-story luxury residential engineering with subterranean parking vault."
            lensRadius={270}
          />
        </section>

        {/* Interactive Blueprint Reveal Gallery — Block 05: Meridian Atrium Residence */}
        <section className="mx-auto max-w-[1450px] px-4 sm:px-6 lg:px-8 mb-16 sm:mb-24">
          <div className="mb-4 px-2">
            <span className="eyebrow text-brass-light text-xs tracking-widest uppercase">Blueprint 05</span>
          </div>
          <BlueprintReveal
            renderSrc="/architecture/residence-b/blueprint.png"
            blueprintSrc="/architecture/residence-b/render.png"
            title="Meridian Atrium Residence — Glass Core Elevation"
            subtitle="Interactive X-ray inspection of double-height curtain glass atrium and cantilever balconies."
            lensRadius={270}
          />
        </section>

        <Divider label="Engineering & Material Specifications" />

        {/* Detailed Architectural Specifications Grid */}
        <section className="mx-auto max-w-7xl px-6 lg:px-10 my-16 sm:my-24">
          <div className="mb-10 sm:mb-14 text-center max-w-2xl mx-auto">
            <span className="eyebrow text-brass-light text-xs tracking-widest uppercase">System Breakdown</span>
            <h2 className="font-display text-2xl sm:text-4xl font-light text-white mt-3">
              Architectural Systems & Integrity
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div className="group rounded-2xl bg-charcoal-light/40 border border-white/10 p-6 sm:p-8 backdrop-blur-md transition-all duration-500 hover:border-brass-light/40 hover:-translate-y-1">
              <div className="eyebrow text-2xl font-light text-brass-light mb-4">01</div>
              <h3 className="font-display text-xl font-light text-white mb-3">Structural Frame</h3>
              <p className="eyebrow text-xs text-white/70 leading-relaxed">
                Monolithic reinforced concrete slab with 4.2m cantilevered floating terraces and post-tensioned steel support columns.
              </p>
            </div>

            <div className="group rounded-2xl bg-charcoal-light/40 border border-white/10 p-6 sm:p-8 backdrop-blur-md transition-all duration-500 hover:border-brass-light/40 hover:-translate-y-1">
              <div className="eyebrow text-2xl font-light text-brass-light mb-4">02</div>
              <h3 className="font-display text-xl font-light text-white mb-3">Curtain Envelope</h3>
              <p className="eyebrow text-xs text-white/70 leading-relaxed">
                Triple-glazed acoustic Low-E glass panels framed in thermally broken anodized aluminum with 98% UV thermal mitigation.
              </p>
            </div>

            <div className="group rounded-2xl bg-charcoal-light/40 border border-white/10 p-6 sm:p-8 backdrop-blur-md transition-all duration-500 hover:border-brass-light/40 hover:-translate-y-1">
              <div className="eyebrow text-2xl font-light text-brass-light mb-4">03</div>
              <h3 className="font-display text-xl font-light text-white mb-3">Spatial Atrium</h3>
              <p className="eyebrow text-xs text-white/70 leading-relaxed">
                Double-height 6.2m grand entrance atrium designed for natural stack-effect ventilation and dynamic daylight penetration.
              </p>
            </div>

            <div className="group rounded-2xl bg-charcoal-light/40 border border-white/10 p-6 sm:p-8 backdrop-blur-md transition-all duration-500 hover:border-brass-light/40 hover:-translate-y-1">
              <div className="eyebrow text-2xl font-light text-brass-light mb-4">04</div>
              <h3 className="font-display text-xl font-light text-white mb-3">Material Craft</h3>
              <p className="eyebrow text-xs text-white/70 leading-relaxed">
                Hand-cut Portuguese limestone exterior cladding paired with brushed architectural brass details and acoustic oak ceilings.
              </p>
            </div>
          </div>
        </section>

        {/* Back Link & CTA Bar */}
        <section className="mx-auto max-w-7xl px-6 lg:px-10 mt-16 sm:mt-20">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 rounded-2xl bg-gradient-to-r from-brass-dark/30 via-charcoal-light/60 to-charcoal-light/30 border border-brass-light/30 p-6 sm:p-8 backdrop-blur-lg">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-light text-white">Interested in Custom Architectural Designs?</h3>
              <p className="eyebrow text-xs text-white/70 mt-1">Book a private blueprint consultation with our lead architectural engineers.</p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
              <Link
                href="/#cta"
                className="rounded-full bg-brass-light px-7 py-3 text-center text-xs font-medium uppercase tracking-[0.14em] text-charcoal transition-all hover:bg-white hover:scale-105"
              >
                Book Consultation
              </Link>
              <Link
                href="/"
                className="rounded-full border border-white/30 px-6 py-3 text-center text-xs font-medium uppercase tracking-[0.14em] text-white transition-all hover:border-brass-light hover:text-brass-light"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
