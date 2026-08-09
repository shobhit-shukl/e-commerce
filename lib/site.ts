export const SITE = {
  name: "STAPLE",
  tagline: "The standard for the basic tee.",
  description:
    "Cut-and-sew heavyweight tees and essentials. Designed for the rotation, tested to wash 50, dropped in small batches.",
  email: "hello@staple.wear",
  social: {
    instagram: "https://instagram.com",
    tiktok: "https://tiktok.com",
    youtube: "https://youtube.com",
    x: "https://x.com",
  },
} as const;

export const NAV_LINKS = [
  { label: "The Fit", href: "#fit" },
  { label: "Method", href: "#method" },
  { label: "Reviews", href: "#reviews" },
  { label: "Drop 04", href: "#drop" },
] as const;

export type Product = {
  id: string;
  name: string;
  badge?: "Bestseller" | "New" | "Limited" | "Unisex";
  price: number;
  compareAt?: number;
  photo: string;
  alt: string;
  blurb: string;
};

export const PRODUCTS: Product[] = [
  {
    id: "core-tee",
    name: "The Core Tee",
    badge: "Bestseller",
    price: 28,
    compareAt: 34,
    photo:
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1000&auto=format&fit=crop",
    alt: "White heavyweight cotton tees folded in a stack",
    blurb: "240gsm, true fit, pre-shrunk. The one you reach for daily.",
  },
  {
    id: "oversized-tee",
    name: "The Oversized Tee",
    badge: "New",
    price: 30,
    compareAt: 36,
    photo:
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1000&auto=format&fit=crop",
    alt: "Model wearing an oversized white tee",
    blurb: "Boxy drape, dropped shoulder. Fits like you had it made.",
  },
  {
    id: "heavy-crew",
    name: "The Heavy Crew",
    badge: "Limited",
    price: 58,
    compareAt: 72,
    photo:
      "https://images.unsplash.com/photo-1503341504253-dff4815485f1?q=80&w=1000&auto=format&fit=crop",
    alt: "Model wearing a heavyweight hooded crewneck",
    blurb: "420gsm, structured, reinforced collar. Your uniform for it.",
  },
  {
    id: "starter-stack",
    name: "The Starter Stack",
    price: 79,
    compareAt: 96,
    photo:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000&auto=format&fit=crop",
    alt: "Man wearing a fitted basic tee",
    blurb: "Three Core Tees, one box, a locked-in rotation. Save 18%.",
  },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "The first brand where a large tees like it was cut for my body, not for a mannequin. I’m not buying tees anywhere else.",
    name: "@jay.air",
    role: "Bought the Starter Stack",
    rating: 5,
  },
  {
    quote:
      "Survived my dryer’s worst day and still fits. It’s proof white can stay white past wash fifty.",
    name: "@mello.fits",
    role: "Core Tee × 4",
    rating: 5,
  },
  {
    quote:
      "Traded six fast-fashion tees for two Staple ones. Fewer pieces, better fits, twice the compliments.",
    name: "@dyl.rotates",
    role: "Oversized Tee",
    rating: 5,
  },
] as const;

export const PAIN_POINTS = [
  {
    index: "01",
    title: "The wash-ruined tee",
    body: "Shrink. Pills. Twisted seams. Your “favourite” tee dies by wash ten and quietly becomes a gym rag.",
  },
  {
    index: "02",
    title: "Sizes that fit nobody",
    body: "Fast-fashion sizes are made for a guess. ‘Medium’ means three different things depending on where it was stitched.",
  },
  {
    index: "03",
    title: "A rotation with no personality",
    body: "The same five pieces as everyone on the timeline. Nothing on you says who you are — because nothing was made for you.",
  },
  {
    index: "04",
    title: "Trends that expire in a month",
    body: "You drop cash on hyped pieces that die in the rotation cycle, and your money evaporates with the fit they promised.",
  },
] as const;

export const METHOD_STEPS = [
  {
    index: "01",
    title: "Fit DNA",
    body: "1,400+ fit tests on real bodies before a single tee ships. Shoulders, sleeve drop, hem — measured like it matters.",
  },
  {
    index: "02",
    title: "Fabric first",
    body: "240gsm combed cotton, ring-spun and garment-dyed. Heavy in the hand, soft from day one.",
  },
  {
    index: "03",
    title: "Small-batch drops",
    body: "Produced in short runs we can actually stand behind. When a drop is gone, it’s gone — no landfill backstock.",
  },
  {
    index: "04",
    title: "Stress-tested",
    body: "50-plus wash cycles, bleach, sun, rough days. If a piece doesn’t survive, it never leaves the studio.",
  },
] as const;