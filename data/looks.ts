import { asset } from "@/lib/asset";

export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
};

export type Look = {
  id: string;
  number: string;
  gender: "male" | "female";
  title: string;
  collection: string;
  season: string;
  description: string;
  model: string;
  productIds: string[];
};

// id = file name (.png chhara). image path auto toiri hoy: /products/<id>.png
const p = (id: string, name: string, price: number): Product => ({
  id,
  name,
  price,
  image: asset(`/products/${id}.png`),
});

const productList: Product[] = [
  // Look 01
  p("01a-camel-trench-coat", "Belted Camel Trench Coat", 1180),
  p("01b-cream-turtleneck", "Cream Ribbed Turtleneck", 240),
  p("01c-charcoal-wide-trousers", "Charcoal Wide-Leg Trousers", 420),
  p("01d-brown-loafers", "Horsebit Leather Loafers", 520),
  // Look 02
  p("02a-black-turtleneck", "Fine-Knit Turtleneck", 240),
  p("02b-brown-pleated-skirt", "Pleated Wool Maxi Skirt", 590),
  p("02c-brown-ballet-flats", "Suede Ballet Flats", 340),
  // Look 03
  p("03a-white-shirt-dress", "Poplin Shirt Dress", 820),
  p("03b-olive-belt", "Olive Leather Belt", 120),
  p("03c-black-mary-janes", "Patent Mary Jane Flats", 380),
  // Look 04
  p("04a-camel-coat", "Long Camel Wool Coat", 1050),
  p("04b-cream-knit-top", "Ribbed Knit Top", 220),
  p("04c-tan-belt", "Tan Leather Belt", 110),
  p("04d-sand-trousers", "Sand Wide-Leg Trousers", 380),
  p("04e-nude-pumps", "Kitten-Heel Pumps", 420),
  // Look 05
  p("05a-charcoal-overcoat", "Charcoal Wool Overcoat", 1250),
  p("05b-black-turtleneck-men", "Merino Turtleneck", 260),
  p("05c-black-trousers", "Black Tailored Trousers", 390),
  p("05d-black-chelsea-boots", "Leather Chelsea Boots", 560),
  // Look 06
  p("06a-mohair-cardigan", "Cropped Mohair Cardigan", 690),
  p("06b-satin-skirt", "Bias-Cut Satin Slip Skirt", 640),
  p("06c-brown-slingbacks", "Suede Slingback Heels", 480),
  // Look 07
  p("07a-cream-cable-sweater", "Cable-Knit Wool Sweater", 480),
  p("07b-charcoal-trousers-men", "Pleated Flannel Trousers", 410),
  p("07c-white-sneakers", "Minimal Leather Sneakers", 320),
  p("07d-silver-watch", "Steel Link Watch", 450),
  // Look 08
  p("08a-olive-field-jacket", "Waxed Field Jacket", 950),
  p("08b-ivory-shirt", "Ivory Cotton Shirt", 190),
  p("08c-corduroy-trousers", "Corduroy Trousers", 360),
  p("08d-black-penny-loafers", "Penny Loafers", 490),
  // Look 09
  p("09a-grey-blazer", "Soft Wool Blazer", 780),
  p("09b-white-tee", "Fitted Cotton Tee", 90),
  p("09c-black-belt", "Black Leather Belt", 110),
  p("09d-charcoal-wide-trousers", "Charcoal Wide-Leg Trousers", 420),
  p("09e-black-pointed-flats", "Pointed Leather Flats", 360),
  // Look 10
  p("10a-sage-cardigan", "Sage Knit Cardigan", 460),
  p("10b-sage-knit-skirt", "Sage Knit Midi Skirt", 420),
  p("10c-tan-ankle-boots", "Suede Ankle Boots", 540),
];

export const products: Record<string, Product> = Object.fromEntries(
  productList.map((item) => [item.id, item])
);

