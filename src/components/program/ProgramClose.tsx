import Image from "next/image";
import Link from "next/link";
import { programDates, programs, type Program } from "@/content/programs";
import { getTestimonial } from "@/content/testimonials";
import { site } from "@/content/site";
import Button from "../ui/Button";
import Avatar from "../ui/Avatar";
import { ArrowLeft, ArrowRight } from "../ui/Icons";

/** Testimonial + call to action, followed by links to the neighbouring programs. */
export default function ProgramClose({ p }: { p: Program }) {
  const t = getTestimonial(p.testimonial);
  const i = programs.findIndex((x) => x.slug === p.slug);
  const prev = programs[(i - 1 + programs.length) % programs.length];
  const next = programs[(i + 1) % programs.length];

  return (
    <>
      <section aria-labelledby="close-title" className="relative flex items-center overflow-hidden bg-bg-deep">
        {/* Reuses the hero photo: already cached, and sharp enough to sit full width. */}
        <Image src={p.hero} alt="" fill sizes="(orientation: portrait) 120vh, 100vw" className="object-cover" style={{ objectPosition: p.heroPosition }} />
        <div aria-hidden="true" className="absolute inset-0 bg-bg-deep/85" />

        <div className="container-x relative z-[2] grid gap-tight py-[var(--section-y)] lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-center">
          {t && (
            <figure data-reveal>
              <blockquote className="text-[clamp(1.25rem,2.3vw,2rem)] font-extralight leading-[1.4] text-balance">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-tight flex items-center gap-tight">
                <Avatar name={t.name} photo={t.photo} px={48} />
                <span className="text-sm uppercase tracking-[0.18em]">{t.name}</span>
              </figcaption>
            </figure>
          )}

          <div data-reveal className="flex flex-col gap-tight border-line lg:border-l lg:pl-10">
            <h2 id="close-title" className="title">
              Begin your journey
            </h2>
            <p className="text-sm uppercase tracking-[0.16em] text-ink-muted">
              <span className="text-amber">{programDates(p)}</span>
              {p.price && <> · {p.price}</>}
            </p>
            <div className="flex flex-col gap-tight xs:flex-row">
              <Button href={p.cta.href}>{p.cta.label}</Button>
              <Button href={`mailto:${site.email}?subject=${encodeURIComponent(p.name)}`} variant="ghost" arrow={false}>
                Email us
              </Button>
            </div>
          </div>
        </div>
      </section>

      <nav aria-label="More programs" className="grid gap-px bg-line sm:grid-cols-2">
        {[
          { item: prev, dir: "Previous" as const },
          { item: next, dir: "Next" as const },
        ].map(({ item, dir }) => (
          <Link
            key={dir}
            href={`/${item.slug}`}
            className={`group relative flex min-h-[calc(var(--screen)*0.38)] items-end overflow-hidden bg-bg-deep p-[var(--gutter)] ${
              dir === "Next" ? "sm:justify-end sm:text-right" : ""
            }`}
          >
            <Image
              src={item.hero}
              alt=""
              fill
              sizes="(min-width: 640px) 50vw, 100vw"
              className="object-cover opacity-45 transition-[opacity,transform] duration-[1200ms] ease-out-expo group-hover:scale-105 group-hover:opacity-65"
              style={{ objectPosition: item.heroPosition }}
            />
            <span className="relative z-[2] flex flex-col gap-1">
              <span className={`flex items-center gap-1 text-xs uppercase tracking-[0.2em] text-ink-muted ${dir === "Next" ? "sm:justify-end" : ""}`}>
                {dir === "Previous" && <ArrowLeft width={16} height={16} />}
                {dir} program
                {dir === "Next" && <ArrowRight width={16} height={16} />}
              </span>
              <span className="text-xl font-light uppercase tracking-[0.12em] sm:text-2xl">{item.name}</span>
              <span className="text-sm text-amber">{item.hours} · {item.mode}</span>
            </span>
          </Link>
        ))}
      </nav>
    </>
  );
}
