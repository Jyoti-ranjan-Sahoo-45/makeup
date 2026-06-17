"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Philosophy() {
  const containerRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const signatureRef = useRef<HTMLImageElement>(null);

  useGSAP(() => {
    // Parallax on the image
    gsap.to(imageRef.current, {
      yPercent: 15,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      }
    });

    // Fade up text reveal
    gsap.fromTo(
      textRef.current?.children ? Array.from(textRef.current.children) : [],
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.15,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 80%",
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="py-32 bg-[var(--color-brand-primary)] overflow-hidden relative">
      {/* Background Floral SVGs */}
      <div className="absolute top-0 right-0 opacity-[0.03] pointer-events-none transform translate-x-1/3 -translate-y-1/4">
        <svg width="600" height="600" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M100 0C100 0 120 50 150 50C180 50 200 100 200 100C200 100 150 120 150 150C150 180 100 200 100 200C100 200 80 150 50 150C20 150 0 100 0 100C0 100 50 80 50 50C50 20 100 0 100 0Z" stroke="var(--color-brand-secondary)" strokeWidth="0.5"/>
          <path d="M100 20C100 20 115 60 140 60C165 60 180 100 180 100C180 100 140 115 140 140C140 165 100 180 100 180C100 180 85 140 60 140C35 140 20 100 20 100C20 100 60 85 60 60C60 35 100 20 100 20Z" stroke="var(--color-brand-secondary)" strokeWidth="0.5"/>
        </svg>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Left: Huge Editorial Image */}
          <div className="w-full lg:w-[45%] relative h-[70vh] md:h-[90vh] rounded-t-[200px] overflow-hidden" data-cursor="drag" data-cursor-text="EXPLORE">
            <div ref={imageRef} className="absolute -inset-10 w-[calc(100%+80px)] h-[calc(100%+80px)]">
              <Image 
                src="/images/proud-artist.png" 
                alt="Glamwave Luxury Studio" 
                fill 
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/10 mix-blend-overlay" />
            </div>
            
            {/* Overlapping Monogram */}
            <div className="absolute bottom-10 -right-10 w-32 h-32 bg-[var(--color-brand-primary)] rounded-full flex items-center justify-center border border-[var(--color-brand-secondary)]/30 hidden lg:flex shadow-2xl">
              <span className="font-serif text-[var(--color-brand-secondary)] text-3xl">GW</span>
            </div>
          </div>
          
          {/* Right: Editorial Typography */}
          <div ref={textRef} className="w-full lg:w-[55%] flex flex-col justify-center">
            <span className="font-sans text-[var(--color-brand-secondary)] uppercase tracking-[0.3em] text-[10px] md:text-xs mb-8 block">
              Behind The Beauty
            </span>
            
            <h2 className="font-serif text-[4rem] lg:text-[6rem] text-[var(--color-brand-text)] mb-10 leading-[0.9] tracking-tight">
              Crafting <br/>
              <span className="italic font-light text-[var(--color-brand-secondary)]">Masterpieces</span>
            </h2>
            
            <div className="max-w-xl">
              <p className="font-sans text-[var(--color-brand-text)]/70 text-sm md:text-base leading-relaxed mb-8">
                At Glamwave, we don't just apply makeup; we architect confidence. 
                Our philosophy is rooted in enhancing your natural architecture, 
                blending international premium products with advanced cinematic techniques 
                to create a look that is both timeless and undeniably yours.
              </p>
              
              <p className="font-sans text-[var(--color-brand-text)]/70 text-sm md:text-base leading-relaxed mb-12">
                Every stroke is intentional. Every blend is seamless. Step into our 
                luxury studio and experience a bridal transformation designed for 
                the modern royal.
              </p>
              
              <div className="flex items-center gap-8">
                <div className="w-16 h-[1px] bg-[var(--color-brand-secondary)]" />
                <span className="font-script text-4xl text-[var(--color-brand-text)]">
                  Founder & Lead Artist
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
