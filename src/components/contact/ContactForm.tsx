"use client";

import { motion } from "framer-motion";
import { ArrowRight, MapPin, Phone, Mail } from "lucide-react";

export default function ContactForm() {
  return (
    <section className="py-24 md:py-32 bg-inner-luxury">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Left: Contact Info */}
          <div className="flex flex-col justify-center">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-sans text-[var(--color-brand-secondary)] uppercase tracking-[0.3em] text-[10px] mb-4"
            >
              Get In Touch
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-serif text-3xl md:text-5xl text-[var(--color-brand-text)] mb-8"
            >
              The Studio
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="font-sans text-sm leading-relaxed text-[var(--color-brand-text)]/70 mb-12"
            >
              Whether you're inquiring about bridal availability, academy enrollment, or press opportunities, we look forward to hearing from you.
            </motion.p>

            <div className="space-y-8">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="flex items-start gap-6"
              >
                <MapPin className="text-[var(--color-brand-secondary)] mt-1 shrink-0" size={20} strokeWidth={1} />
                <div>
                  <h4 className="font-sans text-[10px] uppercase tracking-widest text-[var(--color-brand-text)] mb-2">Location</h4>
                  <p className="font-sans text-sm text-[var(--color-brand-text)]/70 leading-relaxed">
                    123 Luxury Avenue, Upper Level<br />
                    Mumbai, Maharashtra 400001
                  </p>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="flex items-start gap-6"
              >
                <Phone className="text-[var(--color-brand-secondary)] mt-1 shrink-0" size={20} strokeWidth={1} />
                <div>
                  <h4 className="font-sans text-[10px] uppercase tracking-widest text-[var(--color-brand-text)] mb-2">Concierge</h4>
                  <p className="font-sans text-sm text-[var(--color-brand-text)]/70">+91 98765 43210</p>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="flex items-start gap-6"
              >
                <Mail className="text-[var(--color-brand-secondary)] mt-1 shrink-0" size={20} strokeWidth={1} />
                <div>
                  <h4 className="font-sans text-[10px] uppercase tracking-widest text-[var(--color-brand-text)] mb-2">General Inquiries</h4>
                  <p className="font-sans text-sm text-[var(--color-brand-text)]/70">hello@glamwave.com</p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right: Simple Form */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-white p-8 md:p-12 shadow-sm border border-[var(--color-brand-text)]/5"
          >
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="font-sans text-[10px] uppercase tracking-widest text-[var(--color-brand-text)]/70 block mb-2">Name</label>
                <input required type="text" className="w-full bg-transparent border-b border-[var(--color-brand-text)]/20 py-3 text-sm focus:outline-none focus:border-[var(--color-brand-secondary)] transition-colors" />
              </div>
              <div>
                <label className="font-sans text-[10px] uppercase tracking-widest text-[var(--color-brand-text)]/70 block mb-2">Email</label>
                <input required type="email" className="w-full bg-transparent border-b border-[var(--color-brand-text)]/20 py-3 text-sm focus:outline-none focus:border-[var(--color-brand-secondary)] transition-colors" />
              </div>
              <div>
                <label className="font-sans text-[10px] uppercase tracking-widest text-[var(--color-brand-text)]/70 block mb-2">Subject</label>
                <select className="w-full bg-transparent border-b border-[var(--color-brand-text)]/20 py-3 text-sm focus:outline-none focus:border-[var(--color-brand-secondary)] transition-colors">
                  <option>Bridal Availability</option>
                  <option>Academy Enrollment</option>
                  <option>Press / Media</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="font-sans text-[10px] uppercase tracking-widest text-[var(--color-brand-text)]/70 block mb-2">Message</label>
                <textarea rows={4} className="w-full bg-transparent border-b border-[var(--color-brand-text)]/20 py-3 text-sm focus:outline-none focus:border-[var(--color-brand-secondary)] transition-colors resize-none"></textarea>
              </div>
              <button
                type="submit"
                className="group inline-flex items-center gap-4 bg-[var(--color-brand-text)] text-white px-8 py-4 font-sans text-[10px] uppercase tracking-widest hover:bg-[var(--color-brand-secondary)] transition-colors relative overflow-hidden w-full justify-center"
              >
                <span className="relative z-10">Send Message</span>
                <ArrowRight size={14} className="relative z-10 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[sweep_1s_ease-in-out]" />
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
