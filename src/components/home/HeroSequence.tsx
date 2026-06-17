"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function HeroSequence() {
  const containerRef = useRef<HTMLDivElement>(null);
  const loadingLogoRef = useRef<HTMLDivElement>(null);
  const closeUpRef = useRef<HTMLDivElement>(null);
  const fullRevealRef = useRef<HTMLDivElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const scriptTextRef = useRef<HTMLParagraphElement>(null);
  const statsBarRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline();

    // 0-1s: Loading Logo
    tl.to(loadingLogoRef.current, {
      opacity: 1,
      duration: 1,
      ease: "power2.inOut"
    })
    .to(loadingLogoRef.current, {
      opacity: 0,
      duration: 0.5,
      delay: 0.5,
      ease: "power2.inOut"
    })
    // 1-3s: Bride Close Up Pan
    .to(closeUpRef.current, {
      opacity: 1,
      duration: 1,
      ease: "power2.inOut"
    }, "-=0.2")
    .to(closeUpRef.current, {
      scale: 1.1,
      x: "-2%",
      duration: 3,
      ease: "none"
    }, "<")
    .to(closeUpRef.current, {
      opacity: 0,
      duration: 1,
      ease: "power2.inOut"
    }, "-=1")
    // 3s: Full Reveal
    .to(fullRevealRef.current, {
      opacity: 1,
      scale: 1,
      duration: 2,
      ease: "power3.out"
    }, "-=0.5")
    // 4s: Text Reveal
    .to(textContainerRef.current, {
      opacity: 1,
      duration: 1
    }, "-=1.5")
    // Split text simulation (revealing word by word)
    .fromTo(
      headlineRef.current,
      { clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" },
      { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)", duration: 1.5, ease: "power4.inOut" },
      "-=1"
    )
    .fromTo(
      scriptTextRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
      "-=0.5"
    )
    // 6s: Stats
    .fromTo(
      statsBarRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" },
      "-=0.5"
    );

    // Continuous parallax background movement
    gsap.to(fullRevealRef.current, {
      yPercent: 15,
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
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-[#0a0a0a] pt-20 flex items-center justify-center">
      
      {/* 1. Loading Logo */}
      <div ref={loadingLogoRef} className="absolute inset-0 z-50 flex items-center justify-center opacity-0 pointer-events-none">
        <div className="font-serif text-[var(--color-brand-secondary)] text-5xl tracking-widest uppercase relative">
          Glamwave
          {/* Gold Shimmer effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-50 blur-sm animate-[shimmer_2s_infinite]" style={{ backgroundSize: "200% 100%" }} />
        </div>
      </div>

      {/* 2. Cinematic Close-up Sequence */}
      <div ref={closeUpRef} className="absolute inset-0 w-full h-full opacity-0 scale-100 z-10 pointer-events-none">
        <Image
          src="/images/hero-close.png"
          alt="Cinematic Details"
          fill
          priority
          className="object-cover"
        />
        {/* Soft light leak */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#C8A45D]/10 to-transparent mix-blend-overlay" />
      </div>

      {/* 3. Full Reveal Background */}
      <div ref={fullRevealRef} className="absolute -inset-10 w-[calc(100%+80px)] h-[calc(100%+80px)] opacity-0 scale-105 z-20 pointer-events-none">
        <Image
          src="/images/bridal-red.png"
          alt="Luxury Bridal Background"
          fill
          priority
          className="object-cover object-[center_30%]"
        />
        
        {/* Gradient Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        
        {/* Film grain & Gold Dust */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-15 mix-blend-overlay" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 mix-blend-color-dodge animate-[pulse_4s_infinite]" />
      </div>

      {/* Hero Content */}
      <div ref={textContainerRef} className="relative z-30 h-full w-full flex flex-col justify-center px-6 md:px-20 lg:px-32 opacity-0">
        <div className="max-w-3xl">
          <p className="font-sans text-[var(--color-brand-secondary)] uppercase tracking-[0.4em] text-[10px] md:text-xs mb-8">
            The Art Of
          </p>
          
          <h1 ref={headlineRef} className="font-serif text-[3.5rem] md:text-[5rem] lg:text-[7rem] text-white mb-6 leading-[1.05] uppercase tracking-wide">
            Timeless<br />
            Bridal Beauty
          </h1>
          
          <p ref={scriptTextRef} className="font-script text-5xl md:text-6xl text-[var(--color-brand-secondary)] mb-10 ml-4">
            Your Most Beautiful Chapter
          </p>
        </div>
      </div>

      {/* Stats Bar */}
      <div 
        ref={statsBarRef}
        className="absolute bottom-0 left-0 right-0 z-40 flex justify-center px-6 opacity-0"
      >
        <div className="bg-white/10 backdrop-blur-xl border-t border-x border-white/10 w-full max-w-5xl grid grid-cols-2 md:grid-cols-4 gap-8 text-center px-8 py-8 md:px-16 rounded-t-xl">
          <div>
            <p className="font-serif text-3xl md:text-4xl text-white mb-2">15+</p>
            <p className="font-sans text-[9px] uppercase tracking-widest text-white/60">Years Experience</p>
          </div>
          <div>
            <p className="font-serif text-3xl md:text-4xl text-white mb-2">500+</p>
            <p className="font-sans text-[9px] uppercase tracking-widest text-white/60">Happy Brides</p>
          </div>
          <div>
            <p className="font-serif text-3xl md:text-4xl text-[var(--color-brand-secondary)] mb-2">50+</p>
            <p className="font-sans text-[9px] uppercase tracking-widest text-white/60">Awards Won</p>
          </div>
          <div>
            <p className="font-serif text-3xl md:text-4xl text-white mb-2">10K+</p>
            <p className="font-sans text-[9px] uppercase tracking-widest text-white/60">Love Stories</p>
          </div>
        </div>
      </div>
    </section>
  );
}
