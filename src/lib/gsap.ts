"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export { gsap, ScrollTrigger, useGSAP };

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Element to scroll to for a section. A pinned section sits inside GSAP's pin-spacer,
 * whose position is the section's natural one. Both carry scroll-margin-top: var(--nav-h),
 * which Lenis honours, so they land right under the header.
 */
export const sectionTarget = (el: HTMLElement) =>
  el.parentElement?.classList.contains("pin-spacer") ? el.parentElement : el;

/** Current fixed header height in px, read from the --nav-h token. */
export const navHeight = () =>
  typeof window === "undefined"
    ? 0
    : parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav-h")) || 0;
