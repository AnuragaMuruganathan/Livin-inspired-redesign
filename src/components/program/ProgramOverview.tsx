import { programDates, type Program } from "@/content/programs";

export default function ProgramOverview({ p }: { p: Program }) {
  const facts = [
    { label: "Hours", value: p.hours },
    { label: "Format", value: p.mode === "Online" ? "Online · self-paced" : "In-person" },
    { label: "Dates", value: programDates(p), accent: true },
    { label: "Venue", value: p.venue },
    { label: "Investment", value: p.price ?? "On application" },
    { label: "Certification", value: p.certification },
  ];

  return (
    <section id="overview" aria-labelledby="overview-title" className="screen grid bg-bg lg:grid-cols-2">
      <div className="flex flex-col justify-center gap-tight px-[var(--gutter)] py-[var(--section-y)] lg:px-[clamp(2.5rem,6vw,6rem)]">
        <h2 id="overview-title" data-reveal className="text-[clamp(1.75rem,3.4vw,3rem)] font-extralight uppercase leading-[1.15] tracking-[0.08em] text-balance">
          {p.tagline}
        </h2>
        <p data-reveal className="lede text-ink/80">
          {p.intro}
        </p>
        <ul data-reveal className="flex flex-wrap gap-tight" aria-label="Pillars">
          {p.pillars.map((x) => (
            <li key={x} className="chip text-ink-muted">
              {x}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col justify-center bg-surface px-[var(--gutter)] py-[var(--section-y)] lg:px-[clamp(2.5rem,5vw,5rem)]">
        <dl data-reveal className="grid grid-cols-2 border-t border-line">
          {facts.map((f, i) => (
            <div key={f.label} className={`border-b border-line py-3 ${i % 2 ? "border-l pl-4 sm:pl-6" : "pr-4"}`}>
              <dt className="text-xs uppercase tracking-[0.18em] text-ink-muted">{f.label}</dt>
              <dd className={`mt-1 text-base leading-snug sm:text-lg ${f.accent ? "text-amber" : ""}`}>{f.value}</dd>
            </div>
          ))}
        </dl>
        <ul data-reveal className="mt-tight flex flex-col gap-tight" aria-label="Included">
          {p.inclusions.map((x) => (
            <li key={x} className="flex items-start gap-tight text-sm leading-relaxed text-ink/85">
              <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-amber" />
              {x}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
