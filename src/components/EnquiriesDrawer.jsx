import { X, CalendarHeart, ShoppingBag, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { BUSINESS_INFO } from "../data/cafeData";

export default function EnquiriesDrawer({ isOpen, onClose, enquiries, orders }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/65 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="relative w-full max-w-lg bg-[#FAF8F5] h-full shadow-2xl flex flex-col border-l border-[#E5DDD3]"
          >
            <div className="bg-[#231914] text-white px-5 py-4 flex items-center justify-between">
              <div>
                <h3 className="font-display text-2xl font-bold">
                  Bookings &amp; Order Records
                </h3>
                <p className="text-xs text-white/70">
                  Live enquiries &amp; orders stored for {BUSINESS_INFO.name}
                </p>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full text-white/75 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              {/* Candlelight Enquiries */}
              <div>
                <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#C88A3B] mb-3">
                  <CalendarHeart className="w-4 h-4" />
                  Candle Night Dinner Enquiries ({enquiries.length})
                </h4>
                {enquiries.length === 0 ? (
                  <p className="text-xs text-[#8C7A6B] bg-white p-4 rounded-xl border border-[#EAE1D6]">
                    No candlelight dinner enquiries yet.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {enquiries.map((enq) => (
                      <div
                        key={enq.id}
                        className="bg-white rounded-xl border border-[#EAE1D6] p-4 space-y-1.5 text-xs"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-[#1C140F] text-sm">
                            {enq.coupleNames}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-amber-100 text-[#8A5A22] font-semibold">
                            {enq.id}
                          </span>
                        </div>
                        <p className="text-[#5C4D42]">
                          <strong>Date &amp; Slot:</strong> {enq.date} • {enq.timeSlot}
                        </p>
                        <p className="text-[#5C4D42]">
                          <strong>Package:</strong> {enq.packageName} ({enq.packagePrice})
                        </p>
                        <p className="text-[#5C4D42]">
                          <strong>Contact:</strong> {enq.phone} • {enq.email}
                        </p>
                        {enq.specialRequest && (
                          <p className="text-[#66564A] italic">
                            Note: "{enq.specialRequest}"
                          </p>
                        )}
                        <div className="pt-1 flex items-center justify-between text-[11px] text-[#8C7A6B]">
                          <span>Submitted: {enq.createdAt}</span>
                          <a
                            href={`https://wa.me/${BUSINESS_INFO.whatsapp}?text=${encodeURIComponent(
                              `Following up on Candlelight Enquiry ${enq.id} for ${enq.coupleNames} on ${enq.date}`
                            )}`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-emerald-700 font-semibold hover:underline"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            WhatsApp
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Placed Orders */}
              <div>
                <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#C88A3B] mb-3">
                  <ShoppingBag className="w-4 h-4" />
                  Placed Cafe Orders ({orders.length})
                </h4>
                {orders.length === 0 ? (
                  <p className="text-xs text-[#8C7A6B] bg-white p-4 rounded-xl border border-[#EAE1D6]">
                    No beverage orders placed yet.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {orders.map((ord) => (
                      <div
                        key={ord.id}
                        className="bg-white rounded-xl border border-[#EAE1D6] p-4 space-y-1.5 text-xs"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-[#1C140F] text-sm">
                            {ord.customer.name} ({ord.customer.orderType})
                          </span>
                          <span className="font-bold text-[#A9712A]">₹{ord.totalAmount}</span>
                        </div>
                        <p className="text-[#5C4D42]">
                          {ord.items.map((i) => `${i.name} ×${i.quantity}`).join(", ")}
                        </p>
                        <p className="text-[11px] text-[#8C7A6B]">
                          {ord.id} • {ord.customer.paymentMethod} • {ord.createdAt}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
