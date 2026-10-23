import Image from "next/image";
import { site } from "@/content/site";

export default function Logo({ size = 40 }: { size?: number }) {
  return (
    <span className="flex items-center gap-tight">
      <Image
        src={site.stamp}
        alt=""
        width={size}
        height={Math.round(size / 1.2207)}
        className="shrink-0"
      />
      <span className="whitespace-nowrap text-[0.8125rem] font-light uppercase tracking-[0.32em]">
        Livin&rsquo; Inspired
      </span>
    </span>
  );
}
