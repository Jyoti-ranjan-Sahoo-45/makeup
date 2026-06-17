"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { testimonialsData } from "@/data/testimonials";
import { Star } from "lucide-react";
import Link from "next/link";

export default function Testimonials() {
  const logos = [
    { name: "VOGUE" },
    { name: "BRIDES" },
    { name: "WEDDINGS" },
    { name: "FEMINA" },
  ];

  const awards = [
    { title: "BEST BRIDAL MAKEUP ARTIST", year: "2023" },
    { title: "GLOBAL BEAUTY EXCELLENCE AWARD", year: "2022" },
    { title: "TOP 10 BRIDAL ARTISTS IN INDIA", year: "2023" },
  ];

  return (
    <section className="py-24 bg-[#FAFAF7] overflow-hidden border-t border-[var(--color-brand-text)]/5">
      <div className="container mx-auto px-6 max-w-[1400px]">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Left Column: Testimonials */}
          <div className="w-full lg:w-1/2">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-sans text-[var(--color-brand-secondary)] uppercase tracking-[0.2em] text-[9px] mb-2 font-medium"
            >
              Love Stories
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-serif text-[1.75rem] text-[var(--color-brand-text)] mb-8"
            >
              What My Brides Say
            </motion.h2>

            <div className="flex flex-col gap-6">
              {testimonialsData.slice(0, 3).map((testimonial, idx) => (
                <motion.div 
                  key={testimonial.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.6 }}
                  className="bg-white p-6 border border-[var(--color-brand-text)]/5 flex gap-6 items-center shadow-sm"
                >
                  <div className="relative w-16 h-16 rounded-full overflow-hidden shrink-0 border border-[var(--color-brand-secondary)]/30">
                    <Image src={testimonial.image} alt={testimonial.brideName} fill className="object-cover" />
                  </div>
                  <div>
                    <p className="font-serif text-sm text-[var(--color-brand-text)] italic mb-2 leading-relaxed">
                      "{testimonial.review.length > 80 ? testimonial.review.substring(0, 80) + '...' : testimonial.review}"
                    </p>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-sans text-[9px] uppercase tracking-widest text-[var(--color-brand-text)] font-semibold mb-0.5">
                          {testimonial.brideName}
                        </p>
                        <p className="font-sans text-[8px] uppercase tracking-widest text-[var(--color-brand-text)] opacity-50">
                          {testimonial.weddingDate}
                        </p>
                      </div>
                      <div className="flex gap-0.5 text-[var(--color-brand-secondary)]">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={10} fill="currentColor" strokeWidth={0} />
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mt-8"
            >
              <Link href="/testimonials" className="inline-block border border-[var(--color-brand-text)]/20 px-6 py-2 text-[9px] uppercase tracking-widest font-sans font-medium text-[var(--color-brand-text)] hover:bg-[var(--color-brand-secondary)] hover:text-white hover:border-[var(--color-brand-secondary)] transition-all">
                View More Love Stories
              </Link>
            </motion.div>
          </div>

          {/* Right Column: Featured In & Awards */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center">
            
            <div className="mb-20 text-center lg:text-left">
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="font-sans text-[var(--color-brand-secondary)] uppercase tracking-[0.2em] text-[9px] mb-8 font-medium"
              >
                As Featured In
              </motion.p>
              <div className="flex flex-wrap justify-center lg:justify-between items-center gap-10 lg:gap-8 opacity-60">
                {logos.map((logo, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <span className="font-serif text-2xl tracking-widest text-[var(--color-brand-text)] uppercase">
                      {logo.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="flex justify-center lg:justify-between items-start gap-6 pt-12 border-t border-[var(--color-brand-text)]/10">
              {awards.map((award, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 + 0.3 }}
                  className="flex flex-col items-center text-center w-1/3"
                >
                  {/* Mock Laurel Wreath Award Icon */}
                  <div className="w-16 h-16 border border-[var(--color-brand-text)] rounded-full mb-4 flex items-center justify-center">
                    <span className="font-serif text-[8px] uppercase">{award.year}</span>
                  </div>
                  <p className="font-sans text-[9px] font-bold uppercase tracking-widest text-[var(--color-brand-text)]">
                    {award.title}
                  </p>
                  <p className="font-sans text-[9px] uppercase text-[var(--color-brand-text)] opacity-60 mt-1">
                    {award.year}
                  </p>
                </motion.div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
