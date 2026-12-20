import { useState } from "react";
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  MessageCircle,
  CreditCard,
  Smartphone,
  Wallet,
  Loader2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { BUSINESS_INFO } from "../data/cafeData";
import { supabase } from "../lib/supabase";

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onOrderPlaced,
}) {
  const [step, setStep] = useState("cart"); // 'cart' | 'checkout' | 'receipt'
  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    orderType: "Dine-in",
    addressOrTable: "",
    paymentMethod: "UPI / QR",
  });
  const [receipt, setReceipt] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const gst = Math.round(subtotal * 0.05);
  const totalAmount = subtotal + gst;

  const handleClose = () => {
    if (step === "receipt") {
      setStep("cart");
      setReceipt(null);
    }
    setErrorMsg("");
    onClose();
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg("");

    const orderCode = `MCM-${Date.now().toString().slice(-6)}`;
    const itemsSnapshot = cart.map((i) => ({
      id: i.id,
      name: i.name,
      category: i.category,
      price: i.price,
      quantity: i.quantity,
    }));

    const { error } = await supabase.from("cafe_orders").insert([
      {
        order_code: orderCode,
        customer_name: customer.name.trim(),
        customer_phone: customer.phone.trim(),
        order_type: customer.orderType,
        address_or_table: customer.addressOrTable.trim(),
        payment_method: customer.paymentMethod,
        items: itemsSnapshot,
        subtotal,
        gst,
        total_amount: totalAmount,
        status: "Confirmed",
      },
    ]);

    setSubmitting(false);

    if (error) {
      setErrorMsg("Could not complete order right now. Please verify your details and try again.");
      return;
    }

    const orderRecord = {
      id: orderCode,
      items: itemsSnapshot,
      subtotal,
      gst,
      totalAmount,
      customer: { ...customer },
      createdAt: new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }),
      status: "Confirmed",
    };
    onOrderPlaced(orderRecord);
    setReceipt(orderRecord);
    onClearCart();
    setStep("receipt");
  };

  const buildOrderWhatsAppLink = (ord) => {
    const itemLines = ord.items
      .map((i) => `• ${i.name} x${i.quantity} = ₹${i.price * i.quantity}`)
      .join("%0A");
    const msg = `Hello My CafeMania! New Order Placed:%0A*Order ID:* ${ord.id}%0A*Customer:* ${ord.customer.name} (${ord.customer.phone})%0A*Type:* ${ord.customer.orderType}${
      ord.customer.addressOrTable ? ` - ${ord.customer.addressOrTable}` : ""
    }%0A*Payment:* ${ord.customer.paymentMethod}%0A%0A*Items:*%0A${itemLines}%0A%0A*Total Paid:* ₹${ord.totalAmount}`;
    return `https://wa.me/${BUSINESS_INFO.whatsapp}?text=${msg}`;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/65 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="relative w-full max-w-md bg-[#FAF8F5] h-full shadow-2xl flex flex-col border-l border-[#E5DDD3]"
          >
            {/* Header */}
            <div className="bg-[#231914] text-white px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#DDA356]" />
                <h3 className="font-display text-2xl font-bold">
                  {step === "cart" && "Your Order Cart"}
                  {step === "checkout" && "Checkout & Payment"}
                  {step === "receipt" && "Order Confirmed"}
                </h3>
              </div>
              <button
                onClick={handleClose}
                aria-label="Close cart"
                className="p-1.5 rounded-full text-white/75 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-5">
              {step === "cart" && (
                <>
                  {cart.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center py-16">
                      <div className="w-16 h-16 rounded-full bg-[#F2EDE6] flex items-center justify-center text-[#C88A3B] mb-4">
                        <ShoppingBag className="w-8 h-8" />
                      </div>
                      <h4 className="font-display text-2xl font-bold text-[#1C140F] mb-1">
                        Your cart is empty
                      </h4>
                      <p className="text-sm text-[#66564A] max-w-xs mb-6">
                        Explore our coffees, cappuccinos, frappuccinos, lattes, milk shakes, and
                        refreshing coolers.
                      </p>
                      <button
                        onClick={handleClose}
                        className="px-5 py-2.5 rounded-full bg-[#231914] text-white text-sm font-semibold hover:bg-[#C88A3B] transition-colors cursor-pointer"
                      >
                        Browse Menu
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3.5">
                      {cart.map((item) => (
                        <div
                          key={item.id}
                          className="bg-white rounded-xl border border-[#EAE1D6] p-3.5 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0 flex-1">
                            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#C88A3B]">
                              {item.category}
                            </span>
                            <h4 className="font-semibold text-sm text-[#1C140F] truncate">
                              {item.name}
                            </h4>
                            <p className="text-xs text-[#66564A] mt-0.5">
                              ₹{item.price} × {item.quantity} ={" "}
                              <strong className="text-[#1C140F]">
                                ₹{item.price * item.quantity}
                              </strong>
                            </p>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <div className="flex items-center gap-1 bg-[#F5EFE6] rounded-lg p-1">
                              <button
                                onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                                className="w-6 h-6 rounded bg-white text-[#1C140F] flex items-center justify-center hover:bg-[#231914] hover:text-white transition-colors cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-5 text-center text-xs font-bold">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                                className="w-6 h-6 rounded bg-[#C88A3B] text-white flex items-center justify-center hover:bg-[#A9712A] transition-colors cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <button
                              onClick={() => onRemoveItem(item.id)}
                              aria-label="Remove item"
                              className="p-1.5 text-[#9A8B7E] hover:text-red-600 transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}

              {step === "checkout" && (
                <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
                  <button
                    type="button"
                    onClick={() => setStep("cart")}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8A5A22] hover:underline cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Back to Cart
                  </button>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4D42] mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={customer.name}
                      onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                      placeholder="Enter your name"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#DED4C8] text-sm focus:outline-none focus:border-[#C88A3B]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4D42] mb-1">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={customer.phone}
                      onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                      placeholder="10-digit mobile number"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#DED4C8] text-sm focus:outline-none focus:border-[#C88A3B]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4D42] mb-1">
                      Order Preference *
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {["Dine-in", "Takeaway", "Delivery"].map((type) => (
                        <button
                          type="button"
                          key={type}
                          onClick={() => setCustomer({ ...customer, orderType: type })}
                          className={`py-2 px-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                            customer.orderType === type
                              ? "bg-[#231914] text-white border-[#231914]"
                              : "bg-white text-[#5C4D42] border-[#DED4C8]"
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4D42] mb-1">
                      {customer.orderType === "Delivery"
                        ? "Kolkata Delivery Address *"
                        : customer.orderType === "Dine-in"
                        ? "Table Number or Arrival Time"
                        : "Pickup Time Note"}
                    </label>
                    <input
                      type="text"
                      required={customer.orderType === "Delivery"}
                      value={customer.addressOrTable}
                      onChange={(e) =>
                        setCustomer({ ...customer, addressOrTable: e.target.value })
                      }
                      placeholder={
                        customer.orderType === "Delivery"
                          ? "Street, Landmark, Kolkata PIN"
                          : "e.g. Table 4 or Arriving in 15 mins"
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#DED4C8] text-sm focus:outline-none focus:border-[#C88A3B]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4D42] mb-1.5">
                      Payment Method *
                    </label>
                    <div className="space-y-2">
                      {[
                        { label: "UPI / QR (GPay, PhonePe, Paytm)", icon: Smartphone },
                        { label: "Credit / Debit Card", icon: CreditCard },
                        { label: "Pay at Cafe / Cash on Delivery", icon: Wallet },
                      ].map(({ label, icon: Icon }) => (
                        <label
                          key={label}
                          className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                            customer.paymentMethod === label
                              ? "border-[#C88A3B] bg-[#C88A3B]/10"
                              : "border-[#DED4C8] bg-white"
                          }`}
                        >
                          <input
                            type="radio"
                            name="paymentMethod"
                            checked={customer.paymentMethod === label}
                            onChange={() => setCustomer({ ...customer, paymentMethod: label })}
                            className="accent-[#C88A3B]"
                          />
                          <Icon className="w-4 h-4 text-[#C88A3B]" />
                          <span className="text-xs font-medium text-[#1C140F]">{label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </form>
              )}

              {step === "receipt" && receipt && (
                <div className="text-center py-4 space-y-5">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-[#C88A3B]">
                      Order Receipt • {receipt.id}
                    </span>
                    <h4 className="font-display text-3xl font-bold text-[#1C140F] mt-1">
                      Thank You, {receipt.customer.name}!
                    </h4>
                    <p className="text-xs text-[#66564A] mt-1">
                      Your order is confirmed for {receipt.customer.orderType}.
                    </p>
                  </div>

                  <div className="bg-white rounded-xl border border-[#E5DDD3] p-4 text-left space-y-2 text-xs">
                    {receipt.items.map((item) => (
                      <div key={item.id} className="flex justify-between text-[#5C4D42]">
                        <span>
                          {item.name} × {item.quantity}
                        </span>
                        <span className="font-semibold text-[#1C140F]">
                          ₹{item.price * item.quantity}
                        </span>
                      </div>
                    ))}
                    <div className="border-t border-[#F0EAE1] pt-2 flex justify-between text-[#66564A]">
                      <span>GST (5%)</span>
                      <span>₹{receipt.gst}</span>
                    </div>
                    <div className="border-t border-[#E5DDD3] pt-2 flex justify-between text-sm font-bold text-[#1C140F]">
                      <span>Total Amount</span>
                      <span className="text-[#A9712A]">₹{receipt.totalAmount}</span>
                    </div>
                  </div>

                  <a
                    href={buildOrderWhatsAppLink(receipt)}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send Order to Cafe WhatsApp</span>
                  </a>

                  <button
                    onClick={handleClose}
                    className="text-xs font-semibold text-[#8C7A6B] hover:text-[#1C140F] underline cursor-pointer"
                  >
                    Continue Browsing
                  </button>
                </div>
              )}
            </div>

            {/* Footer Totals & Buy Now Button */}
            {cart.length > 0 && step !== "receipt" && (
              <div className="bg-white border-t border-[#E5DDD3] p-5 space-y-3">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#66564A]">
                    <span>Subtotal</span>
                    <span>₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-[#66564A]">
                    <span>GST (5%)</span>
                    <span>₹{gst}</span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-[#1C140F] pt-2 border-t border-[#F0EAE1]">
                    <span>Total Amount</span>
                    <span className="text-lg text-[#A9712A]">₹{totalAmount}</span>
                  </div>
                </div>

                {step === "cart" ? (
                  <button
                    onClick={() => setStep("checkout")}
                    className="w-full py-3.5 rounded-xl bg-[#C88A3B] hover:bg-[#b5792e] text-white font-semibold text-sm shadow-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>Buy Now • ₹{totalAmount}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <>
                    {errorMsg && (
                      <p className="text-xs font-medium text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                        {errorMsg}
                      </p>
                    )}

                    <button
                      type="submit"
                      form="checkout-form"
                      disabled={submitting}
                      className="w-full py-3.5 rounded-xl bg-[#231914] hover:bg-[#C88A3B] disabled:opacity-60 text-white font-semibold text-sm shadow-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Placing Order...</span>
                        </>
                      ) : (
                        <>
                          <span>Complete Purchase • ₹{totalAmount}</span>
                          <CheckCircle2 className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </>
                )}
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
