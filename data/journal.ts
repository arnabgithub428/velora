import { asset } from "@/lib/asset";

export type Category = "Style" | "Fabric" | "Stories" | "Care";

export const categories = ["All", "Style", "Fabric", "Stories", "Care"] as const;

export type Post = {
  id: string;
  category: Category;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  cover: string; // model image (upor theke crop hoy)
  tone: string; // cover er pechoner rong
  body: string[];
};

const rawPosts: Post[] = [
  {
    id: "camel-coat-three-ways",
    category: "Style",
    title: "Three ways to wear a camel coat",
    excerpt:
      "One long coat, three different moods. Belt it, wear it open, or layer it over tonal cream.",
    date: "28 Nov 2026",
    readTime: "4 min read",
    cover: "/looks/04-woman-camel-coat.png",
    tone: "#f7ecd2",
    body: [
      "A camel coat is the quietest way to look put together. Belted at the waist, it turns into a clean, tailored silhouette that works from the office to dinner.",
      "Worn open over a cream knit and wide trousers, it relaxes into something softer. Keep everything in warm neutrals and let the texture of the wool do the talking.",
    ],
  },
  {
    id: "why-mohair",
    category: "Fabric",
    title: "Why mohair feels like quiet luxury",
    excerpt:
      "Light as air, soft to the touch and warm without the weight. Here is what makes mohair special.",
    date: "21 Nov 2026",
    readTime: "3 min read",
    cover: "/looks/06-woman-butter-mohair.png",
    tone: "#e9dfd3",
    body: [
      "Mohair comes from the Angora goat and has a natural halo that gives knitwear its soft, brushed look. It is light, springy and surprisingly warm.",
      "We pair it with satin for contrast: one fabric fluffy and matte, the other smooth and glossy. Together they make our Butter Mohair look.",
    ],
  },
  {
    id: "harbour-wall",
    category: "Stories",
    title: "A walk home along the harbour wall",
    excerpt:
      "The salt air, the grey light and the long coat that started it all.",
    date: "14 Nov 2026",
    readTime: "5 min read",
    cover: "/looks/01-woman-trench.png",
    tone: "#dfe4e6",
    body: [
      "Our Salt Line began with a simple idea: clothes that feel right on the walk home, when the wind comes in off the water.",
      "Every piece is cut long and loose so it moves easily, then softened with wool and satin that carry the colours of the shore.",
    ],
  },
  {
    id: "knitwear-care",
    category: "Care",
    title: "How to care for your knitwear",
    excerpt:
      "A few simple habits that keep wool and mohair soft for years.",
    date: "07 Nov 2026",
    readTime: "3 min read",
    cover: "/looks/07-man-cream-sweater.png",
    tone: "#ecd9c4",
    body: [
      "Fold knitwear instead of hanging it, so the shoulders keep their shape. Wash rarely and gently, in cool water with a wool detergent.",
      "Dry flat away from direct heat, and brush mohair lightly with a soft brush to bring the fibres back to life.",
    ],
  },
  {
    id: "capsule-wardrobe",
    category: "Style",
    title: "A capsule wardrobe for the cold months",
    excerpt:
      "Ten pieces, endless outfits. Start with tailoring, add knits and finish with one good coat.",
    date: "31 Oct 2026",
    readTime: "6 min read",
    cover: "/looks/09-woman-blazer.png",
    tone: "#dcd8d2",
    body: [
      "A capsule wardrobe is less about owning less and more about choosing well. Start with a blazer, wide trousers and a fitted tee.",
      "Add a knit in a soft tone, a pair of simple flats and one long coat. Every piece should work with at least three others.",
    ],
  },
  {
    id: "waxed-cotton",
    category: "Fabric",
    title: "Waxed cotton, explained",
    excerpt:
      "Why this old-fashioned fabric still makes the best field jacket.",
    date: "24 Oct 2026",
    readTime: "4 min read",
    cover: "/looks/08-man-olive-jacket.png",
    tone: "#dde3d2",
    body: [
      "Waxed cotton is tightly woven cotton treated with wax so it sheds rain and cuts the wind. It softens and wears in, just like a good pair of boots.",
      "Re-wax the jacket once a year and let it hang to dry. The creases and fading that appear over time are part of its character.",
    ],
  },
];

// cover image path e live-er base path prefix lagano
export const posts: Post[] = rawPosts.map((p) => ({
  ...p,
  cover: asset(p.cover),
}));