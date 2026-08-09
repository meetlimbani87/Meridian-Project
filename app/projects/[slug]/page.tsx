"use client";

import { useState, use } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import LoadingScreen from "@/components/LoadingScreen";
import Hero from "@/components/Hero";
import Divider from "@/components/Divider";
import { useLenis } from "@/hooks/useLenis";

const PROJECT_DATA: Record<string, {
  title: string;
  subtitle: string;
  location: string;
  area: string;
  elevation: string;
  bedrooms: string;
  carVault: string;
  heroLeft: string;
  heroRight: string;
  description: string;
  renderHero: string;
}> = {
  "villa-solstice": {
    title: "Villa Solstice",
    subtitle: "St. Moritz, Switzerland • 1,420 m² Bespoke Thermal Residence",
    location: "St. Moritz, Switzerland",
    area: "1,420 m²",
    elevation: "1,822 m",
    bedrooms: "6 Suites",
    carVault: "6 Subterranean",
    heroLeft: "Villa Solstice",
    heroRight: "Alpine Masterpiece",
    description: "Perched on a private hillside in St. Moritz, Villa Solstice is a 1,420 m² masterwork of high-altitude architecture. Engineered to withstand harsh alpine winters down to -25°C, the estate seamlessly combines zero-carbon geothermal heating, triple-glazed acoustic glass, and a cantilevered heated infinity pool.",
    renderHero: "/projects/villa-solstice/render/hero.jpg",
  },
  "casa-marbella": {
    title: "Casa Marbella",
    subtitle: "Costa del Sol, Spain • 1,850 m² Beachfront Sanctuary",
    location: "Costa del Sol, Spain",
    area: "1,850 m²",
    elevation: "24 m",
    bedrooms: "7 Suites",
    carVault: "8 Subterranean",
    heroLeft: "Casa Marbella",
    heroRight: "Horizon Sanctuary",
    description: "Located on the pristine shores of Marbella, Casa Marbella seamlessly integrates local Portuguese limestone cladding, acoustic oak ceilings, and 12-meter motorized glass doors looking out over the Mediterranean Sea.",
    renderHero: "/projects/casa-marbella/render/hero.jpg",
  },
  "the-olive-estate": {
    title: "The Olive Estate",
    subtitle: "Tuscany, Italy • 1,600 m² Olive Grove Residence",
    location: "Tuscany, Italy",
    area: "1,600 m²",
    elevation: "310 m",
    bedrooms: "5 Suites",
    carVault: "4 Subterranean",
    heroLeft: "The Olive Estate",
    heroRight: "Tuscan Sanctuary",
    description: "A harmonious Italian estate surrounded by ancient olive groves, combining zero-carbon geothermal energy with minimalist travertine geometric architecture.",
    renderHero: "/projects/the-olive-estate/render/hero.jpg",
  },
  "villa-aurea": {
    title: "Villa Aurea",
    subtitle: "Marbella, Spain • 2,100 m² Multi-Level Residence",
    location: "Marbella, Spain",
    area: "2,100 m²",
    elevation: "140 m",
    bedrooms: "8 Suites",
    carVault: "6 Subterranean",
    heroLeft: "Villa Aurea",
    heroRight: "Cantilevered Icon",
    description: "Dramatic multi-level cantilevered structural engineering with subterranean 6-car vault and biophilic courtyard water reflection gardens.",
    renderHero: "/projects/villa-aurea/render/hero.jpg",
  },
  "botanical-pavilion": {
    title: "Botanical Pavilion",
    subtitle: "Majorca, Spain • 1,250 m² Courtyard Sanctuary",
    location: "Majorca, Spain",
    area: "1,250 m²",
    elevation: "85 m",
    bedrooms: "5 Suites",
    carVault: "4 Subterranean",
    heroLeft: "Botanical Pavilion",
    heroRight: "Biophilic Oasis",
    description: "Indoor-outdoor botanical estate designed for stack-effect natural ventilation, sunken fire pit lounges, and infinity water reflection channels.",
    renderHero: "/projects/botanical-pavilion/render/hero.jpg",
  },
  "smart-sanctuary": {
    title: "Smart Sanctuary",
    subtitle: "Lake Como, Italy • 1,980 m² Automated Retreat",
    location: "Lake Como, Italy",
    area: "1,980 m²",
    elevation: "220 m",
    bedrooms: "6 Suites",
    carVault: "6 Subterranean",
    heroLeft: "Smart Sanctuary",
    heroRight: "Automated Estate",
    description: "Subterranean automated luxury retreat featuring climate-controlled glass wine vault, private wellness spa, and biometric security systems.",
    renderHero: "/projects/smart-sanctuary/render/hero.jpg",
  },
};

