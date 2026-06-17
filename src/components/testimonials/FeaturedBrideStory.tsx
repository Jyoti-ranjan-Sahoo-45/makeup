"use client";

import { motion } from "framer-motion";
import LuxuryImage from "@/components/ui/LuxuryImage";

export default function FeaturedBrideStory() {
  return (
    <section className="py-24 md:py-32 bg-inner-luxury overflow-hidden">
      <div className="container mx-auto px-6 max-w-[1400px]">
        
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Left: Image */}
          <div className="w-full lg:w-5/12 relative aspect-[3/4] max-w-[500px] mx-auto">
            <LuxuryImage 
              src="/images/bridal-red.png" 
              alt="Featured Bride" 
              className="w-full h-full rounded-sm"
              overlayText="VIEW WEDDING FILM"
            />
          </div>

          {/* Right: Story & Large Quote */}
          <div className="w-full lg:w-7/12 flex flex-col justify-center">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-sans text-[var(--color-brand-secondary)] uppercase tracking-[0.3em] text-[10px] mb-8"
            >
              Featured Love Story
            </motion.p>

            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-serif text-4xl md:text-5xl lg:text-6xl text-[var(--color-brand-text)] leading-[1.2] mb-12"
            >
              "She didn't just create my makeup. She created my bridal identity."
            </motion.h2>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-6"
            >
               <div className="w-16 h-[1px] bg-[var(--color-brand-text)]/20" />
               <div>
                 <p className="font-serif text-2xl text-[var(--color-brand-text)]">Aanya & Rohan</p>
                 <p className="font-sans text-[9px] uppercase tracking-widest text-[var(--color-brand-secondary)] mt-1">Udaipur Palace Wedding</p>
               </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
