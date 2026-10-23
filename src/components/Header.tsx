"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { nav, navCta } from "@/content/site";
import { navHeight } from "@/lib/gsap";
import SectionLink from "./SectionLink";
import MobileMenu from "./MobileMenu";
import Logo from "./Logo";
import Button from "./ui/Button";
import { Menu } from "./ui/Icons";

export default function Header() {
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const h = navHeight();
      // Transparent only while resting on top of a hero; hero copy would otherwise scroll under the bar.
      setSolid(!document.querySelector("[data-hero]") || window.scrollY > 8);

      if (pathname !== "/") return setActive(null);
      const line = h + window.innerHeight * 0.35;
      let current: string | null = null;
      for (const item of nav) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= line) current = item.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 h-[var(--nav-h)] transition-[background-color,border-color] duration-500 ${
          solid ? "border-b border-line bg-bg" : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="container-x flex h-full items-center justify-between gap-tight">
          <SectionLink id="top" className="-m-2 rounded-full p-2" aria-current={undefined}>
            <span className="sr-only">Livin&rsquo; Inspired, home</span>
            <span aria-hidden="true">
              <Logo />
            </span>
          </SectionLink>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => {
              const isActive = active === item.id;
              return (
                <SectionLink
                  key={item.id}
                  id={item.id}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative flex h-11 items-center px-4 text-xs font-normal uppercase tracking-[0.2em] transition-colors duration-300 hover:text-ink ${
                    isActive ? "text-ink" : "text-ink-muted"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-4 bottom-1.5 h-px origin-left bg-amber transition-transform duration-500 ease-out-expo ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </SectionLink>
              );
            })}
            <Button href={navCta.href} className="ml-tight min-h-11 px-6" arrow={false}>
              {navCta.label}
            </Button>
          </nav>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="-mr-2 flex size-11 cursor-pointer items-center justify-center rounded-full lg:hidden"
          >
            <Menu width={24} height={24} />
          </button>
        </div>
      </header>
      <MobileMenu open={open} onClose={close} />
    </>
  );
}
