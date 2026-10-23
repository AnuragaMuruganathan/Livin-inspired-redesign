import { site } from "./site";

export type Mode = "In-person" | "Online";

export type Program = {
  slug: string;
  name: string;
  hours: string;
  kind: string;
  mode: Mode;
  tagline: string;
  /** Display dates; hidden automatically once `endsOn` has passed. */
  dates?: string;
  endsOn?: string;
  venue: string;
  price?: string;
  certification: string;
  intro: string;
  pillars: string[];
  highlights: string[];
  inclusions: string[];
  cta: { label: string; href: string };
  hero: string;
  heroPosition?: string;
  /** Portrait image for the tall program cards. */
  card: string;
  /** Four photos for the highlights mosaic. */
  gallery: string[];
  testimonial?: string;
};

const img = (file: string) => `/images/${file}`;
const apply = `mailto:${site.email}?subject=`;

export const programs: Program[] = [
  {
    slug: "200-hour-teacher-training",
    name: "SomaYoga 200",
    hours: "200 HR",
    kind: "Yoga & Somatics Teacher Training",
    mode: "In-person",
    tagline: "Soma-first. Fascia-led. Embodied living.",
    venue: "The Yoga Barn, Ubud, Bali",
    certification: "Yoga Alliance RYT 200",
    intro:
      "A foundational training that shifts yoga from externally guided form to internally informed perception, while staying rooted in the essential wisdom of yoga.",
    pillars: ["Somatic Yin", "Somatic Flow", "Fascia intelligence", "Meditation & breath"],
    highlights: [
      "Develop somatic awareness: sense, interpret and respond from within",
      "Understand fascia as a living, responsive system",
      "Module 1: master the foundations of Somatic Yin",
      "Module 2: embody Hatha and Vinyasa as Somatic Flow",
      "Functional anatomy through an embodied lens",
      "The art of teaching: voice, cueing, sequencing and presence",
    ],
    inclusions: ["200 immersive in-person hours", "Yoga Alliance certification", "Daily practice, study & embodied living"],
    cta: { label: "Apply now", href: `${apply}SomaYoga%20200%20application` },
    hero: img("200-hour-yoga-teacher-training-yoga-alliance-approved.jpg"),
    card: img("livin-inspired-yoga.jpg"),
    gallery: [
      img("bali-yoga-200hr-teacher-training.jpg"),
      img("200hr-ytt-bali.jpg"),
      img("carlos-romero-livin-inspired-yoga-bali.jpg"),
      img("carlos-romero-200-hour-yoga-teacher-training.jpg"),
    ],
    testimonial: "ineke",
  },
  {
    slug: "300-hour-teacher-training",
    name: "Embodied Presence",
    hours: "300 HR",
    kind: "Yoga & Somatics Advanced Teacher Training",
    mode: "In-person",
    tagline: "The holistic approach to movement, wellness & healing.",
    dates: "Feb 23 – Mar 7 & Mar 9 – 21, 2027",
    endsOn: "2027-03-21",
    venue: "The Yoga Barn, Ubud, Bali",
    certification: "Yoga Alliance RYT 300",
    intro:
      "A multi-sensorial journey into the art of presence, building coherence across the physical, energetic, emotional and psycho-somatic layers of ourselves.",
    pillars: ["Infinite Circularities", "Expressions of Yin", "Fascia Universe 2.0", "Healing touch"],
    highlights: [
      "Module 1 · Infinite Circularities: embodying the art of flow",
      "Module 2 · Expressions of Yin: the holistic approach to healing",
      "Fascia embodiment, chronic pain release and somatic awareness",
      "Yin yoga meets sound journey meditation and yoga nidra",
      "Thai yoga massage, myofascial release and fascia unwinding",
      "Applied vagus nerve theory for stress and trauma release",
    ],
    inclusions: [
      "Two 100hr in-person modules",
      "Unwinding + Rewiring online programs",
      "Daily organic brunch",
      "300hr Yoga Alliance certification",
    ],
    cta: { label: "Apply now", href: `${apply}Embodied%20Presence%20300hr%20application` },
    hero: img("whatsapp_image_2025-05-02_at_20_50_01.jpg"),
    card: img("whatsapp_image_2025-05-02_at_20_21_40.jpg"),
    gallery: [
      img("embodied-presence-300-hour-yoga-teacher-training-bali-1200x800.jpg"),
      img("whatsapp_image_2025-05-02_at_20_52_30.jpg"),
      img("art-healing-touch-yoga-austria.jpg"),
      img("300-hour-advancedyoga-teacher-training-bali-800x1200.jpg"),
    ],
    testimonial: "sarah",
  },
  {
    slug: "infinite-circularities",
    name: "Infinite Circularities",
    hours: "150 HR",
    kind: "Deepening Yoga Teacher Training",
    mode: "In-person",
    tagline: "Embodying the art of flow.",
    dates: "Feb 23 – Mar 7, 2027",
    endsOn: "2027-03-07",
    venue: "The Yoga Barn, Ubud, Bali",
    certification: "Yoga Alliance 150hr · YACEP",
    intro:
      "A journey of integration: realign with source through presence, yoga, embodiment, somatic movement and healing touch.",
    pillars: ["Flow state", "Embodied anatomy", "Healing touch", "Free movement"],
    highlights: [
      "The art and science of embodiment and the flow state",
      "Fascia Universe 2.0: fascia in conscious movement and healing",
      "Embodied Hatha, Vinyasa and Yin practices",
      "Free movement, embodied dance and stillness",
      "Thai yoga massage meets intelligent hands-on adjustment",
      "Asana lab: physical and energetic alignment",
    ],
    inclusions: [
      "100hr in-person training",
      "Rewiring 50hr online program",
      "Daily organic brunch, cacao ceremony & ecstatic dance",
    ],
    cta: { label: "Apply now", href: `${apply}Infinite%20Circularities%20application` },
    hero: img("infinte-circularities-2048x1316.jpg"),
    card: img("carlos_romero_yoga.jpg"),
    gallery: [
      img("infinite_circularities-5938.jpg"),
      img("infinite_circularities-6147.jpg"),
      img("infinite_circularities-5048.jpg"),
      img("infinite_circularities-5524.jpg"),
    ],
    testimonial: "ineke",
  },
  {
    slug: "fascia-universe",
    name: "Fascia Universe",
    hours: "125 HR",
    kind: "Advanced Yoga & Somatics Training",
    mode: "In-person",
    tagline: "Yoga, somatics, osteopathy and cymatics through the lens of fascia.",
    dates: "Sep 15 – 26, 2026",
    endsOn: "2026-09-26",
    venue: "The Yoga Barn, Ubud, Bali",
    price: "$2,200 USD",
    certification: "Yoga Alliance 125hr · YACEP",
    intro:
      "A hybrid training (25hr online and 100hr in person) for practitioners passionate about the intricate connections within the human body.",
    pillars: ["Structural", "Visceral", "Craniosacral", "Sound healing"],
    highlights: [
      "Fascia unveiled: the body’s communication network",
      "Structural exploration: release fascial restrictions",
      "Visceral anatomy and its link to emotional release",
      "The craniosacral system and cranial fascia",
      "Cymatics and sound bath experiences",
      "Thai massage meets osteopathy in practical sessions",
    ],
    inclusions: ["25hr online prerequisite", "100hr in-person training", "Daily morning sadhana & integration circles"],
    cta: { label: "Sign up", href: "https://family.livininspired.com/offers/qFtRf8dt" },
    hero: img("fascia-universs-carlos-romero.jpg"),
    card: img("fascia-universe-training.jpg"),
    gallery: [
      img("fascia-universe-training.jpg"),
      img("practical-sessions.jpg"),
      img("music-sound-bath-bali.jpg"),
      img("whatsapp_image_2025-03-19_at_13_13_44_3.jpg"),
    ],
    testimonial: "sarah",
  },
  {
    slug: "somatic-yin-fundamentals",
    name: "Somatic Yin Fundamentals",
    hours: "100 HR",
    kind: "Yin Yoga Teacher Training",
    mode: "In-person",
    tagline: "Yin yoga, somatic awareness & fascia intelligence.",
    venue: "The Yoga Barn, Ubud, Bali",
    price: "$2,000 USD",
    certification: "Yoga Alliance 100hr · YACEP",
    intro:
      "A foundational immersion into Yin yoga through a modern lens, where Yin becomes an active dialogue with sensation, breath and fascia.",
    pillars: ["Yin fundamentals", "Somatic awareness", "Fascia", "Meridians"],
    highlights: [
      "Yin yoga fundamentals, target areas and functional alignment",
      "Somatic awareness: sensing and responding from within",
      "Fascia as a dynamic, responsive network",
      "Meridians and Traditional Chinese Medicine philosophy",
      "Long-held postures, subtle movement and conscious stillness",
    ],
    inclusions: ["100hr in-person training", "Daily organic brunch", "Counts towards 300hr advanced training"],
    cta: { label: "Sign up", href: "https://family.livininspired.com/offers/zn6upJWp" },
    hero: img("somatic-yin-yoga-fundamentals.jpg"),
    heroPosition: "50% 30%",
    card: img("carlos-romero-expressions-of-yin.jpg"),
    gallery: [
      img("bali-training-somatic-yin-yoga-training.jpg"),
      img("experience_of_yin-0590.jpg"),
      img("expressions_of_yin-9143.jpg"),
      img("carlos-romero-bali_yoga_worshop.jpg"),
    ],
    testimonial: "stephanie",
  },
  {
    slug: "unwinding",
    name: "Unwinding",
    hours: "50 HR",
    kind: "Yin Yoga Deepening Online Program",
    mode: "Online",
    tagline: "Expressions of Yin · Season one.",
    venue: "Online, self-paced",
    price: "$444 USD",
    certification: "Yoga Alliance 50hr · YACEP",
    intro:
      "Unfold the expressions of Yin across fascia, somatic embodiment, sound healing and yoga nidra, letting the nervous system drop into stillness as a doorway to healing.",
    pillars: ["Yin fundamentals", "Fascia Universe", "Sound healing", "Yoga nidra"],
    highlights: [
      "Yin yoga fundamentals and elements of the practice",
      "Fascia through the lens of Yin yoga",
      "Embodying your fascia in conscious movement",
      "Somatic awareness practices",
      "Yin yoga sound healing sessions",
      "Yoga nidra introduction and practices",
    ],
    inclusions: ["Unlimited online access", "Comprehensive training manual", "50hr Yoga Alliance certification"],
    cta: { label: "Sign up", href: "https://family.livininspired.com/offers/6ZonoSNL/" },
    hero: img("expressions_of_yin--34.jpg"),
    card: img("unwinding-expressions-of-yin-online-training.jpg"),
    gallery: [
      img("expressions_of_yin-4898.jpg"),
      img("season-one-unwinding-expressions-of-yin.jpg"),
      img("expressions_of_yin-5025.jpg"),
      img("expressions_of_yin--21.jpg"),
    ],
    testimonial: "lorene",
  },
  {
    slug: "rewiring",
    name: "Rewiring",
    hours: "50 HR",
    kind: "Yin Yoga & Somatics Online Program",
    mode: "Online",
    tagline: "Expressions of Yin · Season two.",
    venue: "Online, 4-week self-paced",
    price: "$444 USD",
    certification: "Yoga Alliance 50hr · YACEP",
    intro:
      "A journey of embodiment and flow state, bringing awareness into attunement and integration through stillness and deep listening.",
    pillars: ["Embodied Yin", "Fascia unwinding", "Sound journeys", "Somatic movement"],
    highlights: [
      "Embodiment: what it means to truly breathe",
      "Holistic healing in the world of somatics",
      "Fascia unwinding practices",
      "Somatic Yin yoga practices",
      "Sound journey meditations",
    ],
    inclusions: ["Unlimited online access", "Pre-recorded lectures & sound healing", "50hr Yoga Alliance certification"],
    cta: { label: "Sign up", href: "https://family.livininspired.com/offers/G2cLAz3G" },
    hero: img("rewiring-3540.jpg"),
    card: img("rewiring-expressions-of-yin-training.jpg"),
    gallery: [
      img("rewiring-9147-2.jpg"),
      img("rewiring-expressions-of-yin.jpg"),
      img("rewiring-carlos-romero.jpg"),
      img("rewiring-0676.jpg"),
    ],
    testimonial: "lorene",
  },
  {
    slug: "online-yin-yoga-trainings",
    name: "Expressions of Yin",
    hours: "100 HR",
    kind: "Online Yin Yoga Training · Bundle",
    mode: "Online",
    tagline: "Unwinding + Rewiring, together.",
    venue: "Online, self-paced",
    price: "$800 USD",
    certification: "Yoga Alliance 100hr · YACEP",
    intro:
      "Book both seasons to learn ways of decoding and releasing tension in the body, and gain tools for embodying a better way of being.",
    pillars: ["Unwinding", "Rewiring", "Training manual", "Sound healing"],
    highlights: [
      "Season one, Unwinding: Yin, fascia and yoga nidra",
      "Season two, Rewiring: embodiment and flow state",
      "Fascia unwinding and somatic Yin practices",
      "Sound journeys with musicians and sound healers worldwide",
    ],
    inclusions: ["Both 50hr online programs", "Expressions of Yin manual", "Save $88 with the bundle"],
    cta: { label: "Sign up", href: "https://family.livininspired.com/offers/FhQdtf69" },
    hero: img("carlos_romero_yin_yoga.jpg"),
    card: img("100-hr-expressions-of-yin-online-training.jpg"),
    gallery: [
      img("expressions_of_yin-9217.jpg"),
      img("rewiring-expressions-of-yin-training.jpg"),
      img("expressions_of_yin-0551.jpg"),
      img("expressions_of_yin-5171.jpg"),
    ],
    testimonial: "lorene",
  },
];

export const COMING_SOON = "New dates coming soon";

/** Returns the program's dates, or the coming-soon notice once they have passed. */
export function programDates(p: Program, now = new Date()): string {
  if (p.mode === "Online") return p.dates ?? "Start anytime";
  if (!p.dates || !p.endsOn) return COMING_SOON;
  return new Date(`${p.endsOn}T23:59:59`) < now ? COMING_SOON : p.dates;
}

export const getProgram = (slug: string) => programs.find((p) => p.slug === slug);
