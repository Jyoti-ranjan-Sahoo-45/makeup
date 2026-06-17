"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function AboutStory() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(
      imageRef.current,
      { y: 50 },
      {
        y: -50,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="py-24 md:py-32 bg-inner-luxury overflow-hidden">
      <div className="container mx-auto px-6 max-w-[1400px]">
        
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Left: Cinematic Portrait */}
          <div className="w-full lg:w-1/2 relative h-[70vh] lg:h-[80vh] w-full max-w-[600px] mx-auto">
            <div ref={imageRef} className="absolute inset-0 w-full h-[110%] -top-[5%]">
              <Image 
                src="/images/brand-vision.png" 
                alt="The Artist" 
                fill 
                className="object-cover"
              />
            </div>
            {/* Editorial Frame */}
            <div className="absolute inset-4 border border-white/20 z-10 pointer-events-none" />
          </div>

          {/* Right: Story & Quote */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-sans text-[var(--color-brand-secondary)] uppercase tracking-[0.3em] text-[10px] mb-8"
            >
              The Artist Behind The Art
            </motion.p>

            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-serif text-4xl md:text-5xl text-[var(--color-brand-text)] leading-[1.2] mb-8"
            >
              "I don't just apply makeup. I craft confidence, elegance, and timeless memories."
            </motion.h2>

            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="w-12 h-[1px] bg-[var(--color-brand-secondary)]/50 mb-8"
            />

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="font-sans text-sm leading-relaxed text-[var(--color-brand-text)]/70 space-y-6"
            >
              <p>
                What began as a passion for art and color has evolved into one of the most sought-after luxury bridal experiences. I believe every bride has a unique signature style, and my role is to bring that vision to life with immaculate precision and premium products.
              </p>
              <p>
                Over the past decade, I have had the privilege of styling hundreds of brides, from royal destination weddings to intimate ceremonies. The Glamwave aesthetic is defined by flawless skin work, elegant contouring, and an unmistakable bridal glow that lasts perfectly from the first photograph to the final dance.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-12"
            >
               <span className="font-script text-4xl text-[var(--color-brand-text)]">
                 Glamwave
               </span>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
