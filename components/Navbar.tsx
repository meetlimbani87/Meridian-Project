"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

const LINKS = [
  { num: "01", label: "Home", href: "/" },
  { num: "02", label: "Architecture", href: "/architecture" },
  { num: "03", label: "Projects", href: "/projects" },
  { num: "04", label: "Why Us", href: "/#why-us" },
  { num: "05", label: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const isSubpage = pathname !== "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock background scroll while mobile menu is open, and reset on close
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    function onResize() {
      if (window.innerWidth >= 1280) {
        setMenuOpen(false);
        document.body.style.overflow = "";
      }
    }
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  // Auto-close menu when pathname changes
  useEffect(() => {
    setMenuOpen(false);
    document.body.style.overflow = "";
  }, [pathname]);

  function handleNavClick() {
    setMenuOpen(false);
    document.body.style.overflow = "";
  }

  const showGlass = scrolled || menuOpen || isSubpage;

  return (
    <>
      {/* Main Top Header Bar */}
      <header
        className={`fixed inset-x-0 top-0 z-[101] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          menuOpen
            ? "bg-[#16130F] py-4"
            : showGlass
            ? "bg-[#16130F]/90 backdrop-blur-xl py-4 shadow-[0_8px_32px_rgba(0,0,0,0.6)]"
            : "bg-gradient-to-b from-black/70 via-black/30 to-transparent py-6"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
          <Link
            href="/"
            className="font-display text-xl italic tracking-wide text-white transition-opacity hover:opacity-80 flex items-center gap-2"
            data-cursor-hover
            onClick={handleNavClick}
          >
            <span>Meridian</span>
          </Link>

          {/* Desktop Links */}
          <ul className="hidden items-center gap-8 xl:flex">
            {LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    data-cursor-hover
                    className={`group relative text-[0.78rem] font-medium uppercase tracking-[0.14em] transition-colors ${
                      isActive ? "text-brass-light" : "text-white/80 hover:text-white"
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute -bottom-1.5 left-0 h-px bg-brass-light transition-all duration-300 ease-out ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Desktop CTA Button */}
          <Link
            href="/contact"
            data-cursor-hover
            className="hidden rounded-full border border-brass-light/40 bg-brass-light/10 px-6 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-brass-light backdrop-blur-md transition-all hover:bg-brass-light hover:text-charcoal hover:scale-105 xl:inline-block"
          >
            Book Consultation
          </Link>

          {/* Mobile Menu Toggle Button with Luxury Gold 'X' Animation */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className={`relative z-[102] flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300 active:scale-90 xl:hidden ${
              menuOpen
                ? "border-brass-light/60 bg-brass-light/20 text-brass-light shadow-[0_0_25px_rgba(212,175,55,0.4)] rotate-90"
                : "border-white/20 bg-white/5 text-white hover:border-brass-light/40 hover:text-brass-light"
            }`}
            data-cursor-hover
          >
            {menuOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5 transition-transform duration-300"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <div className="flex flex-col items-center justify-center gap-1.5">
                <span className="h-[1.5px] w-5 bg-current transition-transform duration-300" />
                <span className="h-[1.5px] w-5 bg-current transition-opacity duration-300" />
                <span className="h-[1.5px] w-5 bg-current transition-transform duration-300" />
              </div>
            )}
          </button>
        </nav>
      </header>

      {/* Mobile Menu Fullscreen Solid Opaque Dark Luxury Overlay */}
      <div
        className={`fixed inset-0 z-[100] flex flex-col justify-between bg-[#16130F] px-6 sm:px-10 pt-28 pb-8 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] xl:hidden ${
          menuOpen
            ? "pointer-events-auto opacity-100 translate-y-0 scale-100"
            : "pointer-events-none opacity-0 -translate-y-6 scale-98 invisible"
        }`}
      >
        {/* Background Soft Gold Glow */}
        <div className="pointer-events-none absolute right-0 bottom-0 h-[320px] w-[320px] rounded-full bg-brass-light/10 blur-[130px]" />

        {/* Top Header Tag inside Mobile Overlay */}
        <div
          className={`flex items-center justify-between border-b border-white/15 pb-4 transition-all duration-500 delay-75 ${
            menuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
          }`}
        >
          <span className="eyebrow text-[0.68rem] tracking-[0.22em] text-brass-light font-bold uppercase">
            Meridian Estates
          </span>
          <span className="eyebrow text-[0.68rem] tracking-[0.22em] text-white/60 uppercase">
            Navigation Menu
          </span>
        </div>

        {/* Numbered Main Navigation Links */}
        <ul className="flex flex-col gap-5 py-6">
          {LINKS.map((link, idx) => {
            const isActive = pathname === link.href;
            const delayClasses = [
              "delay-[100ms]",
              "delay-[150ms]",
              "delay-[200ms]",
              "delay-[250ms]",
              "delay-[300ms]",
            ];
            const delay = delayClasses[idx] || "delay-[100ms]";

            return (
              <li
                key={link.href}
                className={`transition-all duration-500 ease-out ${delay} ${
                  menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
              >
                <Link
                  href={link.href}
                  onClick={handleNavClick}
                  className="group flex items-baseline gap-4 py-1"
                >
                  <span className="eyebrow text-xs text-brass-light font-mono font-bold transition-colors group-hover:text-white">
                    {link.num}
                  </span>
                  <span
                    className={`font-display text-3xl sm:text-4xl font-light transition-colors ${
                      isActive ? "text-brass-light" : "text-white group-hover:text-brass-light"
                    }`}
                  >
                    {link.label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Bottom Contact Details & Consultation CTA */}
        <div
          className={`flex flex-col gap-5 border-t border-white/15 pt-6 transition-all duration-500 ease-out delay-[350ms] ${
            menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="eyebrow text-[0.6rem] text-brass-light/80 uppercase tracking-widest font-semibold block">
                Direct Contact
              </span>
              <a
                href="mailto:concierge@meridian-estates.com"
                className="eyebrow text-[0.72rem] text-white/90 hover:text-brass-light transition-colors mt-0.5 block truncate font-medium"
              >
                concierge@meridian-estates.com
              </a>
            </div>

            <div>
              <span className="eyebrow text-[0.6rem] text-brass-light/80 uppercase tracking-widest font-semibold block">
                Global Offices
              </span>
              <span className="eyebrow text-[0.72rem] text-white/90 mt-0.5 block truncate font-medium">
                Lake Como • Marbella
              </span>
            </div>
          </div>

          <Link
            href="/contact"
            onClick={handleNavClick}
            className="flex items-center justify-center gap-2 w-full rounded-full bg-brass-light py-4 text-center text-xs font-bold uppercase tracking-[0.16em] text-charcoal shadow-2xl transition-all hover:bg-white hover:scale-[1.02] active:scale-95"
          >
            <span>Book Private Consultation</span>
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>
      </div>
    </>
  );
}
