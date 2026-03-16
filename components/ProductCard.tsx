"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/types";
import { useCart } from "@/lib/cart-context";

const badgeStyles = {
  bestseller: "bg-amber-500/10 text-amber-600 border-amber-200",
  new: "bg-accent/10 text-accent border-accent/20",
  sale: "bg-red-500/10 text-red-600 border-red-200",
};

export default function ProductCard({
  product,
  index,
}: {
  product: Product;
  index: number;
}) {
  const { addItem } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <div className="relative bg-card border border-border rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-accent/5 hover:border-accent/20">
        {/* Badge */}
        {product.badge && (
          <div
            className={`absolute top-4 left-4 z-10 text-xs font-semibold px-3 py-1 rounded-full border ${badgeStyles[product.badge]}`}
          >
            {product.badge === "bestseller"
              ? "Bestseller"
              : product.badge === "new"
                ? "New"
                : "Sale"}
          </div>
        )}

        {/* Image */}
        <Link href={`/products/${product.id}`}>
          <div className="relative aspect-square bg-gradient-to-br from-card to-card-hover p-8 overflow-hidden">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-contain p-8 transition-transform duration-500 group-hover:scale-110"
            />
          </div>
        </Link>

        {/* Content */}
        <div className="p-5">
          <Link href={`/products/${product.id}`}>
            <h3 className="font-semibold text-base mb-1 group-hover:text-accent transition-colors">
              {product.name}
            </h3>
          </Link>
          <p className="text-sm text-muted mb-3 line-clamp-2">
            {product.description}
          </p>

          {/* Colors */}
          {product.colors && (
            <div className="flex gap-1.5 mb-3">
              {product.colors.map((color) => (
                <div
                  key={color}
                  className="w-4 h-4 rounded-full border border-border"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          )}

          {/* Price + Add to cart */}
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold">
              €{product.price.toFixed(2)}
            </span>
            <button
              onClick={() => addItem(product)}
              className="bg-foreground text-background hover:bg-accent text-xs font-semibold px-4 py-2.5 rounded-full transition-all duration-200 hover:shadow-lg hover:shadow-accent/25"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
