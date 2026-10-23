import Image from "next/image";
import type { Program } from "@/content/programs";

export default function ProgramHighlights({ p }: { p: Program }) {
  const mosaic = p.gallery.slice(0, 4);

  return (
    <section aria-labelledby="highlights-title" className="screen grid bg-bg-deep lg:grid-cols-2">
      <div className="grid min-h-[60svh] grid-cols-2 grid-rows-2 gap-px bg-line lg:min-h-0">
        {mosaic.map((src, i) => (
          <div key={src} className="relative overflow-hidden bg-bg-deep">
            <Image
              src={src}
              alt={`${p.name} training moment ${i + 1}`}
              fill
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="object-cover transition-transform duration-[1200ms] ease-out-expo hover:scale-105"
            />
          </div>
        ))}
      </div>

      <div className="flex flex-col justify-center px-[var(--gutter)] py-[var(--section-y)] lg:px-[clamp(2.5rem,6vw,6rem)]">
        <h2 id="highlights-title" data-reveal className="title">
          What you&rsquo;ll experience
        </h2>
        <ul className="mt-tight border-t border-line">
          {p.highlights.map((h) => (
            <li key={h} data-reveal className="flex items-start gap-tight border-b border-line py-2.5">
              <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-amber" />
              <span className="text-[0.9375rem] leading-relaxed text-ink/90 sm:text-base">{h}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
