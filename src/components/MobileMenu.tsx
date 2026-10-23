"use client";

import { useEffect, useRef } from "react";
import { useLenis } from "lenis/react";
import { nav, navCta, site } from "@/content/site";
import SectionLink from "./SectionLink";
import Logo from "./Logo";
import Button from "./ui/Button";
import { Close, socialIcons } from "./ui/Icons";

export default function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    const previous = document.activeElement as HTMLElement | null;
    panel.current?.querySelector<HTMLElement>("a, button")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !panel.current) return;
      const items = panel.current.querySelectorAll<HTMLElement>("a[href], button");
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      lenis?.start();
      previous?.focus({ preventScroll: true });
    };
  }, [open, onClose, lenis]);

  // Close if the viewport grows into the desktop layout.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && onClose();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [onClose]);

  // Stays mounted so CSS can animate both directions; `inert` keeps it out of reach while closed.
  return (
    <div
      id="mobile-menu"
      ref={panel}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      inert={!open}
      // Visibility flips instantly on open (so focus can land inside) and only after the wipe on close.
      className={`fixed inset-0 z-[60] flex flex-col overflow-y-auto overscroll-contain bg-bg-deep lg:hidden ${
        open
          ? "visible [clip-path:inset(0_0_0%_0)] [transition:clip-path_600ms_var(--ease-out-expo)]"
          : "invisible [clip-path:inset(0_0_100%_0)] [transition:clip-path_400ms_var(--ease-out-expo),visibility_0s_400ms]"
      }`}
      data-lenis-prevent
    >
      <div className="container-x flex h-[var(--nav-h)] shrink-0 items-center justify-between border-b border-line">
        <SectionLink id="top" onNavigate={onClose}>
          <span className="sr-only">Livin&rsquo; Inspired, home</span>
          <span aria-hidden="true">
            <Logo />
          </span>
        </SectionLink>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="-mr-2 flex size-11 cursor-pointer items-center justify-center rounded-full"
        >
          <Close width={24} height={24} />
        </button>
      </div>

      <nav aria-label="Mobile" className="container-x flex flex-1 flex-col justify-center py-[var(--section-y)]">
        <ul className="divide-y divide-line border-y border-line">
          {nav.map((item, i) => (
            <li
              key={item.id}
              className={`transition-[opacity,transform] duration-[600ms] ease-out-expo ${open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
              style={{ transitionDelay: open ? `${150 + i * 60}ms` : "0ms" }}
            >
              <SectionLink
                id={item.id}
                onNavigate={onClose}
                className="flex min-h-16 items-center text-[clamp(1.5rem,7vw,2.25rem)] font-extralight uppercase tracking-[0.14em] transition-colors hover:text-amber"
              >
                {item.label}
              </SectionLink>
            </li>
          ))}
        </ul>
        <Button href={navCta.href} className="mt-tight w-full" onClick={onClose}>
          {navCta.label}
        </Button>
      </nav>

      <div className="container-x flex shrink-0 items-center justify-between gap-tight border-t border-line py-3">
        <a href={`mailto:${site.email}`} className="text-sm text-ink-muted hover:text-ink">
          {site.email}
        </a>
        <div className="flex">
          {site.socials.map((s) => {
            const Icon = socialIcons[s.label];
            return (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex size-11 items-center justify-center rounded-full text-ink-muted hover:text-ink"
              >
                <Icon />
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
