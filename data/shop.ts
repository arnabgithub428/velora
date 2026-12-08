import { asset } from "@/lib/asset";
import { looks } from "@/data/looks";

/* ---------------- Best sellers ---------------- */
// women ar men mishiye rakha (All tab e prothom 8ta: 4 women + 4 men)
export const bestSellerIds: string[] = [
  "06a-mohair-cardigan",
  "05a-charcoal-overcoat",
  "01a-camel-trench-coat",
  "08a-olive-field-jacket",
  "06b-satin-skirt",
  "07a-cream-cable-sweater",
  "03a-white-shirt-dress",
  "08c-corduroy-trousers",
  "04a-camel-coat",
  "07c-white-sneakers",
  "09a-grey-blazer",
  "05d-black-chelsea-boots",
  "10a-sage-cardigan",
  "07b-charcoal-trousers-men",
  "02b-brown-pleated-skirt",
  "05c-black-trousers",
];

export const badges: Record<string, string> = {
  "06a-mohair-cardigan": "Best seller",
  "05a-charcoal-overcoat": "Best seller",
  "01a-camel-trench-coat": "Best seller",
  "08a-olive-field-jacket": "New",
  "06b-satin-skirt": "New",
  "07c-white-sneakers": "New",
};

// product kon gender er look e ache, looks.ts theke auto
export const genderOf: Record<string, "male" | "female"> = Object.fromEntries(
  looks.flatMap((l) => l.productIds.map((id) => [id, l.gender] as const))
);

/* ---------------- Collections ---------------- */
export type CollectionItem = {
  id: string;
  title: string;
  blurb: string;
  cover: string;
  fit: "model" | "product";
  tone: string;
  productIds: string[];
};

const rawCollections: CollectionItem[] = [
  {
    id: "outerwear",
    title: "Outerwear",
    blurb: "Long coats and field jackets, cut for the cold.",
    cover: "/looks/05-man-overcoat.png",
    fit: "model",
    tone: "#dcd8d2",
    productIds: [
      "01a-camel-trench-coat",
      "04a-camel-coat",
      "05a-charcoal-overcoat",
      "08a-olive-field-jacket",
    ],
  },
  {
    id: "knitwear",
    title: "Knitwear",
    blurb: "Mohair, cable knit and soft merino in quiet tones.",
    cover: "/looks/06-woman-butter-mohair.png",
    fit: "model",
    tone: "#f7ecd2",
    productIds: [
      "06a-mohair-cardigan",
      "07a-cream-cable-sweater",
      "10a-sage-cardigan",
      "04b-cream-knit-top",
      "02a-black-turtleneck",
    ],
  },
  {
    id: "tailoring",
    title: "Tailoring",
    blurb: "Soft blazers and wide trousers that move with you.",
    cover: "/looks/09-woman-blazer.png",
    fit: "model",
    tone: "#e9dfd3",
    productIds: [
      "09a-grey-blazer",
      "01c-charcoal-wide-trousers",
      "05c-black-trousers",
      "04d-sand-trousers",
      "07b-charcoal-trousers-men",
    ],
  },
  {
    id: "footwear",
    title: "Footwear",
    blurb: "Loafers, boots and flats to finish every look.",
    cover: "/products/05d-black-chelsea-boots.png",
    fit: "product",
    tone: "#ecd9c4",
    productIds: [
      "01d-brown-loafers",
      "02c-brown-ballet-flats",
      "03c-black-mary-janes",
      "04e-nude-pumps",
      "05d-black-chelsea-boots",
      "06c-brown-slingbacks",
      "07c-white-sneakers",
      "08d-black-penny-loafers",
      "09e-black-pointed-flats",
      "10c-tan-ankle-boots",
    ],
  },
];

// cover image path e live-er base path prefix lagano
export const collections: CollectionItem[] = rawCollections.map((c) => ({
  ...c,
  cover: asset(c.cover),
}));

/* ---------------- Reviews ---------------- */
// SAMPLE: live site e dewar age real customer review diye bodle nio
export type Review = {
  id: string;
  name: string;
  city: string;
  rating: number;
  text: string;
  productId: string;
};

export const reviews: Review[] = [
  {
    id: "r1",
    name: "Nusrat J.",
    city: "Dhaka",
    rating: 5,
    text: "The mohair cardigan is unbelievably soft and the colour is even prettier in person. I have worn it every week since it arrived.",
    productId: "06a-mohair-cardigan",
  },
  {
    id: "r2",
    name: "Tahmid R.",
    city: "Chattogram",
    rating: 5,
    text: "The overcoat fits perfectly across the shoulders and the wool feels properly heavy. Easily the best coat I own.",
    productId: "05a-charcoal-overcoat",
  },
  {
    id: "r3",
    name: "Sadia A.",
    city: "Sylhet",
    rating: 4,
    text: "Beautiful shirt dress, crisp and light. The sleeves are exactly as dramatic as the photos. Wish it came in one more length.",
    productId: "03a-white-shirt-dress",
  },
  {
    id: "r4",
    name: "Arif H.",
    city: "Dhaka",
    rating: 5,
    text: "Great field jacket. The waxed finish feels premium and it already looks better after a few wears.",
    productId: "08a-olive-field-jacket",
  },
  {
    id: "r5",
    name: "Mim K.",
    city: "Rajshahi",
    rating: 5,
    text: "I bought the whole trench look and everything matched perfectly. Delivery was quick and the packaging was lovely.",
    productId: "05a-charcoal-overcoat".replace("05a-charcoal-overcoat", "01a-camel-trench-coat"),
  },
];