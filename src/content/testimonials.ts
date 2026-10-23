export type Testimonial = {
  id: string;
  name: string;
  program: string;
  /** Square headshot; omit to show initials instead. */
  photo?: string;
  quote: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "sarah",
    name: "Sarah Wiles",
    program: "In-person trainings",
    photo: "/images/sarah_wiles.png",
    quote:
      "Carlos has the ability to transform the energy of a room. His courses are deep immersions that facilitate exceptional internal inquiry.",
  },
  {
    id: "lorene",
    name: "Lorène Chièze",
    program: "Unwinding & Rewiring",
    quote:
      "If you’re looking for a way to slow down, to connect deeper, to let your body move you, don’t look any further. Carlos has what you need!",
  },
  {
    id: "ineke",
    name: "Ineke Van Loven",
    program: "200hr & Infinite Circularities",
    quote:
      "Both trainings have deepened my understanding of yoga and life in profound ways. I live, practice and teach with more awareness, more depth and more light.",
  },
  {
    id: "stephanie",
    name: "Stephanie Muth",
    program: "Yin Yoga & Unwinding",
    photo: "/images/stefanie_muth.png",
    quote:
      "I was so in love with the work of Carlos. He brought me, with the energy and the love for what he does, directly to tears and healing.",
  },
];

export const getTestimonial = (id?: string) => testimonials.find((t) => t.id === id);
