"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { testimonials } from "@/content/testimonials";
import { prefersReducedMotion } from "@/lib/gsap";
import Avatar from "../ui/Avatar";

const INTERVAL = 8000;

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [hold, setHold] = useState(false);
  const t = testimonials[index];
  const count = testimonials.length;

  const step = useCallback((d: number) => setIndex((i) => (i + d + count) % count), [count]);

  useEffect(() => {
    if (hold || prefersReducedMotion()) return;
    const id = window.setTimeout(() => step(1), INTERVAL);
    return () => window.clearTimeout(id);
  }, [index, hold, step]);

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      aria-roledescription="carousel"
      className="relative flex items-center overflow-hidden bg-bg-deep"
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={() => setHold(false)}
    >
      <Image
        src="/images/rewiring-expressions-of-yin.jpg"
        alt=""
        fill
        sizes="(orientation: portrait) 170vh, 100vw"
        className="object-cover object-center"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(100deg,rgb(18_18_18/0.9)_0%,rgb(18_18_18/0.72)_55%,rgb(18_18_18/0.35)_100%)]" />

      <div className="container-x relative z-[2] py-[var(--section-y)]">
        <h2 id="testimonials-title" className="sr-only">
          Testimonials
        </h2>

        {/* Keyed so each quote remounts and replays the fade. */}
        <figure key={t.id} role="group" aria-roledescription="slide" aria-label={t.name} className="motion-safe:animate-[fade-up_0.8s_var(--ease-out-expo)]">
          <svg aria-hidden="true" width="44" height="34" viewBox="0 0 44 34" className="text-amber">
            <path
              fill="currentColor"
              d="M0 34V20.4C0 8.9 6.2 2.1 16.6 0l2 4.3C12.3 6.3 9.2 10.3 9 16h9v18H0Zm25.4 0V20.4C25.4 8.9 31.6 2.1 42 0l2 4.3c-6.3 2-9.4 6-9.6 11.7h9V34H25.4Z"
            />
          </svg>
          <blockquote className="mt-tight min-h-[4lh] max-w-4xl text-[clamp(1.25rem,2.6vw,2.375rem)] font-extralight leading-[1.35] tracking-[0.01em] text-balance">
            {t.quote}
          </blockquote>
          <figcaption className="mt-tight flex items-center gap-tight">
            <Avatar name={t.name} photo={t.photo} px={56} />
            <span>
              <span className="block text-sm uppercase tracking-[0.18em]">{t.name}</span>
              <span className="mt-1 block text-sm text-ink-muted">{t.program}</span>
            </span>
          </figcaption>
        </figure>

        <div className="mt-tight flex flex-wrap items-center gap-tight border-t border-line pt-tight">
          <div className="flex items-center gap-tight" role="group" aria-label="Choose testimonial">
            {testimonials.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Testimonial from ${item.name}`}
                aria-pressed={i === index}
                className={`cursor-pointer rounded-full ring-1 ring-offset-2 ring-offset-bg-deep transition-[opacity,box-shadow] duration-300 ${
                  i === index ? "opacity-100 ring-amber" : "opacity-50 ring-transparent hover:opacity-90"
                }`}
              >
                <Avatar name={item.name} photo={item.photo} px={44} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
