# My CafeMania

A responsive, interactive café website built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Supabase** for **My CafeMania** in Kolkata, West Bengal.

## Business Details

- **Name:** My CafeMania
- **Location:** Kolkata, West Bengal
- **Phone / WhatsApp:** +91 8334089693
- **Email:** abhilashkundu91@gmail.com

## Key Features

- **Editorial Landing Experience & Animations:** Opening espresso curtain reveal, hero zoom and floating visual showcase, scroll-progress bar, and smooth scroll-reveal transitions powered by Framer Motion.
- **Interactive Menu with Individual Product Photos:** 24 items across 6 categories (**Coffees**, **Cappuccino**, **Frappuccino**, **Latte**, **Milk Shakes**, and **Soft Drinks**), each with its own product image above the item name, category filter pills, live search, and Kolkata market pricing (`₹`).
- **Shopping Cart & Buy Now Checkout:** Slide-over cart drawer with quantity controls, 5% GST calculation, **Buy Now** checkout (Dine-in, Takeaway, or Delivery; UPI, Card, or Cash/Pay at Cafe), itemized order receipt, and one-click WhatsApp order confirmation.
- **Candle Night Dinner Pre-Booking:** Dedicated couple table enquiry section and **Send Enquiry** modal with package selection, date/time slot picking, local session records viewer, and WhatsApp/Email confirmation links.
- **Supabase Backend:** Form enquiries, placed orders, and newsletter signups persist directly to Supabase (`candlelight_enquiries`, `cafe_orders`, and `newsletter_subscribers`) protected by Row-Level Security (RLS) policies.

## Tech Stack

- **Frontend:** React 19, Vite 6, Tailwind CSS v4, Framer Motion, Lucide React
- **Backend & Database:** Supabase (`@supabase/supabase-js`, PostgreSQL with RLS)

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/eduverseAI/My-CafeMania.git
   cd My-CafeMania
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Copy `.env.example` to `.env` and add your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=https://your-project-ref.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

## Project Structure

```text
├── public/images/               # Hero, ambiance, and 24 individual menu item images
├── src/
│   ├── components/
│   │   ├── CandlelightModal.jsx # Couple table pre-booking enquiry form
│   │   ├── CartDrawer.jsx       # Slide-over cart, Buy Now checkout & receipt
│   │   ├── EnquiriesDrawer.jsx  # Session records viewer for enquiries & orders
│   │   ├── MenuSection.jsx      # Filterable menu grid with per-item photos
│   │   ├── Navbar.jsx           # Sticky responsive navigation bar
│   │   └── ScrollReveal.jsx     # Framer Motion scroll-reveal wrappers
│   ├── data/cafeData.js         # Business info, menu items, pricing & packages
│   ├── lib/supabase.js          # Supabase client initialization
│   ├── App.jsx                  # Main page layout & opening animation
│   ├── index.css                # Tailwind v4 theme & typography
│   └── main.jsx                 # React entry point
├── .env.example                 # Environment variable template
├── index.html                   # HTML entry with Google Fonts
└── package.json
```