const rawLooks: Look[] = [
  {
    id: "look-01",
    number: "01",
    gender: "female",
    title: "Belted camel",
    collection: "Harbour Line",
    season: "Autumn Winter 2026",
    description:
      "A long camel trench, belted at the waist over soft cream knit and wide charcoal wool trousers.",
    model: "/looks/01-woman-trench.png",
    productIds: [
      "01a-camel-trench-coat",
      "01b-cream-turtleneck",
      "01c-charcoal-wide-trousers",
      "01d-brown-loafers",
    ],
  },
  {
    id: "look-02",
    number: "02",
    gender: "female",
    title: "Chocolate pleat",
    collection: "Cocoa Line",
    season: "Autumn Winter 2026",
    description:
      "Deep brown pleats that move with every step, anchored by a fitted black knit.",
    model: "/looks/02-woman-turtleneck.png",
    productIds: ["02a-black-turtleneck", "02b-brown-pleated-skirt", "02c-brown-ballet-flats"],
  },
  {
    id: "look-03",
    number: "03",
    gender: "female",
    title: "Poplin air",
    collection: "Cloud Line",
    season: "Autumn Winter 2026",
    description:
      "Crisp white poplin with sculpted sleeves and a thin olive belt at the waist.",
    model: "/looks/03-woman-white-dress.png",
    productIds: ["03a-white-shirt-dress", "03b-olive-belt", "03c-black-mary-janes"],
  },
  {
    id: "look-04",
    number: "04",
    gender: "female",
    title: "Soft camel",
    collection: "Sand Line",
    season: "Autumn Winter 2026",
    description:
      "A long, soft-shouldered coat in warm camel, layered over tonal cream and sand trousers.",
    model: "/looks/04-woman-camel-coat.png",
    productIds: [
      "04a-camel-coat",
      "04b-cream-knit-top",
      "04c-tan-belt",
      "04d-sand-trousers",
      "04e-nude-pumps",
    ],
  },
  {
    id: "look-05",
    number: "05",
    gender: "male",
    title: "Charcoal night",
    collection: "Slate Line",
    season: "Autumn Winter 2026",
    description:
      "A calf-length charcoal overcoat, cut sharp and worn over black from collar to boot.",
    model: "/looks/05-man-overcoat.png",
    productIds: [
      "05a-charcoal-overcoat",
      "05b-black-turtleneck-men",
      "05c-black-trousers",
      "05d-black-chelsea-boots",
    ],
  },
  {
    id: "look-06",
    number: "06",
    gender: "female",
    title: "Butter mohair",
    collection: "Salt Line",
    season: "Autumn Winter 2026",
    description:
      "Wool and satin weathered by sea air, cut long and loose for the walk home along the harbour wall.",
    model: "/looks/06-woman-butter-mohair.png",
    productIds: ["06a-mohair-cardigan", "06b-satin-skirt", "06c-brown-slingbacks"],
  },
  {
    id: "look-07",
    number: "07",
    gender: "male",
    title: "Cream cable",
    collection: "Hearth Line",
    season: "Autumn Winter 2026",
    description:
      "Chunky cream cable knit with relaxed flannel trousers, made for slow weekends.",
    model: "/looks/07-man-cream-sweater.png",
    productIds: [
      "07a-cream-cable-sweater",
      "07b-charcoal-trousers-men",
      "07c-white-sneakers",
      "07d-silver-watch",
    ],
  },
  {
    id: "look-08",
    number: "08",
    gender: "male",
    title: "Waxed field",
    collection: "Moor Line",
    season: "Autumn Winter 2026",
    description:
      "Waxed cotton and corduroy, built for long walks in sharp coastal wind.",
    model: "/looks/08-man-olive-jacket.png",
    productIds: [
      "08a-olive-field-jacket",
      "08b-ivory-shirt",
      "08c-corduroy-trousers",
      "08d-black-penny-loafers",
    ],
  },
  {
    id: "look-09",
    number: "09",
    gender: "female",
    title: "Soft tailoring",
    collection: "Studio Line",
    season: "Autumn Winter 2026",
    description:
      "An oversized grey blazer softened by a white tee and wide, fluid trousers.",
    model: "/looks/09-woman-blazer.png",
    productIds: [
      "09a-grey-blazer",
      "09b-white-tee",
      "09c-black-belt",
      "09d-charcoal-wide-trousers",
      "09e-black-pointed-flats",
    ],
  },
  {
    id: "look-10",
    number: "10",
    gender: "female",
    title: "Sage knit",
    collection: "Meadow Line",
    season: "Autumn Winter 2026",
    description:
      "A matching sage knit set, soft and quiet, finished with gold buttons.",
    model: "/looks/10-woman-sage-knit.png",
    productIds: ["10a-sage-cardigan", "10b-sage-knit-skirt", "10c-tan-ankle-boots"],
  },
];

// model image path e live-er base path prefix lagano
export const looks: Look[] = rawLooks.map((l) => ({
  ...l,
  model: asset(l.model),
}));