import Link from "next/link";
import { nav, site } from "@/content/site";
import { programs } from "@/content/programs";
import SectionLink from "./SectionLink";
import Logo from "./Logo";
import { socialIcons } from "./ui/Icons";

// min-h-6 keeps every link a 24px tap target (WCAG 2.5.8) without spreading the lists.
const linkClass = "inline-flex min-h-6 items-center text-sm text-ink-muted transition-colors hover:text-ink";

export default function Footer({ className = "" }: { className?: string }) {
  const inPerson = programs.filter((p) => p.mode === "In-person");
  const online = programs.filter((p) => p.mode === "Online");

  return (
    <footer className={`border-t border-line bg-bg-deep ${className}`}>
      <div className="container-x grid grid-cols-2 gap-tight py-[var(--section-y)] lg:grid-cols-[1.4fr_1fr_1fr_0.8fr]">
        <div className="col-span-2 flex flex-col gap-tight lg:col-span-1">
          <SectionLink id="top" className="w-fit">
            <span className="sr-only">Livin&rsquo; Inspired, home</span>
            <span aria-hidden="true">
              <Logo />
            </span>
          </SectionLink>
          <p className="max-w-xs text-sm leading-relaxed text-ink-muted">{site.tagline}.</p>
          <div className="-ml-3 flex">
            {site.socials.map((s) => {
              const Icon = socialIcons[s.label];
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex size-11 items-center justify-center rounded-full text-ink-muted transition-colors hover:text-amber"
                >
                  <Icon />
                </a>
              );
            })}
          </div>
        </div>

        {[
          { title: "In-person · Bali", items: inPerson },
          { title: "Online", items: online },
        ].map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <p className="label text-ink">{group.title}</p>
            <ul className="mt-tight flex flex-col gap-tight">
              {group.items.map((p) => (
                <li key={p.slug}>
                  <Link href={`/${p.slug}`} className={linkClass}>
                    {p.hours.replace(" ", "")} {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <nav aria-label="Explore">
          <p className="label text-ink">Explore</p>
          <ul className="mt-tight flex flex-col gap-tight">
            {nav.map((item) => (
              <li key={item.id}>
                <SectionLink id={item.id} className={linkClass}>
                  {item.label}
                </SectionLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-line">
        <div className="container-x flex flex-col gap-tight py-3 text-xs tracking-[0.08em] text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Livin&rsquo; Inspired. All rights reserved.</p>
          <a href={site.refundPolicy} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-6 items-center hover:text-ink">
            Cancellation &amp; Refund Policy
          </a>
        </div>
      </div>
    </footer>
  );
}
