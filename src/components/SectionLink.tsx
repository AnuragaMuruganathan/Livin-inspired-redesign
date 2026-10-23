"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import type { MouseEvent, ReactNode } from "react";
import { navHeight, sectionTarget } from "@/lib/gsap";

type Props = {
  id: string;
  children: ReactNode;
  className?: string;
  onNavigate?: () => void;
  "aria-current"?: "true" | undefined;
};

/** Link to a home-page section. On the home page it glides there without hiding under the header. */
export default function SectionLink({ id, children, className, onNavigate, ...rest }: Props) {
  const pathname = usePathname();
  const lenis = useLenis();
  const href = id === "top" ? "/" : `/#${id}`;

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onNavigate?.();
    if (pathname !== "/") return;
    e.preventDefault();
    lenis?.start();

    if (id === "top") {
      if (lenis) lenis.scrollTo(0, { duration: 1.4 });
      else window.scrollTo({ top: 0, behavior: "smooth" });
      history.replaceState(null, "", "/");
      return;
    }

    const el = document.getElementById(id);
    if (!el) return;
    const target = sectionTarget(el);
    if (lenis) lenis.scrollTo(target, { duration: 1.4 });
    else window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - navHeight(), behavior: "smooth" });
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <Link href={href} onClick={onClick} className={className} scroll={id === "top"} {...rest}>
      {children}
    </Link>
  );
}
