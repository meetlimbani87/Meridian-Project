"use client";

import { useEffect } from "react";

export default function CleanConsole() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const originalWarn = console.warn;
    console.warn = (...args: unknown[]) => {
      const msg = typeof args[0] === "string" ? args[0] : "";
      if (
        msg.includes("Skipping auto-scroll behavior due to `position: sticky` or `position: fixed`") ||
        msg.includes("Skipping auto-scroll behavior")
      ) {
        return;
      }
      originalWarn.apply(console, args);
    };

    return () => {
      console.warn = originalWarn;
    };
  }, []);

  return null;
}
