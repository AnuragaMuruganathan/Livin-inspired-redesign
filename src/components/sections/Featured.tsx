import Image from "next/image";
import { getProgram, programDates } from "@/content/programs";
import SplitWords from "../SplitWords";
import Button from "../ui/Button";

export default function Featured() {
  const p = getProgram("200-hour-teacher-training")!;

  return (
    <section id="welcome" aria-label="Welcome" className="screen grid grid-rows-[auto_1fr] bg-bg">
      <div className="container-x grid items-end gap-tight py-[var(--section-y)] lg:grid-cols-[2fr_1fr]">
        <SplitWords
          text="Yoga as a way of living in the modern world."
          className="text-[clamp(1.625rem,min(3.4vw,5.4vh),3.25rem)] font-extralight uppercase leading-[1.15] tracking-[0.08em] text-balance"
        />
        <p data-reveal className="lede lg:pb-1">
          A consciousness collective offering ongoing classes, workshops, immersions, retreats and certified yoga
          teacher trainings in Bali and online.
        </p>
      </div>

      <article className="grid border-t border-line lg:grid-cols-2">
        <div className="relative min-h-[46svh] overflow-hidden lg:min-h-[300px]">
          <Image
            src="/images/bali-yoga-200hr-teacher-training.jpg"
            alt="Students in a circle around a mandala at The Yoga Barn, Bali"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col justify-center gap-tight bg-surface px-[var(--gutter)] py-[var(--section-y)] lg:px-[clamp(2.5rem,5vw,5rem)]">
          <div data-reveal className="flex items-center justify-between gap-tight">
            <div className="min-w-0">
              <h3 className="text-[clamp(1.75rem,3vw,2.75rem)] font-light uppercase leading-tight tracking-[0.12em]">
                {p.name}
              </h3>
              <p className="mt-tight text-sm uppercase tracking-[0.16em] text-ink-muted">200HR {p.kind}</p>
            </div>
            <Image
              src="/images/ryt-200-badge.png"
              alt="Yoga Alliance RYT 200 approved program"
              width={268}
              height={268}
              className="size-14 shrink-0 sm:size-16"
            />
          </div>

          <ul data-reveal className="flex flex-wrap gap-tight" aria-label="Approach">
            {["Soma-first", "Fascia-led", "Embodied living"].map((c) => (
              <li key={c} className="chip">
                {c}
              </li>
            ))}
          </ul>

          <dl data-reveal className="grid grid-cols-2 border-y border-line">
            <div className="border-r border-line py-3.5 pr-4">
              <dt className="text-xs uppercase tracking-[0.16em] text-ink-muted">Dates</dt>
              <dd className="mt-1 text-amber">{programDates(p)}</dd>
            </div>
            <div className="py-3.5 pl-5">
              <dt className="text-xs uppercase tracking-[0.16em] text-ink-muted">Venue</dt>
              <dd className="mt-1">{p.venue}</dd>
            </div>
          </dl>

          <div data-reveal className="flex flex-col gap-tight xs:flex-row">
            <Button href={`/${p.slug}`}>Discover the training</Button>
            <Button href={p.cta.href} variant="ghost" arrow={false}>
              {p.cta.label}
            </Button>
          </div>
        </div>
      </article>
    </section>
  );
}
