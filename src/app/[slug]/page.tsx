import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProgram, programs } from "@/content/programs";
import ProgramHero from "@/components/program/ProgramHero";
import ProgramOverview from "@/components/program/ProgramOverview";
import ProgramHighlights from "@/components/program/ProgramHighlights";
import ProgramClose from "@/components/program/ProgramClose";
import Footer from "@/components/Footer";

export const dynamicParams = false;

export function generateStaticParams() {
  return programs.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProgram((await params).slug);
  if (!p) return {};
  return {
    title: `${p.name}: ${p.hours} ${p.kind}`,
    description: `${p.intro} ${p.venue}.`,
    alternates: { canonical: `/${p.slug}` },
    openGraph: { images: [p.hero] },
  };
}

export default async function ProgramPage({ params }: Props) {
  const p = getProgram((await params).slug);
  if (!p) notFound();

  return (
    <>
      <ProgramHero p={p} />
      <ProgramOverview p={p} />
      <ProgramHighlights p={p} />
      <ProgramClose p={p} />
      <Footer />
    </>
  );
}
