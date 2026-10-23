import Image from "next/image";
import { programDates, type Program } from "@/content/programs";
import { site } from "@/content/site";
import Button from "../ui/Button";

export default function ProgramHero({ p }: { p: Program }) {
  const facts = [p.hours, programDates(p), p.venue];

  return (
    <section data-hero aria-labelledby="program-title" className="relative h-[100svh] min-h-[600px] overflow-hidden bg-bg-deep">
      <Image
        src={p.hero}
        alt=""
        fill
        preload
        sizes="(orientation: portrait) 170vh, 100vw"
        className="object-cover"
        style={{ objectPosition: p.heroPosition ?? "50% 45%", animation: "kenburns 9s ease-out forwards" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(18_18_18/0.7)_0%,rgb(18_18_18/0)_24%,rgb(18_18_18/0.15)_45%,rgb(18_18_18/0.94)_100%)]"
      />

      <div className="container-x relative z-[2] flex h-full flex-col justify-end pb-[clamp(2rem,6vh,4.5rem)] pt-[var(--nav-h)]">
        <h1 id="program-title" className="display max-w-[14ch] text-[clamp(2.5rem,8vw,6.5rem)] text-balance">
          {p.name}
        </h1>
        <p className="mt-tight text-sm uppercase tracking-[0.2em] text-ink/85 md:text-base">{p.kind}</p>

        <div className="mt-tight flex flex-col gap-tight border-t border-ink/20 pt-tight lg:flex-row lg:items-center lg:justify-between">
          <ul className="flex flex-col gap-1 text-sm uppercase tracking-[0.16em] sm:flex-row sm:flex-wrap sm:gap-tight" aria-label="Key details">
            {facts.map((f, i) => (
              <li key={f} className={`${i === 1 ? "text-amber" : "text-ink"} ${i > 0 ? "sm:border-l sm:border-ink/25 sm:pl-tight" : ""}`}>
                {f}
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-tight xs:flex-row">
            <Button href={p.cta.href}>{p.cta.label}</Button>
            <Button href={`mailto:${site.email}?subject=${encodeURIComponent(p.name)}`} variant="ghost" arrow={false}>
              Ask a question
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
