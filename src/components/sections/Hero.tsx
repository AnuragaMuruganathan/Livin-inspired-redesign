"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import SectionLink from "../SectionLink";
import Button from "../ui/Button";
import { ArrowRight } from "../ui/Icons";

const slides = [
  { src: "/images/carlos-livin-inspired-yoga-bali.jpg", alt: "Carlos playing a kora at sunset on the Bali coast", position: "50% 40%" },
  { src: "/images/carlos-romero-yoga-bali.jpg", alt: "Carlos with open arms facing the ocean", position: "50% 40%" },
  { src: "/images/livininspired-5-1500x8446.jpg", alt: "Carlos seated with a kora in a Balinese doorway", position: "50% 50%" },
  { src: "/images/200-hour-yoga-teaching-training-carlos-bali.jpg", alt: "Carlos on a sunlit deck by the sea", position: "30% 50%" },
];

const SLIDE_MS = 6500;

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const id = window.setInterval(() => {
      setIndex((i) => {
        setPrev(i);
        return (i + 1) % slides.length;
      });
    }, SLIDE_MS);
    return () => window.clearInterval(id);
  }, []);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from("[data-hero-line]", { yPercent: 110, duration: 1.6, stagger: 0.12, delay: 0.15 })
        .from("[data-hero-fade]", { opacity: 0, y: 24, duration: 1.2, stagger: 0.1 }, "-=1.1");

      gsap.to("[data-hero-content]", {
        y: -80,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom 30%", scrub: true },
      });
    },
    { scope: root },
  );

  const go = (i: number) => {
    setPrev(index);
    setIndex(i);
  };

  return (
    <section ref={root} data-hero aria-label="Introduction" className="relative h-[100svh] min-h-[560px] overflow-hidden bg-bg-deep">
      {slides.map((s, i) => {
        const shown = i === index || i === prev;
        return (
          <div
            key={s.src}
            aria-hidden={i !== index}
            className={`absolute inset-0 transition-opacity duration-[1800ms] ease-in-out ${i === index ? "z-[1] opacity-100" : "z-0 opacity-0"}`}
          >
            <Image
              src={s.src}
              alt={s.alt}
              fill
              preload={i === 0}
              sizes="(orientation: portrait) 170vh, 100vw"
              className="object-cover"
              style={{
                objectPosition: s.position,
                animation: shown ? `kenburns ${SLIDE_MS + 1800}ms ease-out forwards` : "none",
              }}
            />
          </div>
        );
      })}

      <div
        aria-hidden="true"
        className="absolute inset-0 z-[2] bg-[linear-gradient(to_bottom,rgb(18_18_18/0.7)_0%,rgb(18_18_18/0)_22%,rgb(18_18_18/0)_45%,rgb(18_18_18/0.9)_100%)]"
      />

      <div
        data-hero-content
        className="container-x relative z-[3] flex h-full flex-col justify-end pb-[clamp(2rem,6vh,4.5rem)] pt-[var(--nav-h)]"
      >
        <h1 className="display text-[clamp(3rem,12vw,7rem)] xl:text-[min(7vw,7.5rem)]">
          <span className="block overflow-hidden pb-[0.06em] xl:inline-block">
            <span data-hero-line className="block">Livin&rsquo;</span>
          </span>{" "}
          <span className="block overflow-hidden pb-[0.06em] xl:inline-block">
            <span data-hero-line className="block">Inspired</span>
          </span>
        </h1>

        <div className="mt-tight flex flex-col gap-tight border-t border-ink/20 pt-tight md:flex-row md:items-center md:justify-between">
          <p data-hero-fade className="max-w-md text-base font-light uppercase tracking-[0.18em] text-ink md:text-lg">
            {site.tagline}
          </p>
          <div data-hero-fade className="flex flex-col gap-tight xs:flex-row">
            <SectionLink
              id="programs"
              className="group inline-flex min-h-12 cursor-pointer items-center justify-center gap-3 rounded-full bg-amber px-7 text-xs font-medium uppercase tracking-[0.2em] text-bg-deep transition-colors duration-300 hover:bg-amber-soft"
            >
              Explore programs
              <ArrowRight width={16} height={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </SectionLink>
            <Button href="/200-hour-teacher-training" variant="ghost">
              200HR Training
            </Button>
          </div>
        </div>

        <div data-hero-fade className="mt-tight flex items-center gap-tight" role="group" aria-label="Choose background image">
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show photo: ${s.alt}`}
              aria-pressed={i === index}
              className="group flex h-11 w-11 cursor-pointer items-center"
            >
              <span className={`block h-px w-full transition-colors duration-500 ${i === index ? "bg-amber" : "bg-ink/35 group-hover:bg-ink/70"}`} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
