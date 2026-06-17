"use client";

import { motion } from "framer-motion";
import { servicesData } from "@/data/services";
import LuxuryImage from "@/components/ui/LuxuryImage";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

export default function LuxuryCatalogue() {
  return (
    <section className="py-24 md:py-32 bg-inner-luxury overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl">
        
        <div className="text-center mb-24">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-sans text-[var(--color-brand-secondary)] uppercase tracking-[0.3em] text-[10px] mb-4"
          >
            The Collection
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl text-[var(--color-brand-text)]"
          >
            Curated Experiences
          </motion.h2>
        </div>

        <div className="space-y-32">
          {servicesData.map((service, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div key={service.id} className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 md:gap-20 items-center`}>
                
                {/* Image Section */}
                <motion.div 
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="w-full md:w-1/2"
                >
                  <div className="aspect-[3/4] w-full">
                    <LuxuryImage 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-full rounded-sm"
                      overlayText="RESERVE THIS LOOK"
                    />
                  </div>
                </motion.div>

                {/* Content Section */}
                <motion.div 
                  initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                  className="w-full md:w-1/2 flex flex-col justify-center"
                >
                  <div className="mb-6 flex items-center gap-4">
                     <span className="font-serif text-5xl text-[var(--color-brand-secondary)]/20 font-bold">0{idx + 1}</span>
                     <h3 className="font-serif text-3xl md:text-4xl text-[var(--color-brand-text)]">{service.title}</h3>
                  </div>
                  
                  <p className="font-sans text-sm leading-relaxed text-[var(--color-brand-text)]/70 mb-8">
                    {service.description}
                  </p>

                  <div className="mb-8 p-6 border border-[var(--color-brand-text)]/5 bg-white">
                    <p className="font-sans text-[10px] uppercase tracking-widest text-[var(--color-brand-secondary)] mb-4">Includes:</p>
                    <ul className="space-y-3">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <Check size={14} className="text-[var(--color-brand-secondary)] shrink-0 mt-0.5" />
                          <span className="font-sans text-xs text-[var(--color-brand-text)]/80">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-8 mb-10">
                    <div>
                      <p className="font-sans text-[9px] uppercase tracking-widest text-[var(--color-brand-text)]/50 mb-1">Investment</p>
                      <p className="font-serif text-xl text-[var(--color-brand-text)]">{service.priceRange}</p>
                    </div>
                    <div>
                      <p className="font-sans text-[9px] uppercase tracking-widest text-[var(--color-brand-text)]/50 mb-1">Duration</p>
                      <p className="font-serif text-xl text-[var(--color-brand-text)]">{service.duration}</p>
                    </div>
                  </div>

                  <Link 
                    href="/book"
                    className="group inline-flex items-center gap-4 bg-[var(--color-brand-text)] text-white px-8 py-4 font-sans text-[10px] uppercase tracking-widest hover:bg-[var(--color-brand-secondary)] transition-colors self-start relative overflow-hidden"
                  >
                    <span className="relative z-10">Inquire Availability</span>
                    <ArrowRight size={14} className="relative z-10 group-hover:translate-x-1 transition-transform" />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[sweep_1s_ease-in-out]" />
                  </Link>

                </motion.div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
