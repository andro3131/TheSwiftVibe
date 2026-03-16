"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-accent/5" />

      {/* Decorative shapes */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block text-accent text-sm font-semibold tracking-wider uppercase mb-4">
                New Collection 2026
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6"
            >
              Designed for
              <br />
              <span className="text-accent">every vibe.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-muted max-w-md mb-8 leading-relaxed"
            >
              Premium insulated drinkware crafted for adventurers and everyday
              explorers. Keep your drinks at the perfect temperature, wherever
              life takes you.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href="#products"
                className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white px-8 py-4 rounded-full text-sm font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-accent/25"
              >
                Shop Now
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>
              <a
                href="#about"
                className="inline-flex items-center gap-2 border border-border hover:border-foreground/20 px-8 py-4 rounded-full text-sm font-semibold transition-all duration-200"
              >
                Our Story
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex gap-8 mt-12 pt-8 border-t border-border"
            >
              {[
                { value: "50K+", label: "Happy Customers" },
                { value: "4.9", label: "Average Rating" },
                { value: "24h", label: "Cold Retention" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className="text-sm text-muted">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Hero image area */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Product showcase circle */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-accent/5 rounded-full" />
              <div className="absolute inset-4 bg-gradient-to-br from-card to-card-hover rounded-full flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-48 mx-auto bg-gradient-to-b from-accent to-accent-dark rounded-2xl shadow-2xl shadow-accent/20 relative">
                    {/* Flask shape */}
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-10 h-8 bg-gradient-to-b from-accent-light to-accent rounded-t-lg" />
                    <div className="absolute top-12 left-4 right-4 h-px bg-white/20" />
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/60 text-xs font-medium">
                      SV
                    </div>
                  </div>
                  <p className="mt-6 text-sm text-muted font-medium">
                    Voyager Flask
                  </p>
                  <p className="text-accent font-bold">€34.99</p>
                </div>
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-10 right-0 bg-card border border-border rounded-2xl px-4 py-3 shadow-lg"
              >
                <div className="text-xs text-muted">Temperature</div>
                <div className="text-sm font-bold">12h Hot / 24h Cold</div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
                className="absolute bottom-10 left-0 bg-card border border-border rounded-2xl px-4 py-3 shadow-lg"
              >
                <div className="text-xs text-muted">Material</div>
                <div className="text-sm font-bold">18/8 Stainless Steel</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
