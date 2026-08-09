"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import LoadingScreen from "@/components/LoadingScreen";
import Divider from "@/components/Divider";
import { useLenis } from "@/hooks/useLenis";

const PROJECT_TYPES = [
  "Bespoke Villa Construction",
  "Architecture Blueprinting",
  "Interior Masterplan",
  "Private Estate Renovation",
];

const BUDGET_RANGES = [
  "$2M – $5M",
  "$5M – $10M",
  "$10M+",
];

const GLOBAL_OFFICES = [
  {
    city: "Lake Como",
    country: "Italy",
    address: "Villa Meridian, Via Bellagio 42, 22021 Como",
    phone: "+39 031 950 112",
    email: "como@meridian-estates.com",
    timezone: "CET (UTC+1)",
    tag: "European HQ",
  },
  {
    city: "Marbella",
    country: "Spain",
    address: "Golden Mile Suite, Av. Bulevar Alfonso Hohenlohe",
    phone: "+34 952 820 440",
    email: "marbella@meridian-estates.com",
    timezone: "CET (UTC+1)",
    tag: "Mediterranean Atelier",
  },
  {
    city: "Zurich",
    country: "Switzerland",
    address: "Bahnhofstrasse 18, Suite 400, 8001 Zürich",
    phone: "+41 44 218 90 00",
    email: "zurich@meridian-estates.com",
    timezone: "CET (UTC+1)",
    tag: "Engineering Hub",
  },
  {
    city: "Dubai",
    country: "United Arab Emirates",
    address: "Palm Jumeirah Executive Tower 10, Dubai",
    phone: "+971 4 368 8800",
    email: "dubai@meridian-estates.com",
    timezone: "GST (UTC+4)",
    tag: "Middle East Studio",
  },
];

const FAQS = [
  {
    q: "How does the private consultation process work for overseas estates?",
    a: "Our executive architectural team conducts initial private consultations via secure video conferencing or in-person at any of our global ateliers in Lake Como, Marbella, Zurich, or Dubai. We review your land topography, spatial goals, and local building regulations before preparing a concept masterplan.",
  },
  {
    q: "Can Meridian handle both structural architectural engineering and interior design?",
    a: "Yes. Meridian provides an integrated end-to-end luxury architectural service, overseeing structural concrete engineering, thermal envelope glass facade fabrication, and bespoke interior wood/limestone furnishing as a single unified work of design.",
  },
  {
    q: "What is the typical timeline for a custom luxury villa project?",
    a: "Concept design and architectural blueprinting typically take 8 to 12 weeks. Permitting and full-scale ground-up estate construction generally range from 14 to 22 months depending on custom cantilever engineering and site complexities.",
  },
  {
    q: "Do you sign Non-Disclosure Agreements (NDAs) prior to project discussions?",
    a: "Absolutely. Confidentiality is paramount for our high-net-worth clients. We routinely execute mutual NDAs before reviewing site coordinates, financial parameters, or proprietary CAD blueprints.",
  },
];

