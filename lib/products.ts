import { Product, Testimonial, Category } from "./types";

export const products: Product[] = [
  {
    id: "1",
    name: "Voyager Flask",
    description:
      "Premium insulated flask that keeps your drinks hot for 12h or cold for 24h. Perfect for adventures.",
    price: 34.99,
    image: "/images/product-1.svg",
    category: "flasks",
    badge: "bestseller",
    colors: ["#0a0a0a", "#6366f1", "#ec4899", "#22c55e"],
  },
  {
    id: "2",
    name: "Ranger Bottle",
    description:
      "Rugged and durable 750ml bottle built for the outdoors. Double-wall vacuum insulation.",
    price: 29.99,
    image: "/images/product-2.svg",
    category: "flasks",
    badge: "new",
    colors: ["#0a0a0a", "#3b82f6", "#f97316"],
  },
  {
    id: "3",
    name: "Urban Mug",
    description:
      "Sleek 350ml travel mug with leak-proof lid. Your daily companion for coffee on the go.",
    price: 24.99,
    image: "/images/product-3.svg",
    category: "mugs",
    colors: ["#fafafa", "#0a0a0a", "#6366f1"],
  },
  {
    id: "4",
    name: "Foodie Container",
    description:
      "Insulated food container that keeps meals warm for 8 hours. 500ml capacity.",
    price: 39.99,
    image: "/images/product-4.svg",
    category: "food",
    badge: "new",
    colors: ["#0a0a0a", "#ef4444", "#22c55e"],
  },
  {
    id: "5",
    name: "Explorer Pack",
    description:
      "Complete set: 1L flask + 350ml mug + carrying bag. Everything you need for your next trip.",
    price: 69.99,
    image: "/images/product-5.svg",
    category: "sets",
    badge: "bestseller",
    colors: ["#0a0a0a", "#6366f1"],
  },
  {
    id: "6",
    name: "Kids Bottle",
    description:
      "Fun and safe 400ml bottle designed for little adventurers. BPA-free with easy-grip design.",
    price: 19.99,
    image: "/images/product-6.svg",
    category: "kids",
    badge: "sale",
    colors: ["#ec4899", "#3b82f6", "#22c55e", "#f97316"],
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Ana M.",
    text: "The Voyager Flask is incredible. My coffee was still hot after a full day of hiking. Best purchase this year!",
    rating: 5,
    avatar: "A",
  },
  {
    id: "2",
    name: "Luka K.",
    text: "Beautiful design and top quality. I bought the Explorer Pack as a gift and they loved it.",
    rating: 5,
    avatar: "L",
  },
  {
    id: "3",
    name: "Maja P.",
    text: "My kids love their bottles! The colors are vibrant and they're super durable. Already survived many drops.",
    rating: 4,
    avatar: "M",
  },
  {
    id: "4",
    name: "Tine R.",
    text: "Switched from a big brand to TheSwiftVibe and the difference is night and day. Superior insulation.",
    rating: 5,
    avatar: "T",
  },
];

export const categories: Category[] = [
  {
    id: "1",
    name: "Thermal Flasks",
    description: "Keep your drinks at the perfect temperature, anywhere.",
    image: "/images/cat-flasks.svg",
    slug: "flasks",
  },
  {
    id: "2",
    name: "Travel Mugs",
    description: "Your daily companion for coffee on the go.",
    image: "/images/cat-mugs.svg",
    slug: "mugs",
  },
  {
    id: "3",
    name: "Food Containers",
    description: "Hot meals wherever your journey takes you.",
    image: "/images/cat-food.svg",
    slug: "food",
  },
  {
    id: "4",
    name: "Gift Sets",
    description: "Curated sets for the perfect gift.",
    image: "/images/cat-sets.svg",
    slug: "sets",
  },
];
