"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

export default function BrandStory() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  return (
    <section ref={containerRef} className="py-20 md:py-32 bg-[var(--color-brand-primary)] overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Image Column */}
          <div className="relative h-[60vh] md:h-[80vh] w-full overflow-hidden" data-cursor="expand" data-cursor-text="DISCOVER">
            <motion.div style={{ y: imageY }} className="absolute inset-0 h-[120%] -top-[10%] w-full">
              <Image 
                src="/images/brand-vision.png"
                alt="Glamwave Lead Makeup Artist"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </motion.div>
            {/* Elegant Border Overlay */}
            <div className="absolute inset-4 border border-[var(--color-brand-primary)]/50 pointer-events-none" />
          </div>

          {/* Text Column */}
          <div className="flex flex-col justify-center">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-sans text-[var(--color-brand-secondary)] uppercase tracking-[0.2em] text-xs md:text-sm mb-6"
            >
              The Artist Behind The Vision
            </motion.p>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-serif text-4xl md:text-5xl text-[var(--color-brand-text)] mb-8"
            >
              A Story Behind Every Bride
            </motion.h2>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-6 font-sans text-sm md:text-base text-[var(--color-brand-text)] opacity-80 leading-relaxed"
            >
              <p>
                With over a decade of experience in the luxury beauty industry, Glamwave was founded on a singular principle: every bride deserves to feel like a masterpiece on her wedding day.
              </p>
              <p>
                Having transformed over 5,000 brides across the globe, our team brings international expertise, premium products, and an impeccable eye for detail to ensure your look is not just beautiful, but truly unforgettable.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="grid grid-cols-2 gap-8 mt-12 pt-12 border-t border-[var(--color-brand-secondary)]/20"
            >
              <div>
                <p className="font-serif text-3xl md:text-4xl text-[var(--color-brand-secondary)] mb-2">5000+</p>
                <p className="font-sans text-xs uppercase tracking-widest text-[var(--color-brand-text)] opacity-70">Brides Transformed</p>
              </div>
              <div>
                <p className="font-serif text-3xl md:text-4xl text-[var(--color-brand-secondary)] mb-2">15+</p>
                <p className="font-sans text-xs uppercase tracking-widest text-[var(--color-brand-text)] opacity-70">Years Experience</p>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
