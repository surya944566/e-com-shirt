import type { Product } from '../models';

export const CATALOG: Product[] = [
  {
    id: 'classic-oxford',
    name: 'Classic Oxford Shirt',
    subtitle: 'Brushed cotton · button-down collar',
    price: 1499,
    originalPrice: 1999,
    rating: 4.7,
    image:
      'https://images.unsplash.com/photo-1598961942613-ba897716405b?w=700&q=80&auto=format&fit=crop',
    alt: 'Classic oxford shirt in soft cotton',
    colors: ['#d9d3c8', '#5b514a', '#2f2a27'],
    description:
      'The everyday essential, cut from soft brushed cotton with a structured button-down collar. A shirt that moves from the office to the weekend without missing a beat.',
  },
  {
    id: 'premium-linen',
    name: 'Premium Linen Shirt',
    subtitle: 'European linen · relaxed drape',
    price: 1799,
    rating: 4.8,
    image:
      'https://images.unsplash.com/photo-1626497764746-6dc36546b388?w=700&q=80&auto=format&fit=crop',
    alt: 'Premium linen shirt in a warm neutral tone',
    colors: ['#c9b698', '#e8e2d8', '#3f3a36'],
    description:
      'Woven from breathable European linen for a relaxed, lived-in drape. Cool against the skin and effortless in warm weather.',
  },
  {
    id: 'relaxed-overshirt',
    name: 'Relaxed Overshirt',
    subtitle: 'Corduroy · layering essential',
    price: 1999,
    originalPrice: 2599,
    rating: 4.6,
    image:
      'https://images.unsplash.com/photo-1588359348347-9bc6cbbb689e?w=700&q=80&auto=format&fit=crop',
    alt: 'Relaxed corduroy overshirt',
    colors: ['#7d6b58', '#5b514a', '#2f2a27'],
    description:
      'A midweight corduroy overshirt built for layering. Open over a tee or buttoned as a statement layer.',
  },
  {
    id: 'essential-white',
    name: 'Essential White Shirt',
    subtitle: 'Two-ply cotton · crisp collar',
    price: 1399,
    originalPrice: 1799,
    rating: 4.9,
    image:
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=700&q=80&auto=format&fit=crop',
    alt: 'Essential white shirt with crisp collar',
    colors: ['#f4f1ea', '#e0d8cc'],
    description:
      'A two-ply cotton shirt in a crisp, versatile white. The kind of shirt that anchors an entire wardrobe.',
  },
  {
    id: 'textured-resort',
    name: 'Textured Resort Shirt',
    subtitle: 'Breathable weave · short sleeve',
    price: 1899,
    originalPrice: 2399,
    rating: 4.5,
    image:
      'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=700&q=80&auto=format&fit=crop',
    alt: 'Textured resort shirt in a tropical print',
    colors: ['#c9b698', '#8c7b5f'],
    description:
      'A breathable short-sleeve shirt with a tropical print and relaxed resort attitude. Made for slow days.',
  },
  {
    id: 'premium-black',
    name: 'Premium Black Shirt',
    subtitle: 'Midnight black · tailored fit',
    price: 1699,
    rating: 4.7,
    image:
      'https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?w=700&q=80&auto=format&fit=crop',
    alt: 'Premium black shirt styled for the evening',
    colors: ['#1c1c1c', '#2f2a27'],
    description:
      'Tailored in a deep midnight black for evenings that call for quiet confidence. A modern essential.',
  },
  {
    id: 'camp-collar-print',
    name: 'Camp Collar Print Shirt',
    subtitle: 'Breathable viscose · relaxed fit',
    price: 1899,
    originalPrice: 2499,
    rating: 4.6,
    badge: 'NEW',
    image:
      'https://images.unsplash.com/photo-1563630423918-b58f07336ac9?w=700&q=80&auto=format&fit=crop',
    alt: 'Camp collar printed shirt on a model',
    colors: ['#c9b698', '#3f3a36', '#8c7b5f'],
    description:
      'A relaxed camp-collar shirt in a feather-light viscose. An easy silhouette with a modern print.',
  },
  {
    id: 'twill-work',
    name: 'Twill Work Shirt',
    subtitle: 'Durable cotton twill · utility pocket',
    price: 2099,
    originalPrice: 2699,
    rating: 4.8,
    badge: 'NEW',
    image:
      'https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?w=700&q=80&auto=format&fit=crop',
    alt: 'Twill work shirt with utility pocket',
    colors: ['#5b514a', '#2f2a27', '#7d6b58'],
    description:
      'Cut from sturdy cotton twill with a utility pocket and workwear attitude. Built to be lived in.',
  },
  {
    id: 'plaid-flannel',
    name: 'Plaid Flannel Shirt',
    subtitle: 'Brushed flannel · classic check',
    price: 1799,
    rating: 4.7,
    badge: 'NEW',
    image:
      'https://images.unsplash.com/photo-1608234807905-4466023792f5?w=700&q=80&auto=format&fit=crop',
    alt: 'Plaid flannel shirt in classic check',
    colors: ['#6d1f1f', '#274a5e', '#5a5a4a'],
    description:
      'A brushed flannel in a classic check. Soft, warm and ready for cool-weather layering.',
  },
  {
    id: 'silk-blend',
    name: 'Silk Blend Shirt',
    subtitle: 'Lustrous silk blend · evening ready',
    price: 2499,
    originalPrice: 3299,
    rating: 4.9,
    badge: 'NEW',
    image:
      'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=700&q=80&auto=format&fit=crop',
    alt: 'Silk blend shirt styled for evening',
    colors: ['#e8e2d8', '#1c1c1c', '#b98d5a'],
    description:
      'A lustrous silk blend with a fluid drape. Effortlessly polished for evenings that deserve it.',
  },
];

export const CATALOG_BY_ID: Record<string, Product> = CATALOG.reduce(
  (map, product) => {
    map[product.id] = product;
    return map;
  },
  {} as Record<string, Product>
);

export function getProduct(id: string | null | undefined): Product | undefined {
  if (!id) return undefined;
  return CATALOG_BY_ID[id];
}
