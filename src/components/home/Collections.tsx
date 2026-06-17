"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const collections = [
  {
    name: "The Bridal Elegance",
    price: "₹35,000",
    features: ["HD Airbrush Makeup", "Premium Lashes", "Hair Styling & Draping", "Trial Session"],
    isPopular: false,
  },
  {
    name: "The Royal Symphony",
    price: "₹55,000",
    features: ["International Brands Only", "Cinematic Base", "Advanced Hair Artistry", "Pre-bridal Consultation", "On-location Services"],
    isPopular: true,
  },
  {
    name: "The Destination",
    price: "Custom",
    features: ["Full Day Coverage", "Multiple Look Changes", "Travel Included", "Exclusive Artist Time"],
    isPopular: false,
  }
];

export default function Collections() {
  const containerRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(() => {
    gsap.fromTo(
      cardsRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.2,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section ref={containerRef} id="collections" className="py-32 bg-white relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-24">
          <span className="font-sans text-[var(--color-brand-secondary)] uppercase tracking-[0.3em] text-[10px] md:text-xs mb-6">
            Investment
          </span>
          <h2 className="font-serif text-[4rem] lg:text-[6rem] text-[var(--color-brand-text)] mb-6 leading-[0.9] tracking-tight">
            Luxury <br/> <span className="italic font-light text-[var(--color-brand-secondary)]">Collections</span>
          </h2>
          <p className="font-script text-4xl text-[var(--color-brand-text)]/60">
            For an unforgettable presence
          </p>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 items-center">
          
          {collections.map((collection, idx) => (
            <div 
              key={idx}
              ref={(el) => { cardsRef.current[idx] = el; }}
              className={`relative group p-10 lg:p-12 transition-all duration-700 ease-out hover:-translate-y-4 hover:shadow-2xl ${
                collection.isPopular 
                  ? "bg-[var(--color-brand-primary)] border border-[var(--color-brand-secondary)]/30 lg:scale-105 z-10 shadow-xl" 
                  : "bg-white border border-[var(--color-brand-text)]/5 hover:border-[var(--color-brand-secondary)]/30"
              }`}
            >
              {collection.isPopular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[var(--color-brand-text)] text-white text-[9px] uppercase tracking-widest py-2 px-6">
                  Most Desired
                </div>
              )}
              
              <h3 className={`font-serif text-2xl mb-2 ${collection.isPopular ? "text-[var(--color-brand-text)]" : "text-[var(--color-brand-text)]/80"}`}>
                {collection.name}
              </h3>
              
              <div className="font-sans text-3xl font-light tracking-tight mb-8">
                {collection.price}
              </div>
              
              <div className="w-full h-[1px] bg-[var(--color-brand-secondary)]/20 mb-8" />
              
              <ul className="space-y-4 mb-12 min-h-[200px]">
                {collection.features.map((feature, fIdx) => (
                  <li key={fIdx} className="font-sans text-[11px] tracking-wide text-[var(--color-brand-text)]/70 uppercase">
                    • {feature}
                  </li>
                ))}
              </ul>
              
              <button className={`w-full flex items-center justify-center gap-4 py-4 text-[9px] uppercase tracking-[0.2em] transition-colors duration-500 ${
                collection.isPopular 
                  ? "bg-[var(--color-brand-text)] text-white hover:bg-[var(--color-brand-secondary)]" 
                  : "border border-[var(--color-brand-text)]/20 hover:border-[var(--color-brand-secondary)] text-[var(--color-brand-text)] hover:text-[var(--color-brand-secondary)]"
              }`}>
                Inquire Now
                <ArrowRight size={14} strokeWidth={1.5} />
              </button>
            </div>
          ))}

          {/* 4th Column Image Detail */}
          <div 
            ref={(el) => { cardsRef.current[3] = el; }}
            className="relative h-full min-h-[500px] bg-[var(--color-brand-text)] flex items-center justify-center overflow-hidden group"
          >
            <Image 
              src="/images/bridal-reception.png" 
              alt="Luxury Details" 
              fill 
              className="object-cover opacity-50 group-hover:scale-110 transition-transform duration-1000 ease-out" 
            />
            <div className="relative z-10 text-center px-8">
              <span className="font-serif text-white text-3xl italic block mb-4">"Luxury is in each detail."</span>
              <div className="w-12 h-[1px] bg-[var(--color-brand-secondary)] mx-auto" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
