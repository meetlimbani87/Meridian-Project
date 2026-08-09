"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import LoadingScreen from "@/components/LoadingScreen";
import Divider from "@/components/Divider";
import { useLenis } from "@/hooks/useLenis";

const PROJECTS = [
  {
    slug: "villa-solstice",
    title: "Villa Solstice",
    location: "St. Moritz, Switzerland",
    category: "Alpine Thermal",
    area: "1,420 m²",
    image: "/projects/villa-solstice/render/hero.jpg",
    description: "An iconic high-altitude thermal residence featuring cantilevered heated infinity pool, triple-glazed panoramic glass, and local granite stone.",
    isTest: true,
  },
  {
    slug: "casa-marbella",
    title: "Casa Marbella",
    location: "Costa del Sol, Spain",
    category: "Mediterranean Villa",
    area: "1,850 m²",
    image: "/projects/casa-marbella/render/hero.jpg",
    description: "Contemporary beachfront villa integrating Portuguese limestone cladding, acoustic oak ceilings, and 12-meter floor-to-ceiling sliding glass.",
    isTest: false,
  },
  {
    slug: "the-olive-estate",
    title: "The Olive Estate",
    location: "Tuscany, Italy",
    category: "Hillside Sanctuary",
    area: "1,600 m²",
    image: "/projects/the-olive-estate/render/hero.jpg",
    description: "Harmonious hillside estate surrounded by centuries-old olive groves, combining zero-carbon geothermal heating with minimalist travertine geometry.",
    isTest: false,
  },
  {
    slug: "villa-aurea",
    title: "Villa Aurea",
    location: "Marbella, Spain",
    category: "Cantilevered Estate",
    area: "2,100 m²",
    image: "/projects/villa-aurea/render/hero.jpg",
    description: "Dramatic multi-level cantilevered architecture with subterranean 6-car subterranean vault and biophilic courtyard garden.",
    isTest: false,
  },
  {
    slug: "botanical-pavilion",
    title: "Botanical Pavilion",
    location: "Majorca, Spain",
    category: "Biophilic Pavilion",
    area: "1,250 m²",
    image: "/projects/botanical-pavilion/render/hero.jpg",
    description: "Indoor-outdoor botanical estate designed for stack-effect natural ventilation, sunken fire pit, and infinity water reflection features.",
    isTest: false,
  },
  {
    slug: "smart-sanctuary",
    title: "Smart Sanctuary",
    location: "Lake Como, Italy",
    category: "Automated Retreat",
    area: "1,980 m²",
    image: "/projects/smart-sanctuary/render/hero.jpg",
    description: "Subterranean automated luxury retreat with climate-controlled glass wine vault, private spa, and biometric security integration.",
    isTest: false,
  },
];

export default function ProjectsPage() {
  useLenis();

  return (
    <>
      <LoadingScreen />
      <CustomCursor />
      <Navbar />

      <main className="relative min-h-screen w-full max-w-full overflow-x-hidden bg-charcoal pt-32 sm:pt-40 md:pt-44 pb-24 text-white">
        {/* Background Soft Glow */}
        <div className="pointer-events-none absolute left-1/2 top-32 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-brass-light/5 blur-[180px]" />

        {/* Page Hero Header */}
        <section className="mx-auto max-w-7xl px-6 lg:px-10 mb-12 sm:mb-20">
          <div className="flex flex-col items-start space-y-4 sm:space-y-6 max-w-3xl">
            <span className="eyebrow text-brass-light text-xs tracking-widest uppercase">
              Curated Portfolio Showcase
            </span>
            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-light leading-snug sm:leading-[1.08] text-white">
              Architectural Icons, <br />
              <span className="italic font-normal text-brass-light">Mastercrafted.</span>
            </h1>

            <p className="eyebrow text-sm sm:text-base text-white/70 leading-relaxed max-w-2xl font-light">
              Explore our portfolio of landmark luxury residences. Click on any estate showcase to launch its interactive architectural experience.
            </p>
          </div>
        </section>

        {/* Projects Cards Grid */}
        <section className="mx-auto max-w-7xl px-6 lg:px-10 mb-10 sm:mb-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {PROJECTS.map((project) => {
              const targetHref = `/projects/${project.slug}`;

              return (
                <Link
                  key={project.slug}
                  href={targetHref}
                  className="group flex flex-col justify-between overflow-hidden rounded-3xl bg-charcoal-light/30 border border-white/10 backdrop-blur-xl transition-all duration-500 hover:border-brass-light/50 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
                  data-cursor-hover
                >
                  <div>
                    {/* Image Container */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/40">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />

                      {/* Tag Badge */}
                      <div className="absolute top-3 left-3 flex items-center gap-1.5 max-w-[85%]">
                        <span className="eyebrow text-[0.58rem] text-brass-light uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-black/70 border border-brass-light/30 backdrop-blur-md truncate">
                          {project.category}
                        </span>
                        {project.isTest && (
                          <span className="hidden sm:inline-block eyebrow text-[0.55rem] text-white uppercase tracking-wider px-2 py-0.5 rounded-full bg-brass-light/20 border border-brass-light/40 text-brass-light backdrop-blur-md">
                            Interactive
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Content Details */}
                    <div className="p-6 sm:p-7">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="eyebrow text-xs text-brass-light/80 font-mono">{project.location}</span>
                        <span className="eyebrow text-xs text-white/50 font-mono">{project.area}</span>
                      </div>

                      <h2 className="font-display text-2xl font-light text-white group-hover:text-brass-light transition-colors mb-3">
                        {project.title}
                      </h2>

                      <p className="eyebrow text-xs text-white/65 leading-relaxed font-light line-clamp-3">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Action Footer */}
                  <div className="px-6 sm:px-7 pb-6 pt-0">
                    <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs font-semibold uppercase tracking-[0.14em] text-brass-light group-hover:text-white transition-colors">
                      <span>Explore Showcase</span>
                      <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <Divider label="Architectural Blueprint Inspection" />

        {/* Bottom CTA to Architecture Page */}
        <section className="mx-auto max-w-7xl px-6 lg:px-10 mt-8 sm:mt-12">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 rounded-2xl bg-gradient-to-r from-brass-dark/30 via-charcoal-light/60 to-charcoal-light/30 border border-brass-light/30 p-6 sm:p-8 backdrop-blur-lg">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-light text-white">Looking for Structural CAD Blueprints?</h3>
              <p className="eyebrow text-xs text-white/70 mt-1">Inspect interactive X-ray blueprint elevations and subterranean car vault engineering.</p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
              <Link
                href="/architecture"
                className="rounded-full bg-brass-light px-7 py-3 text-center text-xs font-medium uppercase tracking-[0.14em] text-charcoal transition-all hover:bg-white hover:scale-105"
              >
                View Architecture
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-white/30 px-6 py-3 text-center text-xs font-medium uppercase tracking-[0.14em] text-white transition-all hover:border-brass-light hover:text-brass-light"
              >
                Book Consultation
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
