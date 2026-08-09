"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
}

/**
 * Sets up Lenis smooth scroll for desktop mouse devices and syncs it with GSAP.
 * On mobile/touch devices, Lenis is bypassed so native 60fps momentum touch scroll
 * handles the page with zero shaking, jitter, or layout desync.
 */
export function useLenis() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Disable Lenis smooth-scroll on mobile/touch devices to eliminate touch scroll jitter
    const isMobileTouch =
      typeof window !== "undefined" &&
      (window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 1024);

    if (isMobileTouch) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 0,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    function raf(time: number) {
      if (lenisRef.current && !lenisRef.current.isStopped) {
        lenisRef.current.raf(time * 1000);
      }
    }
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    let isDraggingScrollbar = false;

    // Detect when mouse/pointer interacts with native scrollbar region
    function onPointerDown(e: PointerEvent | MouseEvent) {
      const scrollbarWidth = 30;
      const isRightScrollbar = e.clientX >= document.documentElement.clientWidth - scrollbarWidth;
      const isLeftScrollbar = e.clientX <= scrollbarWidth;

      if (isRightScrollbar || isLeftScrollbar) {
        isDraggingScrollbar = true;
        if (lenisRef.current) {
          lenisRef.current.stop();
        }
      }
    }

    function onPointerUp() {
      if (isDraggingScrollbar) {
        isDraggingScrollbar = false;
        if (lenisRef.current) {
          lenisRef.current.start();
        }
      }
    }

    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);

    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      gsap.ticker.remove(raf);
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
    };
  }, []);

  return lenisRef;
}
