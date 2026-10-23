import Image from "next/image";
import { site } from "@/content/site";
import Footer from "../Footer";

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="screen relative flex flex-col overflow-hidden bg-bg-deep">
      <Image
        src="/images/carlos-romero-yoga-bali.jpg"
        alt=""
        fill
        sizes="(orientation: portrait) 170vh, 100vw"
        className="object-cover object-[50%_40%]"
      />
      {/* Darker at the centre so the heading and email stay legible over the figure. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(18_18_18/0.82)_0%,rgb(18_18_18/0.55)_70%),linear-gradient(to_bottom,rgb(18_18_18/0.6),rgb(18_18_18/0)_40%,rgb(18_18_18/0.9))]"
      />

      <div className="container-x relative z-[2] flex flex-1 flex-col items-center justify-center gap-tight py-[var(--section-y)] text-center">
        <Image data-reveal src={site.stamp} alt="" width={68} height={56} className="h-auto w-[clamp(48px,7vh,68px)]" />
        <h2 id="contact-title" data-reveal className="title">
          Begin your journey
        </h2>
        <p data-reveal className="lede">
          Any questions? We are happy to help.
        </p>
        <a
          data-reveal
          href={`mailto:${site.email}`}
          className="group break-words text-[clamp(1.375rem,min(4vw,6vh),2.75rem)] font-extralight tracking-[0.04em] transition-colors duration-300 hover:text-amber"
        >
          {site.email}
          <span aria-hidden="true" className="mt-1 block h-px bg-ink/40 transition-colors duration-300 group-hover:bg-amber" />
        </a>
      </div>

      <Footer className="relative z-[2]" />
    </section>
  );
}
