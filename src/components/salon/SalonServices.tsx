"use client";

import { motion } from "framer-motion";
import LuxuryImage from "@/components/ui/LuxuryImage";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function SalonServices() {
  const services = [
    {
      title: "Luxury Skin Rituals",
      description: "Advanced facials and skin treatments designed to give you that coveted glass-skin glow before your big day.",
      price: "From ₹5,000",
      image: "/images/studio.png"
    },
    {
      title: "Signature Hair Spa & Color",
      description: "Bespoke hair coloring, keratin treatments, and revitalizing spa therapies using premium global brands.",
      price: "From ₹7,500",
      image: "/images/bridal-pastel.png"
    },
    {
      title: "The Pre-Bridal Glow Package",
      description: "A comprehensive 4-week head-to-toe pampering journey to ensure you look flawless and feel deeply relaxed.",
      price: "From ₹25,000",
      image: "/images/hero-close.png"
    }
  ];

  return (
    <section className="py-24 bg-inner-luxury">
      <div className="container mx-auto px-6 max-w-6xl">
        
        {/* Intro */}
        <div className="text-center mb-24 max-w-3xl mx-auto">
          <p className="font-sans text-[var(--color-brand-secondary)] uppercase tracking-[0.3em] text-[10px] mb-4">
            The Studio Experience
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-[var(--color-brand-text)] mb-8 leading-relaxed">
            Elevated care for hair, skin, and spirit.
          </h2>
          <p className="font-sans text-sm leading-relaxed text-[var(--color-brand-text)]/70">
            Step into our sanctuary of beauty. Beyond bridal makeup, the Glamwave Studio offers a curated menu of premium salon services. We use only the finest international products to deliver transformative results in a deeply relaxing, luxury environment.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-white p-8 border border-[var(--color-brand-text)]/5 flex flex-col group"
            >
              <div className="w-full aspect-[4/3] mb-8 relative overflow-hidden">
                <LuxuryImage src={service.image} alt={service.title} className="w-full h-full" overlayText="BOOK APPOINTMENT" />
              </div>
              <h3 className="font-serif text-2xl text-[var(--color-brand-text)] mb-4">{service.title}</h3>
              <p className="font-sans text-xs leading-relaxed text-[var(--color-brand-text)]/70 mb-6 flex-grow">
                {service.description}
              </p>
              <div className="flex items-center justify-between mt-auto pt-6 border-t border-[var(--color-brand-text)]/10">
                <span className="font-serif text-[var(--color-brand-text)]">{service.price}</span>
                <Link 
                  href="/contact"
                  className="w-10 h-10 rounded-full border border-[var(--color-brand-text)]/20 flex items-center justify-center group-hover:border-[var(--color-brand-secondary)] transition-colors"
                >
                  <ArrowRight size={16} strokeWidth={1} className="text-[var(--color-brand-text)] group-hover:text-[var(--color-brand-secondary)] group-hover:translate-x-1 transition-all" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
