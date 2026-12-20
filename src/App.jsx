import { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  CalendarHeart,
  ChevronRight,
  Sparkles,
  Coffee,
  ShoppingBag,
  ArrowDown,
  Check,
} from "lucide-react";

import Navbar from "./components/Navbar";
import MenuSection from "./components/MenuSection";
import CartDrawer from "./components/CartDrawer";
import CandlelightModal from "./components/CandlelightModal";
import EnquiriesDrawer from "./components/EnquiriesDrawer";
import { FadeUp, ScaleReveal, StaggerContainer, StaggerItem } from "./components/ScrollReveal";
import { BUSINESS_INFO, CANDLELIGHT_PACKAGES } from "./data/cafeData";
import { supabase } from "./lib/supabase";

export default function App() {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem("mycafemania_cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [enquiries, setEnquiries] = useState(() => {
    try {
      const saved = localStorage.getItem("mycafemania_enquiries");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem("mycafemania_orders");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [cartOpen, setCartOpen] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [dashboardOpen, setDashboardOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [toast, setToast] = useState(null);
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowIntro(false), 950);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    localStorage.setItem("mycafemania_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("mycafemania_enquiries", JSON.stringify(enquiries));
  }, [enquiries]);

  useEffect(() => {
    localStorage.setItem("mycafemania_orders", JSON.stringify(orders));
  }, [orders]);

  // Scroll Progress & Hero Parallax
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  const heroRef = useRef(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroBgY = useTransform(heroScroll, [0, 1], ["0%", "25%"]);
  const heroContentY = useTransform(heroScroll, [0, 1], ["0%", "18%"]);
  const heroOpacity = useTransform(heroScroll, [0, 0.85], [1, 0.2]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const handleAddToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    showToast(`Added ${item.name} to cart`);
  };

  const handleUpdateQty = (id, newQty) => {
    if (newQty <= 0) {
      setCart((prev) => prev.filter((i) => i.id !== id));
    } else {
      setCart((prev) =>
        prev.map((i) => (i.id === id ? { ...i, quantity: newQty } : i))
      );
    }
  };

  const handleRemoveItem = (id) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const handleClearCart = () => setCart([]);

  const handleSubmitEnquiry = (record) => {
    setEnquiries((prev) => [record, ...prev]);
  };

  const handleOrderPlaced = (orderRecord) => {
    setOrders((prev) => [orderRecord, ...prev]);
  };

  const handleNewsletter = async (e) => {
    e.preventDefault();
    const email = newsletterEmail.trim().toLowerCase();
    if (!email) return;

    const { error } = await supabase
      .from("newsletter_subscribers")
      .insert([{ email }]);

    if (!error || error.code === "23505") {
      setNewsletterSubscribed(true);
      setNewsletterEmail("");
      setTimeout(() => setNewsletterSubscribed(false), 4000);
    } else {
      showToast("Could not subscribe right now. Please try again.");
    }
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1C140F] overflow-x-hidden">
      {/* Cinematic Opening Curtain Animation */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[100] bg-[#18100C] flex flex-col items-center justify-center text-white"
          >
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="flex flex-col items-center gap-3"
            >
              <div className="w-16 h-16 rounded-full border-2 border-[#C88A3B]/60 bg-[#C88A3B]/15 flex items-center justify-center text-[#DDA356] shadow-[0_0_40px_rgba(200,138,59,0.35)]">
                <Coffee className="w-8 h-8 animate-pulse" />
              </div>
              <span className="font-display text-3xl sm:text-4xl font-bold tracking-wider">
                My CafeMania
              </span>
              <span className="text-[11px] uppercase tracking-[0.3em] text-[#DDA356]">
                Kolkata
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Scroll Progress Line */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#C88A3B] via-[#DDA356] to-[#C88A3B] origin-left z-50"
      />

      <Navbar
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenEnquiry={() => setEnquiryOpen(true)}
        onOpenDashboard={() => setDashboardOpen(true)}
        enquiryCount={enquiries.length + orders.length}
      />

      {/* ================= HERO SECTION ================= */}
      <section
        id="home"
        ref={heroRef}
        className="relative min-h-[92vh] sm:min-h-screen flex items-center overflow-hidden bg-[#18100C]"
      >
        <motion.div
          style={{ y: heroBgY }}
          initial={{ scale: 1.16, opacity: 0.6 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 w-full h-[120%] -top-[10%]"
        >
          <img
            src="/images/hero-cafe.jpg"
            alt="My CafeMania cozy interior in Kolkata"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/45" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-[#231914]" />
        </motion.div>

        <motion.div
          style={{ y: heroContentY, opacity: heroOpacity }}
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Hero Copy */}
            <div className="lg:col-span-7 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.65, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C88A3B]/90 text-white text-xs font-semibold tracking-wider uppercase mb-6 shadow-md"
              >
                <span>Now Open • {BUSINESS_INFO.location}</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.75, delay: 0.98, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.06] tracking-tight mb-5"
              >
                Experience the Heart of Our Cafe
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.75, delay: 1.12, ease: [0.22, 1, 0.36, 1] }}
                className="text-sm sm:text-lg text-white/85 max-w-2xl mx-auto lg:mx-0 leading-relaxed mb-8"
              >
                Step into a cozy Kolkata sanctuary where every brew tells a story. Join us for
                specialty coffees, creamy cappuccinos, frappuccinos, lattes, thick milk shakes, and
                pre-booked candle night dinners for couples.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 1.25, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5"
              >
                <a
                  href="#menu"
                  className="px-7 py-3 rounded-md bg-white text-[#1C140F] hover:bg-[#FAF8F5] font-semibold text-sm shadow-lg transition-all"
                >
                  Explore Menu
                </a>
                <button
                  onClick={() => setEnquiryOpen(true)}
                  className="px-7 py-3 rounded-md border border-white/60 bg-black/30 hover:bg-white/15 text-white font-semibold text-sm backdrop-blur-sm transition-all cursor-pointer"
                >
                  Book Candlelight
                </button>
              </motion.div>
            </div>

            {/* Right Floating Visual Showcase using Exact Existing Images */}
            <div className="hidden lg:flex lg:col-span-5 relative h-[430px] items-center justify-center">
              <motion.div
                initial={{ opacity: 0, x: 80, rotate: 8, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, rotate: -3, scale: 1 }}
                transition={{ duration: 0.9, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-64 h-80 rounded-2xl overflow-hidden shadow-2xl border-2 border-white/20 z-10 -translate-x-8"
              >
                <motion.img
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                  src="/images/signature-drinks.jpg"
                  alt="Signature drinks at My CafeMania"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-xs font-semibold text-[#DDA356] tracking-wide uppercase">
                  Signature Brews
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 100, rotate: -6, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, rotate: 5, scale: 1 }}
                transition={{ duration: 0.95, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className="absolute right-0 bottom-4 w-56 h-72 rounded-2xl overflow-hidden shadow-2xl border-2 border-[#DDA356]/40 z-20"
              >
                <motion.img
                  animate={{ y: [0, 10, 0] }}
                  transition={{ repeat: Infinity, duration: 5.5, ease: "easeInOut" }}
                  src="/images/coffee-counter.jpg"
                  alt="Artisan coffee counter"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-xs font-semibold text-white tracking-wide uppercase">
                  Freshly Roasted
                </span>
              </motion.div>
            </div>
          </div>
        </motion.div>

        <motion.a
          href="#specialty"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          aria-label="Scroll down"
          className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 text-white/70 hover:text-[#DDA356] transition-colors"
        >
          <ArrowDown className="w-5 h-5" />
        </motion.a>
      </section>

      {/* ================= DARK ESPRESSO SPECIALTY BAND ================= */}
      <section id="specialty" className="bg-[#231914] text-white pt-16 sm:pt-24 pb-20 sm:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="font-display text-3xl sm:text-5xl font-bold leading-tight mb-4">
              Experience the perfect blend of specialty coffee and unforgettable evenings.
            </h2>
            <p className="text-sm sm:text-base text-white/75 leading-relaxed">
              At {BUSINESS_INFO.name}, we pride ourselves on serving freshly roasted specialty
              coffees, thick artisanal milk shakes, and intimate candle night dinners in Kolkata.
            </p>
          </FadeUp>

          {/* Two Split Feature Photo Cards matching Reference */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ScaleReveal>
              <a
                href="#menu"
                className="group relative block h-80 sm:h-[420px] rounded-2xl overflow-hidden shadow-2xl"
              >
                <img
                  src="/images/coffee-counter.jpg"
                  alt="Specialty Coffee, Cappuccino & Latte"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <h3 className="font-display text-3xl sm:text-4xl font-bold text-white mb-1.5">
                    Coffee &amp; Espresso
                  </h3>
                  <p className="text-xs sm:text-sm text-white/80 max-w-sm">
                    Indulge in our signature coffees, cappuccinos, frappuccinos, and velvety lattes
                    brewed fresh daily.
                  </p>
                </div>
              </a>
            </ScaleReveal>

            <ScaleReveal delay={0.12}>
              <a
                href="#menu"
                className="group relative block h-80 sm:h-[420px] rounded-2xl overflow-hidden shadow-2xl"
              >
                <img
                  src="/images/signature-drinks.jpg"
                  alt="Milk Shakes, Frappuccinos & Soft Drinks"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <h3 className="font-display text-3xl sm:text-4xl font-bold text-white mb-1.5">
                    Shakes &amp; Coolers
                  </h3>
                  <p className="text-xs sm:text-sm text-white/80 max-w-sm">
                    Crafted with love — Belgian chocolate milk shakes, Oreo crunches, and sparkling
                    soft drinks.
                  </p>
                </div>
              </a>
            </ScaleReveal>
          </div>
        </div>
      </section>

      {/* ================= 3-COLUMN RETREAT SECTION (LIGHT) ================= */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C88A3B] block mb-2.5">
              Welcome
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#1C140F] mb-4">
              Discover Your Perfect Coffee Retreat
            </h2>
            <p className="text-sm sm:text-base text-[#5C4D42] leading-relaxed">
              At {BUSINESS_INFO.name}, we create a warm and inviting atmosphere where you can relax,
              connect, and celebrate special moments in Kolkata.
            </p>
          </FadeUp>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StaggerItem className="text-center group">
              <div className="h-56 rounded-2xl overflow-hidden mb-5 shadow-md">
                <img
                  src="/images/cafe-interior.jpg"
                  alt="Cozy Atmosphere"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <h3 className="font-display text-2xl font-bold text-[#1C140F] mb-2">
                Experience Our Cozy Atmosphere
              </h3>
              <p className="text-xs sm:text-sm text-[#66564A] leading-relaxed max-w-xs mx-auto">
                Step into a space designed for comfort, warm lighting, and unhurried conversations.
              </p>
            </StaggerItem>

            <StaggerItem className="text-center group">
              <div className="h-56 rounded-2xl overflow-hidden mb-5 shadow-md">
                <img
                  src="/images/coffee-counter.jpg"
                  alt="Fresh Brews & Free Wi-Fi"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <h3 className="font-display text-2xl font-bold text-[#1C140F] mb-2">
                Stay Connected with Free Wi-Fi
              </h3>
              <p className="text-xs sm:text-sm text-[#66564A] leading-relaxed max-w-xs mx-auto">
                Work or unwind seamlessly while enjoying our finest cappuccinos and lattes in town.
              </p>
            </StaggerItem>

            <StaggerItem className="text-center group">
              <div className="h-56 rounded-2xl overflow-hidden mb-5 shadow-md">
                <img
                  src="/images/candlelight-dinner.jpg"
                  alt="Candle Night Dinner for Couples"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <h3 className="font-display text-2xl font-bold text-[#1C140F] mb-2">
                Candle Night Dinner for Couples
              </h3>
              <p className="text-xs sm:text-sm text-[#66564A] leading-relaxed max-w-xs mx-auto">
                Pre-book your romantic candlelit table with rose decor, curated drinks, and soft
                music.
              </p>
            </StaggerItem>
          </StaggerContainer>

          <FadeUp delay={0.15} className="mt-12 text-center">
            <a
              href="#menu"
              className="inline-block px-7 py-2.5 rounded-md border border-[#1C140F]/25 hover:border-[#C88A3B] hover:text-[#A9712A] text-sm font-semibold text-[#1C140F] transition-colors"
            >
              Explore Our Menu
            </a>
          </FadeUp>
        </div>
      </section>

      {/* ================= INTERACTIVE MENU & CART SECTION ================= */}
      <MenuSection
        cart={cart}
        onAddToCart={handleAddToCart}
        onUpdateQty={handleUpdateQty}
        onOpenCart={() => setCartOpen(true)}
      />

      {/* ================= CANDLE NIGHT DINNER FOR COUPLES ================= */}
      <section id="candlelight" className="py-20 sm:py-28 bg-[#231914] text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <ScaleReveal className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                <img
                  src="/images/candlelight-dinner.jpg"
                  alt="Romantic Candle Night Dinner at My CafeMania Kolkata"
                  className="w-full h-80 sm:h-[480px] object-cover"
                />
                <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-black/65 backdrop-blur-md border border-[#DDA356]/40 text-[#DDA356] text-xs font-semibold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Pre-Booking Required
                </div>
              </div>
            </ScaleReveal>

            <FadeUp className="lg:col-span-6 space-y-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#DDA356] block mb-2">
                  Romantic Evenings in Kolkata
                </span>
                <h2 className="font-display text-3xl sm:text-5xl font-bold leading-tight mb-4">
                  Candle Night Dinner Facilities for Couples
                </h2>
                <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                  Celebrate anniversaries, date nights, or unforgettable surprises in our dedicated
                  candlelit corner. Pre-book your table and let our team craft a magical evening
                  with glowing candles, rose petals, and your favorite beverages.
                </p>
              </div>

              <div className="space-y-3">
                {CANDLELIGHT_PACKAGES.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-[#C88A3B]/50 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h3 className="font-display text-xl font-bold text-white">
                        {pkg.name}
                      </h3>
                      <span className="text-xs sm:text-sm font-bold text-[#DDA356]">
                        {pkg.price}
                      </span>
                    </div>
                    <p className="text-xs text-white/70">{pkg.includes}</p>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => setEnquiryOpen(true)}
                  className="px-7 py-3.5 rounded-xl bg-[#C88A3B] hover:bg-[#b5792e] text-white font-semibold text-sm shadow-lg flex items-center gap-2 transition-all cursor-pointer"
                >
                  <CalendarHeart className="w-5 h-5" />
                  <span>Send Enquiry</span>
                </button>
                <a
                  href={`https://wa.me/${BUSINESS_INFO.whatsapp}?text=${encodeURIComponent(
                    "Hi My CafeMania! I would like to enquire about pre-booking a Candle Night Dinner table."
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3.5 rounded-xl border border-white/25 hover:bg-white/10 text-white font-semibold text-sm flex items-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ================= ACHIEVEMENTS / STORY SECTION ================= */}
      <section id="about" className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <FadeUp className="lg:col-span-6 space-y-6">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C88A3B] block">
                Brewed With Passion
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#1C140F] leading-tight">
                Discover Our Cafe&apos;s Impressive Achievements
              </h2>
              <p className="text-sm sm:text-base text-[#5C4D42] leading-relaxed">
                Serving Kolkata&apos;s coffee lovers with pride, we brew hundreds of signature cups
                every single day — from velvet lattes to chilled frappuccinos and thick chocolate
                shakes.
              </p>

              <div className="grid grid-cols-2 gap-6 py-2">
                <div>
                  <div className="font-display text-4xl sm:text-5xl font-bold text-[#C88A3B]">
                    95%
                  </div>
                  <p className="text-xs sm:text-sm text-[#66564A] mt-1">
                    Customer satisfaction that speaks for itself.
                  </p>
                </div>
                <div>
                  <div className="font-display text-4xl sm:text-5xl font-bold text-[#C88A3B]">
                    100%
                  </div>
                  <p className="text-xs sm:text-sm text-[#66564A] mt-1">
                    Freshly brewed coffee made from quality beans.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#menu"
                  className="px-6 py-2.5 rounded-md border border-[#1C140F]/25 hover:border-[#C88A3B] text-sm font-semibold text-[#1C140F] transition-colors"
                >
                  Order Now
                </a>
                <button
                  onClick={() => setEnquiryOpen(true)}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#1C140F] hover:text-[#C88A3B] transition-colors cursor-pointer"
                >
                  <span>Book Dinner</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </FadeUp>

            <ScaleReveal delay={0.1} className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="/images/cafe-interior.jpg"
                  alt="My CafeMania sunlit interior"
                  className="w-full h-80 sm:h-[440px] object-cover"
                />
              </div>
            </ScaleReveal>
          </div>
        </div>
      </section>

      {/* ================= PRE-FOOTER CTA ================= */}
      <section className="py-16 sm:py-24 bg-[#FAF8F5] border-t border-[#ECE4DA]">
        <FadeUp className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#1C140F] mb-3">
            Savor Every Sip and Bite
          </h2>
          <p className="text-sm sm:text-base text-[#5C4D42] mb-8">
            Join us at {BUSINESS_INFO.name} in {BUSINESS_INFO.location} for freshly brewed coffee,
            shakes, or a romantic candlelight dinner tonight!
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#menu"
              className="px-7 py-2.5 rounded-md bg-[#C88A3B] hover:bg-[#b5792e] text-white font-semibold text-sm shadow-md transition-colors"
            >
              Order
            </a>
            <button
              onClick={() => setEnquiryOpen(true)}
              className="px-7 py-2.5 rounded-md border border-[#1C140F]/25 hover:border-[#C88A3B] text-sm font-semibold text-[#1C140F] transition-colors cursor-pointer"
            >
              Send Enquiry
            </button>
          </div>
        </FadeUp>
      </section>

      {/* ================= DARK ESPRESSO FOOTER ================= */}
      <footer id="contact" className="bg-[#18100C] text-white pt-16 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Brand & Contact */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-[#C88A3B]/20 border border-[#C88A3B]/50 flex items-center justify-center text-[#DDA356]">
                  <Coffee className="w-5 h-5" />
                </div>
                <span className="font-display text-2xl font-bold">{BUSINESS_INFO.name}</span>
              </div>
              <p className="text-xs text-white/70 leading-relaxed max-w-xs">
                {BUSINESS_INFO.tagline}. Crafted with love in Kolkata, West Bengal.
              </p>
              <div className="space-y-2 text-xs text-white/80">
                <p className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#DDA356] shrink-0" />
                  <span>{BUSINESS_INFO.location}</span>
                </p>
                <a
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="flex items-center gap-2 hover:text-[#DDA356] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#DDA356] shrink-0" />
                  <span>+91 {BUSINESS_INFO.phone}</span>
                </a>
                <a
                  href={`https://wa.me/${BUSINESS_INFO.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 hover:text-[#DDA356] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>WhatsApp: +91 {BUSINESS_INFO.displayWhatsapp}</span>
                </a>
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="flex items-center gap-2 hover:text-[#DDA356] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#DDA356] shrink-0" />
                  <span>{BUSINESS_INFO.email}</span>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2 space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#DDA356]">
                Quick Links
              </h4>
              <ul className="space-y-2 text-xs text-white/75">
                <li><a href="#home" className="hover:text-white">Home Page</a></li>
                <li><a href="#menu" className="hover:text-white">Our Menu</a></li>
                <li><a href="#candlelight" className="hover:text-white">Candle Night Dinner</a></li>
                <li><a href="#about" className="hover:text-white">About Us</a></li>
              </ul>
            </div>

            {/* Services */}
            <div className="lg:col-span-2 space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#DDA356]">
                Our Offerings
              </h4>
              <ul className="space-y-2 text-xs text-white/75">
                <li><a href="#menu" className="hover:text-white">Coffees &amp; Cappuccino</a></li>
                <li><a href="#menu" className="hover:text-white">Frappuccino &amp; Latte</a></li>
                <li><a href="#menu" className="hover:text-white">Milk Shakes</a></li>
                <li><a href="#menu" className="hover:text-white">Soft Drinks</a></li>
              </ul>
            </div>

            {/* Newsletter */}
            <div className="lg:col-span-4 space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#DDA356]">
                Subscribe
              </h4>
              <p className="text-xs text-white/70">
                Join our newsletter for seasonal brews, couple dinner offers, and Kolkata events.
              </p>
              <form onSubmit={handleNewsletter} className="flex gap-2">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 px-3.5 py-2 rounded-md bg-white/10 border border-white/20 text-xs text-white placeholder:text-white/50 focus:outline-none focus:border-[#DDA356]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-md bg-[#C88A3B] hover:bg-[#b5792e] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  Subscribe
                </button>
              </form>
              {newsletterSubscribed && (
                <p className="text-xs text-emerald-400 flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" /> Subscribed! Welcome to My CafeMania.
                </p>
              )}
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-white/55">
            <p>© {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.</p>
            <p>{BUSINESS_INFO.hours} • {BUSINESS_INFO.location}</p>
          </div>
        </div>
      </footer>

      {/* Mobile Floating Cart Bar */}
      {cartCount > 0 && (
        <div className="fixed bottom-4 left-4 right-4 z-30 sm:hidden">
          <button
            onClick={() => setCartOpen(true)}
            className="w-full py-3.5 px-5 rounded-full bg-[#231914] text-white shadow-2xl border border-[#C88A3B]/50 flex items-center justify-between"
          >
            <div className="flex items-center gap-2 text-sm font-semibold">
              <ShoppingBag className="w-4 h-4 text-[#DDA356]" />
              <span>{cartCount} item{cartCount > 1 ? "s" : ""}</span>
            </div>
            <span className="text-sm font-bold text-[#DDA356]">
              View Cart • ₹{cartTotal}
            </span>
          </button>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#231914] text-white px-4 py-2.5 rounded-xl shadow-xl border border-[#C88A3B]/40 text-xs font-semibold flex items-center gap-2">
          <Check className="w-4 h-4 text-[#DDA356]" />
          <span>{toast}</span>
        </div>
      )}

      {/* Modals & Drawers */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onOrderPlaced={handleOrderPlaced}
      />

      <CandlelightModal
        isOpen={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        onSubmitEnquiry={handleSubmitEnquiry}
      />

      <EnquiriesDrawer
        isOpen={dashboardOpen}
        onClose={() => setDashboardOpen(false)}
        enquiries={enquiries}
        orders={orders}
      />
    </div>
  );
}
