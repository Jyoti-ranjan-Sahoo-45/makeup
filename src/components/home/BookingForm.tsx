"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar as CalendarIcon, CheckCircle2, AlertCircle, XCircle } from "lucide-react";

export default function BookingForm() {
  const [dateStatus, setDateStatus] = useState<"none" | "available" | "limited" | "booked">("none");
  const [selectedDate, setSelectedDate] = useState("");

  const checkAvailability = (date: string) => {
    setSelectedDate(date);
    if (!date) {
      setDateStatus("none");
      return;
    }
    // Mocking availability logic
    const day = new Date(date).getDate();
    if (day % 3 === 0) setDateStatus("booked");
    else if (day % 5 === 0) setDateStatus("limited");
    else setDateStatus("available");
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    
    // Format WhatsApp message
    const message = `Hello Glamwave Studio!%0A%0AI would like to inquire about a bridal booking.%0A%0A*Name:* ${data.name}%0A*Phone:* ${data.phone}%0A*Wedding Date:* ${data.date}%0A*Location:* ${data.location}%0A*Preferred Look:* ${data.look}%0A*Budget:* ${data.budget}%0A%0APlease let me know the next steps.`;
    
    window.open(`https://wa.me/916005277192?text=${message}`, '_blank');
  };

  return (
    <section className="py-20 md:py-32 bg-[var(--color-brand-primary)] overflow-hidden relative border-t border-[var(--color-brand-secondary)]/20">
      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        <div className="text-center mb-16">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-sans text-[var(--color-brand-secondary)] uppercase tracking-[0.2em] text-xs md:text-sm mb-4"
          >
            Reserve Your Date
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-serif text-4xl md:text-5xl text-[var(--color-brand-text)] mb-6"
          >
            Check Availability
          </motion.h2>
          <p className="font-sans text-sm text-[var(--color-brand-text)] opacity-70">
            Select your wedding date to see our real-time availability. 
            <br className="hidden md:block" />Our calendar fills up 6-8 months in advance.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white p-8 md:p-12 shadow-2xl border border-[var(--color-brand-text)]/5"
        >
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Name */}
              <div className="space-y-2">
                <label className="font-sans text-xs uppercase tracking-widest text-[var(--color-brand-text)] opacity-80">Full Name</label>
                <input required name="name" type="text" className="w-full bg-transparent border-b border-[var(--color-brand-text)]/20 py-3 text-[var(--color-brand-text)] font-sans focus:outline-none focus:border-[var(--color-brand-secondary)] transition-colors" placeholder="e.g. Ananya Sharma" />
              </div>
              
              {/* Phone */}
              <div className="space-y-2">
                <label className="font-sans text-xs uppercase tracking-widest text-[var(--color-brand-text)] opacity-80">Phone Number</label>
                <input required name="phone" type="tel" className="w-full bg-transparent border-b border-[var(--color-brand-text)]/20 py-3 text-[var(--color-brand-text)] font-sans focus:outline-none focus:border-[var(--color-brand-secondary)] transition-colors" placeholder="+91" />
              </div>

              {/* Date & Availability */}
              <div className="space-y-2 md:col-span-2">
                <label className="font-sans text-xs uppercase tracking-widest text-[var(--color-brand-text)] opacity-80">Wedding Date</label>
                <div className="relative">
                  <input 
                    required 
                    name="date" 
                    type="date" 
                    onChange={(e) => checkAvailability(e.target.value)}
                    className="w-full bg-transparent border-b border-[var(--color-brand-text)]/20 py-3 text-[var(--color-brand-text)] font-sans focus:outline-none focus:border-[var(--color-brand-secondary)] transition-colors" 
                  />
                  
                  {dateStatus !== "none" && (
                    <motion.div 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={`absolute right-0 top-1/2 -translate-y-1/2 flex items-center gap-2 text-xs uppercase tracking-widest font-sans px-3 py-1 rounded-full ${
                        dateStatus === "available" ? "bg-green-50 text-green-700 border border-green-200" :
                        dateStatus === "limited" ? "bg-orange-50 text-orange-700 border border-orange-200" :
                        "bg-red-50 text-red-700 border border-red-200"
                      }`}
                    >
                      {dateStatus === "available" && <CheckCircle2 size={14} />}
                      {dateStatus === "limited" && <AlertCircle size={14} />}
                      {dateStatus === "booked" && <XCircle size={14} />}
                      {dateStatus}
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Location */}
              <div className="space-y-2">
                <label className="font-sans text-xs uppercase tracking-widest text-[var(--color-brand-text)] opacity-80">Wedding Location/Venue</label>
                <input required name="location" type="text" className="w-full bg-transparent border-b border-[var(--color-brand-text)]/20 py-3 text-[var(--color-brand-text)] font-sans focus:outline-none focus:border-[var(--color-brand-secondary)] transition-colors" placeholder="City or Venue Name" />
              </div>

              {/* Look */}
              <div className="space-y-2">
                <label className="font-sans text-xs uppercase tracking-widest text-[var(--color-brand-text)] opacity-80">Preferred Look</label>
                <select required name="look" defaultValue="" className="w-full bg-transparent border-b border-[var(--color-brand-text)]/20 pb-2 text-sm focus:outline-none focus:border-[var(--color-brand-secondary)] transition-colors appearance-none text-[var(--color-brand-text)]/60">
                  <option value="" disabled>Select Look</option>
                  <option value="Traditional">Traditional Bridal</option>
                  <option value="Modern">Modern Bridal</option>
                  <option value="South Indian">South Indian Bridal</option>
                  <option value="Reception">Reception / Party</option>
                  <option value="Undecided">Undecided</option>
                </select>
              </div>

            </div>

            <button 
              type="submit" 
              className="w-full py-5 bg-[var(--color-brand-text)] text-[var(--color-brand-primary)] font-sans text-sm uppercase tracking-widest hover:bg-[var(--color-brand-secondary)] transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              data-cursor="hover"
              disabled={dateStatus === "booked"}
            >
              {dateStatus === "booked" ? "Date Not Available" : "Check Final Availability via WhatsApp"}
            </button>
            <p className="text-center font-sans text-[10px] text-[var(--color-brand-text)] opacity-50 uppercase tracking-widest mt-4">
              Your details are secure. We respect your privacy.
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
