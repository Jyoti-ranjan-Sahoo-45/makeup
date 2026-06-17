"use client";

import { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useLenis } from "lenis/react";

export default function PageTransition() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    // Force scroll to top on route change to fix next.js scroll restoration bug
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
    
    // Trigger transition on route change
    setIsTransitioning(true);
    
    // Hide transition after 1000ms (1 second)
    const timeout = setTimeout(() => {
      setIsTransitioning(false);
    }, 1000);

    return () => clearTimeout(timeout);
  }, [pathname, searchParams]);

  return (
    <AnimatePresence>
      {isTransitioning && (
        <motion.div
          key="transition-overlay"
          className="fixed inset-0 z-[9990] flex flex-col items-center justify-center bg-[var(--color-brand-primary)]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          {/* Subtle noise and texture for the luxury feel */}
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay pointer-events-none" />
          
          {/* Gold Line Animation */}
          <motion.div 
            className="w-[1px] bg-[var(--color-brand-secondary)] absolute top-0"
            initial={{ height: 0 }}
            animate={{ height: "40vh" }}
            transition={{ duration: 0.6, ease: "circOut" }}
          />
          
          {/* Logo Reveal */}
          <motion.div 
            className="relative z-10 flex flex-col items-center"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3, ease: "easeOut" }}
          >
            <span className="font-serif text-3xl md:text-4xl tracking-[0.2em] uppercase text-[var(--color-brand-text)] mb-2">
              Glamwave
            </span>
            <span className="font-sans text-[8px] md:text-[10px] tracking-[0.3em] uppercase text-[var(--color-brand-secondary)]">
              Bridal Makeup Artist
            </span>
          </motion.div>
          
          {/* Bottom Gold Line */}
          <motion.div 
            className="w-[1px] bg-[var(--color-brand-secondary)] absolute bottom-0"
            initial={{ height: 0 }}
            animate={{ height: "40vh" }}
            transition={{ duration: 0.6, ease: "circOut", delay: 0.1 }}
          />

        </motion.div>
      )}
    </AnimatePresence>
  );
}
