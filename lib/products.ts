export type Product = {
  id: string
  name: string
  category: string
  price: number
  image: string
  description: string
  featured?: boolean
}

export const products: Product[] = [
  {
    id: "wh-100",
    name: "Aurora Wireless Headphones",
    category: "Audio",
    price: 199.99,
    image: "/products/headphones.png",
    description:
      "Immersive over-ear wireless headphones with active noise cancellation, 40-hour battery life, and plush memory-foam ear cushions for all-day comfort.",
    featured: true,
  },
  {
    id: "sw-200",
    name: "Pulse Smartwatch",
    category: "Wearables",
    price: 249.0,
    image: "/products/smartwatch.png",
    description:
      "Track your workouts, heart rate, and sleep with a bright always-on display and a battery that lasts up to 7 days on a single charge.",
    featured: true,
  },
  {
    id: "sp-300",
    name: "Boom Portable Speaker",
    category: "Audio",
    price: 89.99,
    image: "/products/speaker.png",
    description:
      "A pocket-sized bluetooth speaker with room-filling 360° sound, IPX7 waterproofing, and 24 hours of playback.",
    featured: true,
  },
  {
    id: "bp-400",
    name: "Trailhead Everyday Backpack",
    category: "Accessories",
    price: 129.5,
    image: "/products/backpack.png",
    description:
      "A minimalist water-resistant backpack with a padded 16-inch laptop sleeve, hidden security pocket, and durable canvas build.",
    featured: true,
  },
  {
    id: "kb-500",
    name: "Tactile Mechanical Keyboard",
    category: "Accessories",
    price: 119.0,
    image: "/products/keyboard.png",
    description:
      "A compact 75% mechanical keyboard with hot-swappable switches, per-key backlighting, and a satisfying tactile typing feel.",
  },
  {
    id: "sg-600",
    name: "Nomad Polarized Sunglasses",
    category: "Accessories",
    price: 74.99,
    image: "/products/sunglasses.png",
    description:
      "Lightweight polarized sunglasses with 100% UV protection and a timeless matte black frame that pairs with any outfit.",
  },
  {
    id: "wb-700",
    name: "Summit Insulated Bottle",
    category: "Lifestyle",
    price: 34.99,
    image: "/products/bottle.png",
    description:
      "A vacuum-insulated stainless steel bottle that keeps drinks cold for 24 hours or hot for 12, in a soft sage finish.",
  },
  {
    id: "sn-800",
    name: "Glide Everyday Sneakers",
    category: "Footwear",
    price: 109.0,
    image: "/products/sneakers.png",
    description:
      "Clean, minimalist sneakers with a cushioned responsive sole and breathable knit upper for comfort from morning to night.",
  },
]

export const categories = ["All", ...Array.from(new Set(products.map((p) => p.category)))]

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id)
}
