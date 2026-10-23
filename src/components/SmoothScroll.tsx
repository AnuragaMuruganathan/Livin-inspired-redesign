"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { ReactLenis, useLenis, type LenisRef } from "lenis/react";
import { gsap, ScrollTrigger, prefersReducedMotion, sectionTarget } from "@/lib/gsap";

/** Fades up every [data-reveal] element as it enters the viewport. */
function useReveals(pathname: string) {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 88%",
        once: true,
        onEnter: (els) =>
          gsap.to(els, {
            opacity: 1,
            y: 0,
            duration: 1.1,
            ease: "expo.out",
            stagger: 0.08,
            overwrite: true,
          }),
      });
    });
    return () => ctx.revert();
  }, [pathname]);
}

function ScrollSync() {
  const pathname = usePathname();
  const lenis = useLenis(() => ScrollTrigger.update());

  useReveals(pathname);

  // Land on the right section when arriving with a hash (e.g. /#about from a program page).
  useEffect(() => {
    if (!lenis) return;
    const hash = window.location.hash;
    if (!hash) {
      lenis.scrollTo(0, { immediate: true, force: true });
      return;
    }
    const go = () => {
      ScrollTrigger.refresh();
      // Lenis may still hold the previous page's scroll limit after a client-side navigation.
      lenis.resize();
      const el = document.querySelector<HTMLElement>(hash);
      if (el) lenis.scrollTo(sectionTarget(el), { immediate: true, force: true });
    };
    const id = window.setTimeout(go, 120);
    return () => window.clearTimeout(id);
  }, [lenis, pathname]);

  return null;
}

export default function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<LenisRef>(null);

  useEffect(() => {
    const update = (time: number) => lenisRef.current?.lenis?.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    return () => gsap.ticker.remove(update);
  }, []);

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{ autoRaf: false, lerp: 0.1, smoothWheel: !prefersReducedMotion(), anchors: false }}
    >
      <ScrollSync />
      {children}
    </ReactLenis>
  );
}
