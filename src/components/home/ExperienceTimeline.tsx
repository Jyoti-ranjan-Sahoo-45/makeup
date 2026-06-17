"use client";

import { motion } from "framer-motion";
import { MessageSquare, HeartPulse, Palette, Sparkles, Star } from "lucide-react";

const timelineData = [
  { step: "01", title: "CONSULTATION", desc: "We discuss your vision, preferences & wedding details.", icon: MessageSquare },
  { step: "02", title: "SKIN ANALYSIS", desc: "We analyze your skin type to recommend the best products.", icon: HeartPulse },
  { step: "03", title: "TRIAL MAKEUP", desc: "A trial session to finalize your perfect bridal look.", icon: Palette },
  { step: "04", title: "WEDDING DAY PREP", desc: "We ensure you are relaxed & ready for your big moment.", icon: Sparkles },
  { step: "05", title: "THE FINAL LOOK", desc: "Sit back & enjoy while we make you look absolutely stunning!", icon: Star }
];

export default function ExperienceTimeline() {
  return (
    <section className="py-24 md:py-32 bg-[var(--color-brand-primary)] overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-24">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-sans text-[var(--color-brand-secondary)] uppercase tracking-[0.2em] text-[10px] md:text-xs mb-4 font-medium"
          >
            Your Bridal Journey
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-serif text-3xl md:text-[2.5rem] text-[var(--color-brand-text)]"
          >
            A Seamless Experience For Your Big Day
          </motion.h2>
        </div>

        <div className="relative">
          {/* Horizontal Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-[1px] border-t border-dashed border-[var(--color-brand-secondary)]/40 z-0" />
          
          {/* Vertical Connecting Line (Mobile) */}
          <div className="md:hidden absolute left-12 top-[10%] bottom-[10%] w-[1px] border-l border-dashed border-[var(--color-brand-secondary)]/40 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-5 gap-12 md:gap-4 relative z-10">
            {timelineData.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex flex-row md:flex-col items-center md:text-center text-left relative"
              >
                {/* Icon Circle */}
                <div className="w-24 h-24 rounded-full bg-white border border-[var(--color-brand-secondary)] flex items-center justify-center shrink-0 shadow-sm relative z-10 mb-0 md:mb-6 ml-0 md:mx-auto">
                  <div className="w-20 h-20 rounded-full border border-[var(--color-brand-secondary)]/20 flex flex-col items-center justify-center text-[var(--color-brand-secondary)]">
                    <item.icon size={24} strokeWidth={1} />
                  </div>
                </div>
                
                {/* Content */}
                <div className="ml-6 md:ml-0 md:px-2">
                  <span className="font-serif text-[10px] uppercase text-[var(--color-brand-text)] opacity-60 mb-1 block">
                    {item.step}
                  </span>
                  <h3 className="font-sans text-[11px] font-bold uppercase tracking-widest text-[var(--color-brand-text)] mb-3">
                    {item.title}
                  </h3>
                  <p className="font-sans text-[11px] text-[var(--color-brand-text)] opacity-70 leading-relaxed max-w-[200px] mx-auto md:max-w-none">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
