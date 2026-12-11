import type { Product } from "../types";

export const products: Product[] = [
  {
    id: "aso-oke-stripe",
    name: "Aso Oke Stripe",
    category: "Aso-oke",
    price: 24500,
    image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=800&q=80",
    alt: "Close-up of richly textured woven cloth",
  },
  {
    id: "indigo-adire",
    name: "Indigo Adire",
    category: "Adire",
    price: 18000,
    image: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=800&q=80",
    alt: "Indigo-toned patterned textile",
  },
  {
    id: "ankara-patchwork",
    name: "Ankara Patchwork",
    category: "Ankara",
    price: 14500,
    image: "https://images.unsplash.com/photo-1604176354204-9268737828e4?auto=format&fit=crop&w=800&q=80",
    alt: "Colourful printed fabric arranged in layers",
  },
  {
    id: "ivory-lace",
    name: "Ivory Lace",
    category: "Lace",
    price: 28000,
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80",
    alt: "Light lace-like fabric with intricate texture",
  },
  {
    id: "soft-cotton",
    name: "Soft Cotton",
    category: "Cotton",
    price: 11500,
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=800&q=80",
    alt: "Folded cotton garments in a warm neutral palette",
  },
  {
    id: "terra-print",
    name: "Terra Print",
    category: "Ankara",
    price: 16000,
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80",
    alt: "A warm-toned patterned garment",
  },
  {
    id: "woven-earth",
    name: "Woven Earth",
    category: "Aso-oke",
    price: 26500,
    image: "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=800&q=80",
    alt: "Earth-toned clothing with visible woven texture",
  },
  {
    id: "indigo-story",
    name: "Indigo Story",
    category: "Adire",
    price: 19500,
    image: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=800&q=80",
    alt: "Deep blue fabric detail",
  },
];

export const currency = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0,
});
