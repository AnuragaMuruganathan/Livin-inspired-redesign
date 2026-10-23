import Image from "next/image";

type Props = { name: string; photo?: string; px: number; className?: string };

/** Round portrait; falls back to initials when no usable headshot exists. */
export default function Avatar({ name, photo, px, className = "" }: Props) {
  if (photo) {
    return <Image src={photo} alt="" width={px} height={px} className={`shrink-0 rounded-full object-cover ${className}`} />;
  }
  // First and last name, so "Ineke Van Loven" reads IL rather than IV.
  const words = name.split(" ");
  const initials = words.length > 1 ? words[0][0] + words[words.length - 1][0] : words[0][0];
  return (
    <span
      aria-hidden="true"
      style={{ width: px, height: px, fontSize: px * 0.34 }}
      className={`flex shrink-0 items-center justify-center rounded-full border border-amber/60 bg-surface font-normal tracking-[0.06em] text-amber ${className}`}
    >
      {initials}
    </span>
  );
}
