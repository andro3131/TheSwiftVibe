"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/[0.02] to-transparent" />

      <div className="max-w-7xl mx-auto relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-[4/5] bg-gradient-to-br from-accent/10 to-accent/5 rounded-3xl overflow-hidden relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  {/* Decorative element */}
                  <div className="w-40 h-56 mx-auto bg-gradient-to-b from-accent/20 to-accent/10 rounded-3xl relative">
                    <div className="absolute inset-4 border-2 border-accent/20 rounded-2xl" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                      <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center">
                        <span className="text-accent text-2xl font-bold">SV</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Floating accent */}
              <div className="absolute top-8 right-8 w-20 h-20 bg-accent/10 rounded-2xl rotate-12" />
              <div className="absolute bottom-8 left-8 w-16 h-16 bg-accent/10 rounded-full" />
            </div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-accent text-sm font-semibold tracking-wider uppercase">
              Our Story
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-2 mb-6">
              Born from a passion
              <br />
              for the outdoors
            </h2>
            <div className="space-y-4 text-muted leading-relaxed">
              <p>
                TheSwiftVibe was born in the heart of the Alps, where we
                discovered that great adventures deserve great gear. We set out
                to create drinkware that matches the spirit of exploration.
              </p>
              <p>
                Every product is crafted from premium 18/8 stainless steel,
                featuring double-wall vacuum insulation that keeps your drinks at
                the perfect temperature for hours. No compromises.
              </p>
              <p>
                From morning coffee runs to mountain summit celebrations, we are
                here for every moment. Sustainable, durable, and beautifully
                designed.
              </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-6 mt-10">
              {[
                {
                  icon: "M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z",
                  title: "Eco-Friendly",
                  desc: "Reduce single-use plastic",
                },
                {
                  icon: "M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z",
                  title: "BPA Free",
                  desc: "Safe for you & family",
                },
                {
                  icon: "M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z",
                  title: "Handcrafted",
                  desc: "Attention to every detail",
                },
                {
                  icon: "M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99",
                  title: "Lifetime Warranty",
                  desc: "Built to last forever",
                },
              ].map((feature) => (
                <div key={feature.title} className="flex gap-3">
                  <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center shrink-0">
                    <svg
                      className="w-5 h-5 text-accent"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d={feature.icon}
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-sm">{feature.title}</div>
                    <div className="text-xs text-muted">{feature.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
