import { useState, useEffect } from "react";
import { Coffee, ShoppingBag, Menu, X, CalendarHeart, ClipboardList } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar({
  cartCount,
  onOpenCart,
  onOpenEnquiry,
  onOpenDashboard,
  enquiryCount,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Home Page", href: "#home" },
    { label: "Our Menu", href: "#menu" },
    { label: "Candlelight", href: "#candlelight" },
    { label: "About Us", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#18100C]/95 backdrop-blur-md shadow-lg border-b border-white/10 py-3"
          : "bg-gradient-to-b from-black/75 via-black/40 to-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#home" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-full bg-[#C88A3B]/20 border border-[#C88A3B]/50 flex items-center justify-center text-[#DDA356] group-hover:bg-[#C88A3B] group-hover:text-white transition-colors">
            <Coffee className="w-5 h-5" />
          </div>
          <div className="leading-tight">
            <span className="font-display text-xl sm:text-2xl font-bold tracking-wide text-white block">
              My CafeMania
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#DDA356] hidden sm:block">
              Kolkata
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-white/85 hover:text-[#DDA356] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {enquiryCount > 0 && (
            <button
              onClick={onOpenDashboard}
              title="View Submitted Enquiries & Orders"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-white/25 text-xs font-medium text-white/90 hover:bg-white/10 transition-colors cursor-pointer"
            >
              <ClipboardList className="w-3.5 h-3.5 text-[#DDA356]" />
              <span>Records ({enquiryCount})</span>
            </button>
          )}

          <button
            onClick={onOpenCart}
            className="relative inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md border border-white/30 bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 text-[#DDA356]" />
            <span className="hidden sm:inline">Cart</span>
            {cartCount > 0 && (
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#C88A3B] text-white text-xs font-bold">
                {cartCount}
              </span>
            )}
          </button>

          <button
            onClick={onOpenEnquiry}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-md bg-[#C88A3B] hover:bg-[#b5792e] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
          >
            <CalendarHeart className="w-4 h-4" />
            <span>Book Dinner</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 rounded-md text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#18100C]/98 border-t border-white/10 overflow-hidden"
          >
            <div className="px-4 py-5 flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2 text-base font-medium text-white/90 hover:text-[#DDA356] border-b border-white/5"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-2 flex flex-col gap-2.5">
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenEnquiry();
                  }}
                  className="w-full py-2.5 rounded-md bg-[#C88A3B] text-white font-semibold flex items-center justify-center gap-2"
                >
                  <CalendarHeart className="w-4 h-4" />
                  Send Candlelight Enquiry
                </button>
                {enquiryCount > 0 && (
                  <button
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenDashboard();
                    }}
                    className="w-full py-2.5 rounded-md border border-white/20 text-white text-sm font-medium flex items-center justify-center gap-2"
                  >
                    <ClipboardList className="w-4 h-4 text-[#DDA356]" />
                    View Enquiries & Orders ({enquiryCount})
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
