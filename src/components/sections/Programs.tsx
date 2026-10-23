"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { programs, programDates, type Program } from "@/content/programs";
import { gsap, useGSAP, navHeight } from "@/lib/gsap";
import { ArrowRight, ArrowUpRight } from "../ui/Icons";

function Card({ p }: { p: Program }) {
  return (
    <li className="relative shrink-0 bg-bg-deep lg:h-full lg:w-[clamp(300px,24vw,380px)]">
      <Link
        href={`/${p.slug}`}
        className="group relative flex h-full min-h-36 overflow-hidden sm:aspect-[4/5] sm:min-h-0 lg:aspect-auto"
      >
        <div className="relative w-2/5 shrink-0 overflow-hidden sm:absolute sm:inset-0 sm:w-full">
          <Image
            src={p.card}
            alt=""
            fill
            sizes="(min-width: 1024px) 600px, (min-width: 640px) 50vw, 40vw"
            className="object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-105"
          />
        </div>
        <div aria-hidden="true" className="scrim-b absolute inset-0 hidden sm:block" />

        <div className="relative z-[2] flex flex-1 flex-col justify-between gap-tight bg-surface p-4 sm:justify-end sm:bg-transparent sm:p-6">
          <div>
            {/* Two-line slots so titles and subtitles line up across the rail whether they wrap or not. */}
            <h3 className="flex items-end text-base font-normal uppercase leading-snug tracking-[0.12em] text-balance sm:min-h-[2lh] sm:text-xl">
              {p.name}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:min-h-[2lh] sm:text-sm">{p.kind}</p>
          </div>
          <div className="flex items-center justify-between gap-tight border-t border-ink/15 pt-tight text-xs uppercase tracking-[0.14em]">
            <span>
              <span className="text-amber">{p.hours}</span>
              <span className="text-ink-muted"> · {p.mode}</span>
              <span className="mt-1 block normal-case tracking-[0.04em] text-ink">{programDates(p)}</span>
            </span>
            <ArrowUpRight
              width={18}
              height={18}
              className="shrink-0 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </div>
        </div>
      </Link>
    </li>
  );
}

export default function Programs() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = section.current!;
        const rail = track.current!;
        el.style.overflowX = "hidden";
        const distance = () => Math.max(0, rail.scrollWidth - el.clientWidth);

        gsap.to(rail, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: () => `top ${navHeight()}`,
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
        return () => {
          el.style.overflowX = "";
        };
      });
      return () => mm.revert();
    },
    { scope: section },
  );

  return (
    <section
      ref={section}
      id="programs"
      aria-labelledby="programs-title"
      className="relative bg-bg-deep lg:h-[var(--screen)] lg:overflow-x-auto"
    >
      <div ref={track} className="flex flex-col lg:h-full lg:w-max lg:flex-row">
        <div className="flex shrink-0 flex-col justify-center gap-tight px-[var(--gutter)] py-[var(--section-y)] lg:w-[clamp(340px,32vw,500px)]">
          <div>
            <h2 id="programs-title" className="title">
              Our offerings
            </h2>
            <p className="lede mt-tight">
              Embrace your full potential through self-awareness, meditation and embodied movement practices.
            </p>
          </div>

          <div className="flex items-center gap-tight">
            <Image
              src="/images/yoga-alliance-rys300-yacep.png"
              alt="Yoga Alliance RYS 300 and YACEP"
              width={421}
              height={200}
              className="h-[clamp(3.5rem,8vh,4.5rem)] w-auto"
            />
            <p className="text-xs uppercase leading-relaxed tracking-[0.18em] text-ink-muted">
              Accredited by
              <br />
              Yoga Alliance
            </p>
          </div>

          <p aria-hidden="true" className="hidden items-center gap-tight text-xs uppercase tracking-[0.2em] text-ink-muted lg:flex">
            Scroll to explore <ArrowRight width={16} height={16} className="text-amber" />
          </p>
        </div>

        <ul className="grid gap-px bg-line sm:grid-cols-2 lg:flex lg:h-full" aria-label="Programs">
          {programs.map((p) => (
            <Card key={p.slug} p={p} />
          ))}
        </ul>
      </div>
    </section>
  );
}
