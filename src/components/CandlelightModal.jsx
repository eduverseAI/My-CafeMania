import { useState } from "react";
import { X, CalendarHeart, CheckCircle2, MessageCircle, Mail, Sparkles, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { BUSINESS_INFO, CANDLELIGHT_PACKAGES } from "../data/cafeData";
import { supabase } from "../lib/supabase";

export default function CandlelightModal({ isOpen, onClose, onSubmitEnquiry }) {
  const [form, setForm] = useState({
    coupleNames: "",
    phone: "",
    email: "",
    date: "",
    timeSlot: "7:30 PM – 9:30 PM",
    packageId: CANDLELIGHT_PACKAGES[0].id,
    specialRequest: "",
  });
  const [submittedRecord, setSubmittedRecord] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const selectedPackage =
    CANDLELIGHT_PACKAGES.find((p) => p.id === form.packageId) || CANDLELIGHT_PACKAGES[0];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg("");

    const enquiryCode = `CND-${Date.now().toString().slice(-6)}`;
    const { error } = await supabase.from("candlelight_enquiries").insert([
      {
        enquiry_code: enquiryCode,
        couple_names: form.coupleNames.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        preferred_date: form.date,
        time_slot: form.timeSlot,
        package_id: selectedPackage.id,
        package_name: selectedPackage.name,
        package_price: selectedPackage.price,
        special_request: form.specialRequest.trim(),
        status: "Pending Confirmation",
      },
    ]);

    setSubmitting(false);

    if (error) {
      setErrorMsg("Could not save enquiry right now. Please check your details and try again.");
      return;
    }

    const record = {
      id: enquiryCode,
      ...form,
      packageName: selectedPackage.name,
      packagePrice: selectedPackage.price,
      createdAt: new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }),
      status: "Pending Confirmation",
    };
    onSubmitEnquiry(record);
    setSubmittedRecord(record);
  };

  const resetAndClose = () => {
    setSubmittedRecord(null);
    onClose();
  };

  const buildWhatsAppLink = (rec) => {
    const text = `Hello My CafeMania! I would like to book a Candle Night Dinner table.%0A*Enquiry ID:* ${rec.id}%0A*Couple Name:* ${rec.coupleNames}%0A*Phone:* ${rec.phone}%0A*Date:* ${rec.date}%0A*Slot:* ${rec.timeSlot}%0A*Package:* ${rec.packageName} (${rec.packagePrice})%0A*Notes:* ${rec.specialRequest || "None"}`;
    return `https://wa.me/${BUSINESS_INFO.whatsapp}?text=${text}`;
  };

  const buildEmailLink = (rec) => {
    const subject = encodeURIComponent(`Candle Night Dinner Enquiry (${rec.id}) - ${rec.coupleNames}`);
    const body = encodeURIComponent(
      `Hello My CafeMania Team,\n\nI would like to pre-book a Candle Night Dinner table.\n\nEnquiry ID: ${rec.id}\nCouple Name: ${rec.coupleNames}\nPhone: ${rec.phone}\nEmail: ${rec.email}\nPreferred Date: ${rec.date}\nTime Slot: ${rec.timeSlot}\nPackage: ${rec.packageName} (${rec.packagePrice})\nSpecial Requests: ${rec.specialRequest || "None"}\n\nLooking forward to your confirmation!`
    );
    return `mailto:${BUSINESS_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.25 }}
            className="relative w-full max-w-xl bg-[#FAF8F5] rounded-2xl shadow-2xl border border-[#E5DDD3] overflow-hidden max-h-[92vh] flex flex-col"
          >
            {/* Header */}
            <div className="bg-[#231914] text-white px-6 py-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#C88A3B]/20 border border-[#C88A3B]/50 flex items-center justify-center text-[#DDA356]">
                  <CalendarHeart className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold leading-tight">
                    Candle Night Dinner Enquiry
                  </h3>
                  <p className="text-xs text-white/70">
                    Pre-book your romantic couple table at My CafeMania, Kolkata
                  </p>
                </div>
              </div>
              <button
                onClick={resetAndClose}
                aria-label="Close modal"
                className="p-1.5 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 overflow-y-auto">
              {!submittedRecord ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4D42] mb-1.5">
                      Couple / Guest Names *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.coupleNames}
                      onChange={(e) => setForm({ ...form, coupleNames: e.target.value })}
                      placeholder="e.g. Aarav & Diya"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#DED4C8] text-sm focus:outline-none focus:border-[#C88A3B]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4D42] mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="10-digit mobile number"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#DED4C8] text-sm focus:outline-none focus:border-[#C88A3B]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4D42] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#DED4C8] text-sm focus:outline-none focus:border-[#C88A3B]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4D42] mb-1.5">
                        Preferred Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#DED4C8] text-sm focus:outline-none focus:border-[#C88A3B]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4D42] mb-1.5">
                        Evening Time Slot *
                      </label>
                      <select
                        value={form.timeSlot}
                        onChange={(e) => setForm({ ...form, timeSlot: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#DED4C8] text-sm focus:outline-none focus:border-[#C88A3B]"
                      >
                        <option>6:30 PM – 8:30 PM</option>
                        <option>7:30 PM – 9:30 PM</option>
                        <option>9:00 PM – 11:00 PM</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4D42] mb-1.5">
                      Select Candlelight Package *
                    </label>
                    <div className="space-y-2">
                      {CANDLELIGHT_PACKAGES.map((pkg) => (
                        <label
                          key={pkg.id}
                          className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                            form.packageId === pkg.id
                              ? "border-[#C88A3B] bg-[#C88A3B]/10"
                              : "border-[#DED4C8] bg-white hover:border-[#C88A3B]/50"
                          }`}
                        >
                          <input
                            type="radio"
                            name="packageId"
                            checked={form.packageId === pkg.id}
                            onChange={() => setForm({ ...form, packageId: pkg.id })}
                            className="mt-1 accent-[#C88A3B]"
                          />
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <span className="font-semibold text-sm text-[#1C140F]">
                                {pkg.name}
                              </span>
                              <span className="text-xs font-bold text-[#A9712A]">
                                {pkg.price}
                              </span>
                            </div>
                            <p className="text-xs text-[#66564A] mt-0.5">{pkg.includes}</p>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4D42] mb-1.5">
                      Special Requests (Cake, Bouquet, Music, Dietary)
                    </label>
                    <textarea
                      rows={2}
                      value={form.specialRequest}
                      onChange={(e) => setForm({ ...form, specialRequest: e.target.value })}
                      placeholder="Any surprise arrangements or preferences..."
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#DED4C8] text-sm focus:outline-none focus:border-[#C88A3B]"
                    />
                  </div>

                  {errorMsg && (
                    <p className="text-xs font-medium text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3 rounded-xl bg-[#C88A3B] hover:bg-[#b5792e] disabled:opacity-60 text-white font-semibold text-sm shadow-md transition-colors cursor-pointer flex items-center justify-center gap-2"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Saving Enquiry...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        <span>Submit Candlelight Enquiry</span>
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <div className="text-center py-4 space-y-5">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-[#C88A3B]">
                      Enquiry Saved • {submittedRecord.id}
                    </span>
                    <h4 className="font-display text-3xl font-bold text-[#1C140F] mt-1">
                      Thank You, {submittedRecord.coupleNames}!
                    </h4>
                    <p className="text-sm text-[#5C4D42] mt-2 max-w-md mx-auto">
                      Your candlelight dinner enquiry for{" "}
                      <strong>{submittedRecord.date}</strong> ({submittedRecord.timeSlot}) is
                      recorded in our system. Send it directly via WhatsApp or Email for instant
                      table confirmation:
                    </p>
                  </div>

                  <div className="bg-white rounded-xl border border-[#E5DDD3] p-4 text-left text-xs space-y-1.5 text-[#5C4D42]">
                    <p>
                      <strong className="text-[#1C140F]">Package:</strong>{" "}
                      {submittedRecord.packageName} ({submittedRecord.packagePrice})
                    </p>
                    <p>
                      <strong className="text-[#1C140F]">Contact:</strong> {submittedRecord.phone} •{" "}
                      {submittedRecord.email}
                    </p>
                    {submittedRecord.specialRequest && (
                      <p>
                        <strong className="text-[#1C140F]">Notes:</strong>{" "}
                        {submittedRecord.specialRequest}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <a
                      href={buildWhatsAppLink(submittedRecord)}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Confirm on WhatsApp</span>
                    </a>
                    <a
                      href={buildEmailLink(submittedRecord)}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-[#231914] hover:bg-[#382921] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Send via Email</span>
                    </a>
                  </div>

                  <button
                    onClick={resetAndClose}
                    className="text-xs font-semibold text-[#8C7A6B] hover:text-[#1C140F] underline cursor-pointer"
                  >
                    Done &amp; Return to Site
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
