export const site = {
  name: "Livin’ Inspired",
  tagline: "Cultivating an authentic and vibrant lifestyle",
  description:
    "Bali yoga & somatics teacher trainings with Carlos Romero, E-RYT 500. Yoga Alliance certified programs at The Yoga Barn, Ubud, and online Yin yoga trainings.",
  url: "https://livininspired.com",
  email: "info@livininspired.com",
  refundPolicy: "https://family.livininspired.com/cancellation-refund-policy",
  stamp: "/images/livin-inspired-stamp-260x213.png",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/livininspired" },
    { label: "Facebook", href: "https://www.facebook.com/carlitosyoga" },
    { label: "YouTube", href: "https://www.youtube.com/@livininspired7221" },
  ],
} as const;

export const nav = [
  { label: "Programs", id: "programs" },
  { label: "About", id: "about" },
  { label: "Testimonials", id: "testimonials" },
  { label: "Contact", id: "contact" },
] as const;

export const navCta = { label: "200HR Training", href: "/200-hour-teacher-training" } as const;