export default function SingleProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  useLenis();
  const resolvedParams = use(params);
  const slug = resolvedParams.slug || "villa-solstice";

  const project = PROJECT_DATA[slug] || PROJECT_DATA["villa-solstice"];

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
        {/* Interactive Sequence Showcase Hero */}
        <section className="relative w-full">
          <Hero
            leftTitle={project.heroLeft}
            rightTitle={project.heroRight}
            subtitle={project.subtitle}
          />
        </section>

        {/* Project Overview & Key Statistics Bar */}
        <section className="relative z-20 mx-auto max-w-7xl px-6 lg:px-10 py-16 sm:py-24">
          <div className="flex flex-col lg:flex-row items-start justify-between gap-12 border-b border-white/10 pb-16">
            <div className="max-w-2xl space-y-4">
              <span className="eyebrow text-brass-light text-xs tracking-widest uppercase">
                Estate Case Study • {project.location}
              </span>
              <h1 className="font-display text-3xl sm:text-5xl font-light text-white leading-snug">
                {project.title} — <br />
                <span className="italic font-normal text-brass-light">Architectural Excellence.</span>
              </h1>
              <p className="eyebrow text-sm sm:text-base text-white/70 leading-relaxed font-light">
                {project.description}
              </p>
            </div>

            {/* Quick Metrics Cards */}
            <div className="grid grid-cols-2 gap-4 w-full lg:w-auto">
              <div className="rounded-2xl bg-charcoal-light/40 border border-white/10 p-5 backdrop-blur-md">
                <span className="eyebrow text-[0.62rem] text-white/50 uppercase block">Interior Area</span>
                <span className="font-display text-2xl font-light text-brass-light">{project.area}</span>
              </div>
              <div className="rounded-2xl bg-charcoal-light/40 border border-white/10 p-5 backdrop-blur-md">
                <span className="eyebrow text-[0.62rem] text-white/50 uppercase block">Elevation</span>
                <span className="font-display text-2xl font-light text-white">{project.elevation}</span>
              </div>
              <div className="rounded-2xl bg-charcoal-light/40 border border-white/10 p-5 backdrop-blur-md">
                <span className="eyebrow text-[0.62rem] text-white/50 uppercase block">Bedrooms</span>
                <span className="font-display text-2xl font-light text-white">{project.bedrooms}</span>
              </div>
              <div className="rounded-2xl bg-charcoal-light/40 border border-white/10 p-5 backdrop-blur-md">
                <span className="eyebrow text-[0.62rem] text-white/50 uppercase block">Car Vault</span>
                <span className="font-display text-2xl font-light text-brass-light">{project.carVault}</span>
              </div>
            </div>
          </div>

          {/* Engineering Specifications Grid */}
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
                  Post-tensioned steel frame supporting floating outdoor terraces over natural topography.
                </p>
              </div>

              <div className="rounded-2xl bg-charcoal-light/30 border border-white/10 p-6 backdrop-blur-md">
                <div className="eyebrow text-xl font-light text-brass-light mb-3">02</div>
                <h3 className="font-display text-xl font-light text-white mb-2">Thermal Envelope</h3>
                <p className="eyebrow text-xs text-white/65 leading-relaxed font-light">
                  Triple-layer Low-E argon-filled curtain glass with 98% UV mitigation and climate-controlled glazing.
                </p>
              </div>

              <div className="rounded-2xl bg-charcoal-light/30 border border-white/10 p-6 backdrop-blur-md">
                <div className="eyebrow text-xl font-light text-brass-light mb-3">03</div>
                <h3 className="font-display text-xl font-light text-white mb-2">Subterranean Vault</h3>
                <p className="eyebrow text-xs text-white/65 leading-relaxed font-light">
                  Climate-controlled subterranean car vault with automated turntable, rapid charging, and biometric access.
                </p>
              </div>

              <div className="rounded-2xl bg-charcoal-light/30 border border-white/10 p-6 backdrop-blur-md">
                <div className="eyebrow text-xl font-light text-brass-light mb-3">04</div>
                <h3 className="font-display text-xl font-light text-brass-light mb-3">Geothermal Core</h3>
                <p className="eyebrow text-xs text-white/65 leading-relaxed font-light">
                  Deep-borehole geothermal heat pumps coupled with floor radiant heating for zero-carbon energy.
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
              Explore high-resolution spatial captures across the interior salons, pool decks, subterranean vaults, and elevations.
            </p>
          </div>

          {/* Interactive Bento Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                id: 1,
                title: "Cantilever Infinity Pool Deck",
                perspective: "01 • Exterior West Elevation",
                src: project.renderHero,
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

                <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end">
                  <span className="eyebrow text-[0.62rem] text-brass-light tracking-widest uppercase font-mono mb-1">
                    {item.perspective}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-light text-white group-hover:text-brass-light transition-colors">
                    {item.title}
                  </h3>
                </div>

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
              <h3 className="font-display text-xl sm:text-2xl font-light text-white">Interested in {project.title}?</h3>
              <p className="eyebrow text-xs text-white/70 mt-1">Schedule a private site briefing or request full CAD structural drawings with our executive studio.</p>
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
