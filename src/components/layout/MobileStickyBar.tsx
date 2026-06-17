"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { MessageCircle, Calendar } from "lucide-react";

export default function MobileStickyBar() {
  return (
    <motion.div 
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ delay: 1, duration: 0.5 }}
      className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white/90 backdrop-blur-xl border-t border-[var(--color-brand-secondary)]/20 shadow-[0_-10px_30px_rgba(0,0,0,0.05)]"
    >
      <div className="flex h-16 w-full">
        
        {/* WhatsApp CTA */}
        <Link 
          href="https://wa.me/911234567890" 
          target="_blank"
          className="flex-1 flex items-center justify-center gap-2 border-r border-[var(--color-brand-secondary)]/20 text-[var(--color-brand-text)] hover:bg-[var(--color-brand-primary)] transition-colors active:bg-[var(--color-brand-secondary)]/10"
        >
          <MessageCircle size={18} strokeWidth={1.5} className="text-[#25D366]" />
          <span className="font-sans text-[10px] uppercase tracking-[0.15em] font-medium mt-0.5">WhatsApp</span>
        </Link>
        
        {/* Booking CTA */}
        <Link 
          href="/book" 
          className="flex-1 flex items-center justify-center gap-2 bg-[var(--color-brand-text)] text-white hover:bg-[var(--color-brand-secondary)] transition-colors active:bg-[var(--color-brand-text)]/90"
        >
          <Calendar size={18} strokeWidth={1.5} />
          <span className="font-sans text-[10px] uppercase tracking-[0.15em] font-medium mt-0.5">Book Session</span>
        </Link>

      </div>
    </motion.div>
  );
}
