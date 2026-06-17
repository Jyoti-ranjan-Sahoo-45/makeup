"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { galleryData } from "@/data/gallery";
import { X } from "lucide-react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const categories = ["All", "Bridal", "Pastel", "South Indian", "Reception", "Academy"];

export default function SignatureLooks() {
  const [activeCategory, setActiveCategory] = useState("All");
  
  const containerRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  const filteredGallery = (activeCategory === "All" 
    ? galleryData 
    : galleryData.filter(item => item.category === activeCategory)).slice(0, 6);

  useGSAP(() => {
    gsap.fromTo(
      headerRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="py-32 bg-[var(--color-brand-primary)] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div ref={headerRef} className="flex flex-col items-center text-center mb-16">
          <span className="font-sans text-[var(--color-brand-secondary)] uppercase tracking-[0.3em] text-[10px] md:text-xs mb-6">
            The Lookbook
          </span>
          <h2 className="font-serif text-[4rem] lg:text-[6rem] text-[var(--color-brand-text)] mb-6 leading-[0.9] tracking-tight">
            Signature <br/> <span className="italic font-light text-[var(--color-brand-secondary)]">Aesthetics</span>
          </h2>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-6 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`font-sans text-[10px] uppercase tracking-[0.2em] transition-all duration-300 pb-2 border-b ${
                activeCategory === cat 
                  ? "border-[var(--color-brand-secondary)] text-[var(--color-brand-text)]" 
                  : "border-transparent text-[var(--color-brand-text)]/50 hover:text-[var(--color-brand-text)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div layout className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          <AnimatePresence mode="wait">
            {filteredGallery.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                key={item.id}
                className="relative group cursor-pointer break-inside-avoid overflow-hidden rounded-md"
              >
                <Link href={`/portfolio/${item.slug}`} className="block w-full h-full">
                  <div className="relative w-full aspect-square md:aspect-[4/5]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                    />
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                      <span className="font-sans text-[9px] uppercase tracking-widest text-[var(--color-brand-secondary)] mb-2">
                        {item.category}
                      </span>
                      <h3 className="font-serif text-2xl text-white">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* View All CTA */}
      <div className="flex justify-center mt-20">
        <Link 
          href="/portfolio"
          className="group inline-flex items-center gap-4 bg-transparent border border-[var(--color-brand-text)]/20 text-[var(--color-brand-text)] px-8 py-4 font-sans text-[10px] uppercase tracking-widest hover:bg-[var(--color-brand-text)] hover:text-white transition-all duration-500 relative overflow-hidden"
        >
          <span className="relative z-10">View Complete Lookbook</span>
          <div className="absolute inset-0 bg-[var(--color-brand-text)] -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" />
        </Link>
      </div>
    </section>
  );
}
