"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface InnerHeroProps {
  title: string;
  subtitle: string;
  imageSrc: string;
}

export default function InnerHero({ title, subtitle, imageSrc }: InnerHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline();

    // Image reveal scale down
    tl.fromTo(
      imageRef.current,
      { scale: 1.2 },
      { scale: 1, duration: 2, ease: "power3.out" }
    );

    // Title split text simulation (clip-path reveal)
    tl.fromTo(
      titleRef.current,
      { clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" },
      { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)", duration: 1.5, ease: "power4.inOut" },
      "-=1.5"
    );

    // Continuous slow parallax
    gsap.to(imageRef.current, {
      yPercent: 20,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="relative w-full h-[65vh] md:h-[75vh] overflow-hidden bg-black flex items-center justify-center">
      {/* Background Image Container */}
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        <Image
          ref={imageRef}
          src={imageSrc}
          alt={title}
          fill
          priority
          className="object-cover object-[center_30%]"
        />
        
        {/* Luxury Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/80" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-15 mix-blend-overlay" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 mix-blend-color-dodge animate-[pulse_4s_infinite]" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col items-center text-center mt-20">
        <h1 
          ref={titleRef}
          className="font-serif text-5xl md:text-7xl lg:text-[7rem] text-white uppercase tracking-wider mb-6 leading-none"
        >
          {title}
        </h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1, ease: "easeOut" }}
          className="font-sans text-[10px] md:text-xs uppercase tracking-[0.3em] text-[var(--color-brand-secondary)] max-w-2xl leading-relaxed"
        >
          {subtitle}
        </motion.p>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 pointer-events-none"
      >
        <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[var(--color-brand-secondary)] origin-top animate-[scrollLine_2s_infinite]" />
        </div>
      </motion.div>
    </section>
  );
}
