import { useState, useMemo } from "react";
import { Search, Plus, Minus, ShoppingBag, Sparkles, Clock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { MENU_CATEGORIES, MENU_ITEMS, CATEGORY_IMAGES } from "../data/cafeData";
import { FadeUp } from "./ScrollReveal";

export default function MenuSection({ cart, onAddToCart, onUpdateQty, onOpenCart }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCat = activeCategory === "All" || item.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const getCartQty = (id) => {
    const found = cart.find((c) => c.id === id);
    return found ? found.quantity : 0;
  };

  return (
    <section id="menu" className="py-20 sm:py-28 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeUp className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C88A3B] block mb-2.5">
            Handcrafted Menu
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#1C140F] mb-4">
            Our Signature Brews & Shakes
          </h2>
          <p className="text-[#5C4D42] text-sm sm:text-base leading-relaxed">
            Crafted fresh to order at market-friendly Kolkata rates. Add your favorites to the cart
            and order directly for dine-in, takeaway, or doorstep delivery.
          </p>
        </FadeUp>

        {/* Filter & Search Bar */}
        <FadeUp delay={0.1} className="mb-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 no-scrollbar">
            {MENU_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? "bg-[#231914] text-white shadow-md"
                      : "bg-white text-[#5C4D42] border border-[#E5DDD3] hover:border-[#C88A3B] hover:text-[#1C140F]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-4 h-4 text-[#8C7A6B] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search coffee, shake, mojito..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-[#E5DDD3] text-sm text-[#1C140F] placeholder:text-[#9A8B7E] focus:outline-none focus:border-[#C88A3B] transition-colors"
            />
          </div>
        </FadeUp>

        {/* Menu Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const qty = getCartQty(item.id);
              return (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="group bg-white rounded-2xl border border-[#ECE4DA] overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-xl hover:border-[#C88A3B]/40 transition-all duration-300"
                >
                  <div>
                    <div className="relative h-44 w-full overflow-hidden bg-[#F5EFE6]">
                      <img
                        src={item.image || CATEGORY_IMAGES[item.category]}
                        alt={item.name}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                      {item.tag && (
                        <span className="absolute top-3 right-3 inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#18100C]/80 backdrop-blur-sm text-[#DDA356]">
                          <Sparkles className="w-3 h-3" />
                          {item.tag}
                        </span>
                      )}
                    </div>

                    <div className="p-5 pb-0">
                      <span className="inline-block text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#F5EFE6] text-[#8A5A22] mb-2">
                        {item.category}
                      </span>

                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#1C140F] group-hover:text-[#A9712A] transition-colors mb-1.5">
                        {item.name}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#66564A] leading-relaxed mb-4">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="p-5 pt-4 border-t border-[#F2ECE4] flex items-center justify-between gap-3">
                    <div>
                      <span className="text-lg sm:text-xl font-bold text-[#1C140F]">
                        ₹{item.price}
                      </span>
                      <span className="flex items-center gap-1 text-[11px] text-[#8C7A6B] mt-0.5">
                        <Clock className="w-3 h-3" />
                        {item.prepTime}
                      </span>
                    </div>

                    {qty === 0 ? (
                      <button
                        onClick={() => onAddToCart(item)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#231914] hover:bg-[#C88A3B] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Add to Cart</span>
                      </button>
                    ) : (
                      <div className="flex items-center gap-1.5 bg-[#F5EFE6] rounded-lg p-1 border border-[#C88A3B]/30">
                        <button
                          onClick={() => onUpdateQty(item.id, qty - 1)}
                          aria-label="Decrease quantity"
                          className="w-7 h-7 rounded-md bg-white text-[#1C140F] hover:bg-[#231914] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-6 text-center text-sm font-bold text-[#1C140F]">
                          {qty}
                        </span>
                        <button
                          onClick={() => onUpdateQty(item.id, qty + 1)}
                          aria-label="Increase quantity"
                          className="w-7 h-7 rounded-md bg-[#C88A3B] text-white hover:bg-[#A9712A] flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filteredItems.length === 0 && (
          <div className="text-center py-14 text-[#66564A]">
            No items matched "{searchQuery}". Try another drink or category.
          </div>
        )}

        {/* Quick Cart Banner when items are in cart */}
        {cart.length > 0 && (
          <FadeUp className="mt-10 flex justify-center">
            <button
              onClick={onOpenCart}
              className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-[#C88A3B] hover:bg-[#b5792e] text-white font-semibold shadow-lg transition-all cursor-pointer"
            >
              <ShoppingBag className="w-5 h-5" />
              <span>
                View Cart ({cart.reduce((s, i) => s + i.quantity, 0)} items) &amp; Buy Now
              </span>
            </button>
          </FadeUp>
        )}
      </div>
    </section>
  );
}