export default function ContactPage() {
  useLenis();

  const [selectedService, setSelectedService] = useState(PROJECT_TYPES[0]);
  const [selectedBudget, setSelectedBudget] = useState(BUDGET_RANGES[1]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  }

  return (
    <>
      <LoadingScreen />
      <CustomCursor />
      <Navbar />

      <main className="relative min-h-screen w-full max-w-full overflow-x-hidden bg-charcoal pt-32 sm:pt-40 md:pt-44 pb-24 text-white">
        {/* Ambient Gold Background Glow */}
        <div className="pointer-events-none absolute left-1/2 top-32 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-brass-light/5 blur-[180px]" />

        {/* Page Hero Header */}
        <section className="mx-auto max-w-7xl px-6 lg:px-10 mb-12 sm:mb-20">
          <div className="flex flex-col items-start space-y-4 sm:space-y-6 max-w-3xl">
            <span className="eyebrow text-brass-light text-xs tracking-widest uppercase">
              Private Consultation & Inquiries
            </span>
            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-light leading-snug sm:leading-[1.08] text-white">
              Initiate Your <br />
              <span className="italic font-normal text-brass-light">Architectural Masterpiece.</span>
            </h1>

            <p className="eyebrow text-sm sm:text-base text-white/70 leading-relaxed max-w-2xl font-light">
              Whether constructing a landmark hillside sanctuary, commissioning a CAD blueprint masterplan, or furnishing a private luxury estate, our executive architectural team is at your service.
            </p>
          </div>
        </section>

        {/* Main Grid: Form + Global Contacts */}
        <section className="mx-auto max-w-7xl px-6 lg:px-10 mb-20 sm:mb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left: Consultation Request Form */}
            <div className="lg:col-span-7 rounded-3xl bg-charcoal-light/30 border border-white/10 p-6 sm:p-10 backdrop-blur-xl shadow-2xl">
              <h2 className="font-display text-2xl sm:text-3xl font-light text-white mb-2">
                Request a Private Consultation
              </h2>
              <p className="eyebrow text-xs text-white/60 mb-8 font-light">
                Complete the inquiry form below to connect directly with our lead architectural principals.
              </p>

              {isSubmitted ? (
                <div className="rounded-2xl border border-brass-light/40 bg-brass-dark/20 p-8 text-center space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brass-light/20 text-brass-light">
                    <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-display text-2xl font-light text-white">Consultation Request Received</h3>
                  <p className="eyebrow text-xs text-white/70 leading-relaxed max-w-md mx-auto">
                    Thank you, <span className="text-brass-light font-semibold">{formData.name}</span>. Our executive concierge has received your details and will contact you within 24 hours to schedule your private briefing.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({ name: "", email: "", phone: "", location: "", message: "" });
                    }}
                    className="mt-4 rounded-full border border-white/30 px-6 py-2.5 text-xs uppercase tracking-widest text-white hover:border-brass-light hover:text-brass-light transition-all"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Service Scope Selection */}
                  <div>
                    <label className="eyebrow text-[0.65rem] text-brass-light uppercase tracking-widest block mb-2 font-semibold">
                      Project Service Scope
                    </label>
                    <div className="flex flex-wrap gap-2.5">
                      {PROJECT_TYPES.map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setSelectedService(type)}
                          className={`rounded-full px-4 py-2 text-xs transition-all duration-300 ${
                            selectedService === type
                              ? "bg-brass-light text-charcoal font-semibold shadow-md"
                              : "bg-white/5 border border-white/10 text-white/70 hover:border-brass-light/40 hover:text-white"
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Budget Selector */}
                  <div>
                    <label className="eyebrow text-[0.65rem] text-brass-light uppercase tracking-widest block mb-2 font-semibold">
                      Estimated Investment Budget
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {BUDGET_RANGES.map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setSelectedBudget(b)}
                          className={`rounded-xl py-2.5 text-center text-xs transition-all duration-300 ${
                            selectedBudget === b
                              ? "bg-brass-light/20 border border-brass-light text-brass-light font-semibold shadow-sm"
                              : "bg-white/5 border border-white/10 text-white/70 hover:border-white/30"
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Input Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="eyebrow text-[0.65rem] text-white/60 uppercase tracking-widest block mb-1.5 font-medium">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Lord Alexander Sterling"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder-white/30 focus:border-brass-light focus:outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label className="eyebrow text-[0.65rem] text-white/60 uppercase tracking-widest block mb-1.5 font-medium">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="a.sterling@private-office.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder-white/30 focus:border-brass-light focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="eyebrow text-[0.65rem] text-white/60 uppercase tracking-widest block mb-1.5 font-medium">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        placeholder="+41 44 218 9000"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder-white/30 focus:border-brass-light focus:outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label className="eyebrow text-[0.65rem] text-white/60 uppercase tracking-widest block mb-1.5 font-medium">
                        Target Location
                      </label>
                      <input
                        type="text"
                        placeholder="Lake Como, Italy"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder-white/30 focus:border-brass-light focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  {/* Message Field */}
                  <div>
                    <label className="eyebrow text-[0.65rem] text-white/60 uppercase tracking-widest block mb-1.5 font-medium">
                      Project Vision & Specifications
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Share details regarding your site dimensions, architectural preferences, or preliminary goals..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder-white/30 focus:border-brass-light focus:outline-none transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex items-center justify-center gap-2 w-full rounded-full bg-brass-light py-4 text-center text-xs font-bold uppercase tracking-[0.16em] text-charcoal shadow-xl transition-all hover:bg-white hover:scale-[1.01] active:scale-95 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin h-4 w-4 text-charcoal" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Encrypting & Transmitting...
                      </span>
                    ) : (
                      <>
                        <span>Submit Private Inquiry</span>
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Right: Direct Concierge Hotline & Quick Details */}
            <div className="lg:col-span-5 space-y-8">
              <div className="rounded-3xl bg-gradient-to-b from-brass-dark/20 via-charcoal-light/40 to-charcoal-light/20 border border-brass-light/30 p-6 sm:p-8 backdrop-blur-xl">
                <span className="eyebrow text-brass-light text-[0.68rem] tracking-[0.2em] uppercase font-bold block mb-2">
                  Direct VIP Concierge
                </span>
                <h3 className="font-display text-2xl font-light text-white mb-4">
                  Immediate Executive Contact
                </h3>

                <div className="space-y-4 text-sm font-light">
                  <div className="flex items-center gap-3.5 border-b border-white/10 pb-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brass-light/10 text-brass-light">
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <span className="eyebrow text-[0.6rem] text-white/50 uppercase block">Private Line</span>
                      <a href="tel:+41442189000" className="eyebrow text-xs text-white hover:text-brass-light transition-colors font-medium">
                        +41 44 218 90 00
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5 border-b border-white/10 pb-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brass-light/10 text-brass-light">
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <span className="eyebrow text-[0.6rem] text-white/50 uppercase block">Encrypted Concierge</span>
                      <a href="mailto:concierge@meridian-estates.com" className="eyebrow text-xs text-white hover:text-brass-light transition-colors font-medium">
                        concierge@meridian-estates.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brass-light/10 text-brass-light">
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <span className="eyebrow text-[0.6rem] text-white/50 uppercase block">Consultation Hours</span>
                      <span className="eyebrow text-xs text-white/80 font-medium">Mon – Sat • 08:00 – 20:00 CET</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Security & NDA Protocol Card */}
              <div className="rounded-3xl bg-charcoal-light/20 border border-white/10 p-6 sm:p-8 backdrop-blur-md">
                <div className="flex items-center gap-3 mb-3">
                  <svg className="h-5 w-5 text-brass-light" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <h4 className="font-display text-lg font-light text-white">Confidentiality Guarantee</h4>
                </div>
                <p className="eyebrow text-xs text-white/60 leading-relaxed font-light">
                  All blueprints, financial budgets, and site coordinates shared with Meridian remain strictly confidential under mutual NDA protocols.
                </p>
              </div>
            </div>

          </div>
        </section>

        <Divider label="Global Ateliers & Offices" />

        {/* Global Headquarters & Offices Grid */}
        <section className="mx-auto max-w-7xl px-6 lg:px-10 my-16 sm:my-24">
          <div className="mb-10 sm:mb-14 text-center max-w-2xl mx-auto">
            <span className="eyebrow text-brass-light text-xs tracking-widest uppercase">Global Footprint</span>
            <h2 className="font-display text-3xl sm:text-4xl font-light text-white mt-2">
              Our International Ateliers
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {GLOBAL_OFFICES.map((office) => (
              <div
                key={office.city}
                className="group rounded-2xl bg-charcoal-light/40 border border-white/10 p-6 sm:p-7 backdrop-blur-md transition-all duration-500 hover:border-brass-light/50 hover:-translate-y-1"
              >
                {/* Header Tag & Timezone */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <span className="eyebrow text-[0.62rem] text-brass-light tracking-[0.16em] uppercase px-2.5 py-1 rounded-full bg-brass-light/10 border border-brass-light/20">
                    {office.tag}
                  </span>
                  <span className="eyebrow text-[0.62rem] text-white/50 font-mono shrink-0">
                    {office.timezone}
                  </span>
                </div>

                {/* City & Country */}
                <h3 className="font-display text-2xl font-light text-white mb-0.5">
                  {office.city}
                </h3>
                <span className="eyebrow text-[0.7rem] text-brass-light/80 block mb-3 font-semibold uppercase tracking-wider">
                  {office.country}
                </span>

                {/* Address */}
                <p className="eyebrow text-xs text-white/65 leading-relaxed mb-5 font-light">
                  {office.address}
                </p>

                {/* Contact Phone & Email */}
                <div className="pt-4 border-t border-white/10 space-y-2">
                  <a
                    href={`tel:${office.phone.replace(/\s+/g, '')}`}
                    className="eyebrow text-xs text-white/90 hover:text-brass-light block transition-colors font-medium"
                  >
                    {office.phone}
                  </a>
                  <a
                    href={`mailto:${office.email}`}
                    className="eyebrow text-[0.68rem] text-white/70 hover:text-brass-light block transition-colors break-all leading-normal"
                  >
                    {office.email}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        <Divider label="Frequently Asked Questions" />

        {/* FAQ Accordion Section */}
        <section className="mx-auto max-w-4xl px-6 lg:px-10 my-16 sm:my-24">
          <div className="mb-10 text-center">
            <span className="eyebrow text-brass-light text-xs tracking-widest uppercase">Client Guidance</span>
            <h2 className="font-display text-3xl sm:text-4xl font-light text-white mt-2">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-charcoal-light/30 border border-white/10 overflow-hidden transition-colors hover:border-white/20"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between p-6 text-left transition-colors"
                  >
                    <span className="font-display text-lg font-light text-white pr-4">{faq.q}</span>
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 text-brass-light transition-transform duration-300 ${isOpen ? "rotate-45 bg-brass-light/10 border-brass-light/40" : ""}`}>
                      +
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-0 border-t border-white/5">
                      <p className="eyebrow text-xs text-white/70 leading-relaxed font-light mt-4">
                        {faq.a}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Bottom CTA Section */}
        <section className="mx-auto max-w-7xl px-6 lg:px-10 mt-16">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 rounded-2xl bg-gradient-to-r from-brass-dark/30 via-charcoal-light/60 to-charcoal-light/30 border border-brass-light/30 p-6 sm:p-8 backdrop-blur-lg">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-light text-white">Looking for Architectural Blueprints?</h3>
              <p className="eyebrow text-xs text-white/70 mt-1">Explore our interactive CAD blueprint gallery and 3D coverflow estate renders.</p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
              <Link
                href="/architecture"
                className="rounded-full bg-brass-light px-7 py-3 text-center text-xs font-medium uppercase tracking-[0.14em] text-charcoal transition-all hover:bg-white hover:scale-105"
              >
                View Architecture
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
