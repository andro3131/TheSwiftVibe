# TheSwiftVibe

Premium insulated drinkware e-commerce store built with Next.js, Tailwind CSS, and Stripe.

## Tech Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** (animations)
- **Stripe Checkout** (payments)

## Getting Started

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.local.example .env.local
# Edit .env.local with your Stripe keys

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the store.

## Stripe Setup

1. Create a [Stripe account](https://dashboard.stripe.com/register)
2. Get your API keys from [Stripe Dashboard](https://dashboard.stripe.com/apikeys)
3. Add them to `.env.local`:
   - `STRIPE_SECRET_KEY` — your secret key
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` — your publishable key
4. For webhooks (production), add `STRIPE_WEBHOOK_SECRET`

## Project Structure

```
app/
  page.tsx              — Landing page
  products/[id]/        — Product detail page
  success/              — Post-checkout success page
  api/checkout/         — Stripe checkout session API
  api/webhook/          — Stripe webhook handler
components/
  Navbar, Hero, ProductGrid, ProductCard,
  Categories, About, Testimonials, Newsletter,
  Footer, Cart
lib/
  types.ts              — TypeScript interfaces
  products.ts           — Product data
  stripe.ts             — Stripe config
  cart-context.tsx       — Cart state management
```

## Features

- Modern, responsive design (mobile-first)
- Animated UI with Framer Motion
- Shopping cart with slide-out panel
- Stripe Checkout integration
- Product detail pages
- Dark mode support
- SEO optimized
