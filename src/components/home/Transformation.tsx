"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ReactCompareSlider, ReactCompareSliderImage } from "react-compare-slider";
import Link from "next/link";

export default function Transformation() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="py-0 bg-[var(--color-brand-primary)] overflow-hidden relative">
      <div className="flex flex-col lg:flex-row min-h-[70vh]">
        
        {/* Left Content Area */}
        <div className="w-full lg:w-[50%] flex flex-col justify-center px-6 lg:px-24 py-24 lg:py-0 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="font-sans text-[var(--color-brand-secondary)] uppercase tracking-[0.2em] text-[10px] md:text-xs mb-4 font-medium leading-relaxed">
              Real Transformations <br/> Real Confidence
            </p>
            <h2 className="font-serif text-[4rem] lg:text-[5.5rem] text-[var(--color-brand-text)] mb-8 leading-[0.9] tracking-tight">
              From Beautiful <br/>
              <span className="font-script text-[var(--color-brand-secondary)] text-6xl lg:text-7xl">to</span> <br />
              <span className="italic font-light">Unforgettable</span>
            </h2>
            <p className="font-sans text-sm md:text-base text-[var(--color-brand-text)]/70 leading-relaxed mb-12 max-w-md">
              Every transformation is more than makeup; it's a celebration of you. We enhance your natural features to reveal your most confident self.
            </p>
            
            <Link 
              href="/portfolio" 
              className="inline-block bg-white border border-[var(--color-brand-text)]/10 text-[var(--color-brand-text)] px-8 py-3 text-[10px] uppercase tracking-[0.2em] font-medium hover:border-[var(--color-brand-secondary)] transition-colors shadow-sm"
              data-cursor="hover"
            >
              See More Transformations
            </Link>
          </motion.div>
        </div>

        {/* Right Slider Area */}
        <div 
          className="w-full lg:w-[50%] relative min-h-[60vh] lg:min-h-[80vh] bg-[var(--color-brand-text)] lg:rounded-tl-[200px] overflow-hidden" 
          data-cursor="drag" 
          data-cursor-text="DRAG"
          data-lenis-prevent="true"
          style={{ touchAction: 'pan-y' }}
          onTouchStart={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
        >
          {mounted && (
            <ReactCompareSlider
              itemOne={
                <ReactCompareSliderImage 
                  src="/images/before-makeup.png" 
                  alt="Before Makeup" 
                  className="object-cover object-center w-full h-full"
                />
              }
              itemTwo={
                <ReactCompareSliderImage 
                  src="/images/after-makeup.png" 
                  alt="After Makeup" 
                  className="object-cover object-center w-full h-full"
                />
              }
              className="w-full h-full absolute inset-0"
              handle={
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg border border-[var(--color-brand-secondary)]/20 text-[var(--color-brand-secondary)] cursor-grab active:cursor-grabbing">
                  <span className="text-xs tracking-widest font-sans flex items-center gap-1">
                    &lt; &gt;
                  </span>
                </div>
              }
            />
          )}
          
          <div className="absolute top-1/2 -translate-y-1/2 right-10 pointer-events-none">
            <span className="font-sans text-[9px] uppercase tracking-widest text-white/80 block text-right mb-1">After</span>
            <span className="font-serif text-2xl text-white block text-right">Bridal Queen</span>
          </div>
        </div>

      </div>
    </section>
  );
}
