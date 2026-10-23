import Image from "next/image";

const lineage = ["Hatha", "Ashtanga", "Vinyasa", "Jivamukti", "Dharma Mittra", "Anusara", "Yin", "Embodied Flow"];

const facts = [
  { value: "25+", label: "Years of practice" },
  { value: "E-RYT 500", label: "Yoga Alliance" },
  { value: "Bali", label: "Island of the Gods" },
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="screen grid bg-bg lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="relative min-h-[70svh] overflow-hidden lg:min-h-0">
        <Image
          src="/images/carlos-romero-e-ryt500-instructor.jpg"
          alt="Carlos Romero, founder of Livin’ Inspired"
          fill
          sizes="(min-width: 1024px) 42vw, 100vw"
          className="object-cover object-[50%_30%]"
        />
      </div>

      <div className="flex flex-col justify-center gap-tight px-[var(--gutter)] py-[var(--section-y)] lg:px-[clamp(2.5rem,6vw,6rem)]">
        <div data-reveal>
          <h2 id="about-title" className="display text-[clamp(2.25rem,4.4vw,4.25rem)]">
            Carlos Romero
          </h2>
          <p className="mt-tight text-sm uppercase tracking-[0.2em] text-amber">Founder &amp; lead instructor</p>
        </div>

        <p data-reveal className="lede text-ink/80">
          A surfer yogi from Venezuela and a guide in the art of coherence. Carlos artfully curates every moment of the
          mind-body-spirit journey, leaving just enough space for silence.
        </p>

        <ul data-reveal className="flex flex-wrap gap-tight" aria-label="Yoga lineages">
          {lineage.map((l) => (
            <li key={l} className="chip text-ink-muted">
              {l}
            </li>
          ))}
        </ul>

        <dl data-reveal className="grid grid-cols-3 border-y border-line">
          {facts.map((f, i) => (
            <div key={f.label} className={`py-3 ${i > 0 ? "border-l border-line pl-3 sm:pl-5" : "pr-3"}`}>
              <dt className="sr-only">{f.label}</dt>
              <dd className="whitespace-nowrap text-[clamp(1.125rem,2.4vw,2.25rem)] font-extralight uppercase tracking-[0.02em]">{f.value}</dd>
              <dd className="mt-1 text-xs uppercase leading-snug tracking-[0.12em] text-ink-muted">
                {f.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
