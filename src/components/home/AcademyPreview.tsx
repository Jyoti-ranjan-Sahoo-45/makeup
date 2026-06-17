"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export default function AcademyPreview() {
  return (
    <section className="py-20 md:py-32 bg-[var(--color-brand-text)] text-[var(--color-brand-primary)] overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-sans text-[var(--color-brand-secondary)] uppercase tracking-[0.2em] text-xs md:text-sm mb-6"
            >
              Master The Art
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="font-serif text-4xl md:text-5xl lg:text-6xl mb-8 leading-tight"
            >
              Glamwave <br />
              <span className="italic text-[var(--color-brand-secondary)]">Academy</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="font-sans text-sm md:text-base opacity-80 leading-relaxed mb-10 max-w-lg"
            >
              Transform your passion into a prestigious career. Join our exclusive professional makeup and hair styling courses to learn international techniques, premium product knowledge, and the secrets behind 5000+ successful bridal transformations.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              <Link 
                href="/academy" 
                className="inline-block border border-[var(--color-brand-secondary)] text-[var(--color-brand-secondary)] px-8 py-3 text-sm tracking-widest uppercase hover:bg-[var(--color-brand-secondary)] hover:text-white transition-colors duration-300 font-sans"
                data-cursor="hover"
              >
                Explore Courses
              </Link>
            </motion.div>
          </div>
          
          <div className="order-1 lg:order-2 relative h-[50vh] lg:h-[70vh] w-full" data-cursor="expand" data-cursor-text="LEARN">
            <Image 
              src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200&auto=format&fit=crop"
              alt="Glamwave Academy Training"
              fill
              className="object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
