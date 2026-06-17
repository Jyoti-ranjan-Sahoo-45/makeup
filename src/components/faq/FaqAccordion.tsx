"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

export default function FaqAccordion() {
  const faqs = [
    {
      question: "How early should I book my bridal makeup?",
      answer: "Due to high demand during peak wedding seasons, we recommend booking your bridal consultation at least 6 to 8 months in advance to secure your preferred dates. However, we occasionally have last-minute availability, so please don't hesitate to inquire."
    },
    {
      question: "Do you travel for destination weddings?",
      answer: "Yes, our luxury bridal team frequently travels globally for destination weddings. Our Destination Bridal Package includes comprehensive coverage, allowing us to be with you for all pre-wedding and wedding events. Travel and accommodation are quoted separately based on the location."
    },
    {
      question: "Do you provide bridal makeup trials?",
      answer: "Absolutely. We believe a trial is an essential part of the luxury bridal experience. It allows us to understand your skin type, discuss your vision, and perfect the look well before your big day. Trials are typically held at our Mumbai studio."
    },
    {
      question: "Which makeup brands do you use?",
      answer: "We use exclusively premium, high-end international brands to ensure a flawless, long-lasting finish. Our kits include products from Charlotte Tilbury, Tom Ford, NARS, Dior, Armani Beauty, Pat McGrath Labs, and advanced HD/Airbrush systems."
    },
    {
      question: "How long does bridal makeup and hair take on the wedding day?",
      answer: "We block approximately 3.5 to 4 hours for a signature bridal transformation. This ensures a relaxed, luxurious pacing where every detail—from skin prep to draping and jewellery placement—is executed to perfection."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleOpen = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 md:py-32 bg-inner-luxury">
      <div className="container mx-auto px-6 max-w-4xl">
        
        <div className="text-center mb-20">
          <p className="font-sans text-[var(--color-brand-secondary)] uppercase tracking-[0.3em] text-[10px] mb-4">
            Essential Details
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-[var(--color-brand-text)] mb-6">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div 
              key={idx} 
              className="border border-[var(--color-brand-text)]/10 bg-white group hover:border-[var(--color-brand-secondary)]/50 transition-colors"
            >
              <button 
                onClick={() => toggleOpen(idx)}
                className="w-full text-left px-8 py-6 flex items-center justify-between font-serif text-lg md:text-xl text-[var(--color-brand-text)]"
              >
                {faq.question}
                <div className="ml-6 shrink-0 text-[var(--color-brand-secondary)]">
                  {openIndex === idx ? <Minus size={20} strokeWidth={1} /> : <Plus size={20} strokeWidth={1} />}
                </div>
              </button>
              
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-8 pb-8 font-sans text-sm leading-relaxed text-[var(--color-brand-text)]/70">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
