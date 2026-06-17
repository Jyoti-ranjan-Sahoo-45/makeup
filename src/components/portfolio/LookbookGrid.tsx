"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { galleryData } from "@/data/gallery";
import LuxuryImage from "@/components/ui/LuxuryImage";
import Link from "next/link";

export default function LookbookGrid() {
  const [filter, setFilter] = useState("All");
  
  const categories = ["All", ...Array.from(new Set(galleryData.map(item => item.category)))];
  
  const filteredData = filter === "All" 
    ? galleryData 
    : galleryData.filter(item => item.category === filter);

  return (
    <section className="py-24 bg-inner-luxury overflow-hidden min-h-screen">
      <div className="container mx-auto px-6 max-w-[1400px]">
        
        {/* Featured Bride Hero (Top of Gallery) */}
        <div className="mb-24">
          <Link href={`/portfolio/${galleryData[0].slug}`} className="block group w-full relative h-[60vh] md:h-[70vh] overflow-hidden">
            <LuxuryImage 
              src={galleryData[0].image} 
              alt={galleryData[0].title}
              className="w-full h-full"
              overlayText="READ THE STORY"
            />
            <div className="absolute bottom-0 left-0 p-8 md:p-16 w-full bg-gradient-to-t from-black/80 to-transparent pointer-events-none">
              <p className="font-sans text-[var(--color-brand-secondary)] uppercase tracking-[0.3em] text-[10px] mb-2">
                Featured Look
              </p>
              <h2 className="font-serif text-3xl md:text-5xl text-white">
                {galleryData[0].title}
              </h2>
            </div>
          </Link>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-8 mb-16">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`font-sans text-[10px] uppercase tracking-[0.2em] transition-all duration-300 relative ${
                filter === category 
                  ? "text-[var(--color-brand-text)]" 
                  : "text-[var(--color-brand-text)]/40 hover:text-[var(--color-brand-text)]/80"
              }`}
            >
              {category}
              {filter === category && (
                <motion.div 
                  layoutId="activeFilter"
                  className="absolute -bottom-2 left-0 right-0 h-[1px] bg-[var(--color-brand-secondary)]"
                />
              )}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
          <AnimatePresence mode="wait">
            {filteredData.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <Link href={`/portfolio/${item.slug}`} className="block w-full group">
                  <div className="relative w-full aspect-square md:aspect-[3/4] overflow-hidden">
                    <LuxuryImage 
                      src={item.image} 
                      alt={item.title}
                      className="w-full h-full rounded-sm"
                      overlayText="VIEW STORY"
                    />
                  </div>
                  <div className="mt-4 mb-8">
                    <h3 className="font-serif text-xl text-[var(--color-brand-text)] group-hover:text-[var(--color-brand-secondary)] transition-colors">{item.title}</h3>
                    <p className="font-sans text-[9px] uppercase tracking-widest text-[var(--color-brand-secondary)] mt-1">{item.category}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
