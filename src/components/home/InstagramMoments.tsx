"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { galleryData } from "@/data/gallery";

import { useState } from "react";

export default function InstagramMoments() {
  const igPosts = galleryData.slice(0, 6);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    const message = `Hello Glamwave Studio!%0A%0AI would like to inquire about a bridal booking.%0A%0A*Name:* ${data.name}%0A*Phone:* ${data.phone}%0A*Wedding Date:* ${data.date}%0A*Location:* ${data.location}%0A*Preferred Look:* ${data.look}%0A*Budget:* ${data.budget}%0A%0APlease let me know the next steps.`;
    window.open(`https://wa.me/916005277192?text=${message}`, '_blank');
  };

  return (
    <section className="py-24 bg-[var(--color-brand-primary)] overflow-hidden">
      <div className="container mx-auto px-6 max-w-[1400px]">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Left Column: Instagram Grid */}
          <div className="w-full lg:w-1/2">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-sans text-[var(--color-brand-secondary)] uppercase tracking-[0.2em] text-[9px] mb-2 font-medium"
            >
              Behind The Scenes
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-serif text-[1.75rem] text-[var(--color-brand-text)] mb-8"
            >
              Moments, Magic & Memories
            </motion.h2>

            <div className="grid grid-cols-3 gap-2">
              {igPosts.map((post, idx) => (
                <motion.div 
                  key={post.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.6 }}
                  className="relative aspect-square overflow-hidden group cursor-pointer"
                >
                  <Image src={post.image} alt="Instagram Post" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                    </svg>
                  </div>
                  {/* Mock Video Icon for some posts */}
                  {idx % 2 !== 0 && (
                    <div className="absolute top-2 right-2 text-white">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="23 7 16 12 23 17 23 7"></polygon><rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect></svg>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Booking Form */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center">
            <div className="text-center mb-8">
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="font-sans text-[var(--color-brand-secondary)] uppercase tracking-[0.2em] text-[9px] mb-2 font-medium"
              >
                Follow My Journey
              </motion.p>
              <motion.a 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                href="https://instagram.com/glamwavemakeover1"
                target="_blank"
                rel="noopener noreferrer"
                className="font-serif text-xl text-[var(--color-brand-text)] hover:text-[var(--color-brand-secondary)] transition-colors"
              >
                @glamwavemakeover1
              </motion.a>
            </div>

            <motion.form 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              onSubmit={handleSubmit}
              className="space-y-4"
              suppressHydrationWarning
            >
              <div className="grid grid-cols-2 gap-4">
                <input suppressHydrationWarning required name="name" type="text" placeholder="Full Name" className="w-full bg-white border border-[var(--color-brand-text)]/10 px-4 py-3 text-[11px] font-sans text-[var(--color-brand-text)] focus:outline-none focus:border-[var(--color-brand-secondary)] shadow-sm" />
                <input suppressHydrationWarning required name="phone" type="tel" placeholder="Phone Number" className="w-full bg-white border border-[var(--color-brand-text)]/10 px-4 py-3 text-[11px] font-sans text-[var(--color-brand-text)] focus:outline-none focus:border-[var(--color-brand-secondary)] shadow-sm" />
                
                <input suppressHydrationWarning required name="date" type="date" className="w-full bg-white border border-[var(--color-brand-text)]/10 px-4 py-3 text-[11px] font-sans text-[var(--color-brand-text)] focus:outline-none focus:border-[var(--color-brand-secondary)] shadow-sm" />
                <input suppressHydrationWarning required name="location" type="text" placeholder="Wedding Location" className="w-full bg-white border border-[var(--color-brand-text)]/10 px-4 py-3 text-[11px] font-sans text-[var(--color-brand-text)] focus:outline-none focus:border-[var(--color-brand-secondary)] shadow-sm" />
                
                <select suppressHydrationWarning required name="look" defaultValue="" className="w-full bg-white border border-[var(--color-brand-text)]/10 px-4 py-3 text-[11px] font-sans text-[var(--color-brand-text)] focus:outline-none focus:border-[var(--color-brand-secondary)] shadow-sm appearance-none">
                  <option value="" disabled>Preferred Look</option>
                  <option value="Bridal">Bridal</option>
                  <option value="Reception">Reception</option>
                  <option value="Party">Party</option>
                </select>

                <select suppressHydrationWarning required name="budget" defaultValue="" className="w-full bg-white border border-[var(--color-brand-text)]/10 px-4 py-3 text-[11px] font-sans text-[var(--color-brand-text)] focus:outline-none focus:border-[var(--color-brand-secondary)] shadow-sm appearance-none">
                  <option value="" disabled>Your Budget</option>
                  <option value="50k-80k">₹50,000 - ₹80,000</option>
                  <option value="80k-1.5L">₹80,000 - ₹1.5L</option>
                  <option value="1.5L+">₹1.5L+</option>
                </select>
              </div>

              <button suppressHydrationWarning type="submit" className="w-full bg-[#B49157] text-white py-4 font-sans text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-[var(--color-brand-text)] transition-colors mt-2 shadow-md">
                Check Availability
              </button>

              <div className="text-center mt-4">
                <a href="https://wa.me/916005277192" target="_blank" rel="noopener noreferrer" className="font-sans text-[10px] text-[var(--color-brand-text)] hover:text-[#25D366] transition-colors flex items-center justify-center gap-2">
                  <svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                  or WhatsApp us directly
                </a>
              </div>
            </motion.form>
          </div>

        </div>
      </div>
    </section>
  );
}
