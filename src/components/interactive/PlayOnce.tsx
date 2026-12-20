"use client";

import { useEffect } from "react";

/**
 * Plays the ".fx" drawings once, when they scroll into view. Without
 * JavaScript, with reduced motion, or when a drawing is already on screen at
 * load, the finished state simply stays as it is.
 */
export default function PlayOnce() {
  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.remove("wait");
          io.unobserve(e.target);
        }
      },
      { threshold: 0.35 },
    );
    const waiting = [...document.querySelectorAll(".fx")].filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight,
    );
    for (const el of waiting) {
      el.classList.add("wait");
      io.observe(el);
    }
    return () => {
      io.disconnect();
      for (const el of waiting) el.classList.remove("wait");
    };
  }, []);
  return null;
}
