"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, ChevronLeft } from "lucide-react";

export default function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const pathname = usePathname();
  const router = useRouter();
  
  const isHome = pathname === "/";
  const darkText = isScrolled;

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0;
    
    // Hide navbar when scrolling down past 300px
    if (latest > previous && latest > 300) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    
    // Change style when not at the top
    if (latest > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  });

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Signature Looks", href: "/portfolio" },
    { name: "Experience", href: "/services" },
    { name: "Collections", href: "/services#collections" },
    { name: "Love Stories", href: "/testimonials" },
    { name: "Journal", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <motion.header
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 w-full transition-all duration-500 ${
        isScrolled 
          ? "bg-[var(--color-brand-primary)]/80 backdrop-blur-xl shadow-sm py-3 border-b border-[var(--color-brand-secondary)]/10" 
          : `bg-transparent py-6 border-b ${darkText ? "border-[var(--color-brand-text)]/10" : "border-white/10"}`
      }`}
    >
      <div className="px-4 md:px-12 flex items-center justify-between">
        
        <div className="flex items-center gap-1 md:gap-4">
          {/* Mobile Back Button */}
          {!isHome && (
            <button 
              onClick={() => router.back()} 
              className={`lg:hidden p-1 -ml-2 transition-colors duration-500 ${
                darkText ? 'text-[var(--color-brand-text)]' : 'text-white'
              }`}
            >
              <ChevronLeft strokeWidth={1.5} size={24} className="md:w-7 md:h-7" />
            </button>
          )}

          {/* Logo Section */}
          <Link href="/" className="flex items-center gap-2 md:gap-4 group shrink-0" data-cursor="hover">
          <div className={`w-8 h-8 md:w-10 md:h-10 border rounded-full flex items-center justify-center transition-colors duration-500 ${darkText ? 'border-[var(--color-brand-secondary)]' : 'border-white/50 group-hover:border-white'}`}>
            <span className={`font-serif text-lg md:text-xl leading-none pt-1 transition-colors duration-500 ${darkText ? 'text-[var(--color-brand-secondary)]' : 'text-white'}`}>GW</span>
          </div>
          <div className="flex flex-col">
            <span className={`text-lg md:text-xl font-serif tracking-[0.15em] uppercase leading-none transition-colors duration-500 ${darkText ? 'text-[var(--color-brand-text)]' : 'text-white'}`}>
              Glamwave
            </span>
            <span className={`text-[6px] md:text-[7px] font-sans tracking-[0.25em] md:tracking-[0.3em] uppercase mt-1 transition-colors duration-500 ${darkText ? 'text-[var(--color-brand-secondary)]' : 'text-white/70'}`}>
              Bridal Makeup Artist
            </span>
          </div>
        </Link>
        </div>
        
        {/* Center Links */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              className={`text-[9px] uppercase tracking-[0.15em] font-sans font-medium relative group transition-colors duration-500 ${
                darkText ? 'text-[var(--color-brand-text)] hover:text-[var(--color-brand-secondary)]' : 'text-white/80 hover:text-white'
              }`}
              data-cursor="hover"
            >
              {link.name}
              {/* Gold Underline Animation */}
              <span className={`absolute -bottom-2 left-0 w-0 h-[1px] transition-all duration-500 group-hover:w-full ${
                darkText ? 'bg-[var(--color-brand-secondary)]' : 'bg-white'
              }`}></span>
            </Link>
          ))}
        </nav>

        {/* Right Section */}
        <div className="flex items-center gap-6">
          <Link 
            href="/book" 
            className={`hidden md:block px-8 py-3 text-[9px] uppercase tracking-[0.2em] font-medium transition-all duration-500 shadow-sm relative overflow-hidden group ${
              darkText 
                ? 'bg-[var(--color-brand-text)] text-white hover:bg-[var(--color-brand-secondary)]' 
                : 'bg-white/10 backdrop-blur-md text-white border border-white/30 hover:bg-white hover:text-[var(--color-brand-text)]'
            }`}
            data-cursor="hover"
          >
            <span className="relative z-10">Reserve Your Date</span>
            {/* Magnetic/Shine Sweep Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[sweep_1s_ease-in-out]" />
          </Link>

          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            className={`lg:hidden p-1 md:p-2 rounded-full transition-colors duration-500 shrink-0 ${
              darkText ? 'text-[var(--color-brand-text)] hover:bg-[var(--color-brand-secondary)]/10' : 'text-white hover:bg-white/20'
            }`} 
            data-cursor="hover"
          >
            <Menu strokeWidth={2} size={24} className="md:w-7 md:h-7" />
          </button>
        </div>
      </div>

      {/* Mobile Fullscreen Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[100] bg-[var(--color-brand-primary)] flex flex-col justify-center items-center h-screen w-screen"
          >
            <button 
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-8 right-6 p-2 text-[var(--color-brand-text)] hover:text-[var(--color-brand-secondary)] transition-colors"
            >
              <X size={32} strokeWidth={2} />
            </button>
            
            <nav className="flex flex-col items-center gap-6">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 + 0.2 }}
                >
                  <Link 
                    href={link.href} 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-2xl font-serif text-[var(--color-brand-text)] hover:text-[var(--color-brand-secondary)] transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.1 + 0.2 }}
                className="mt-8"
              >
                <Link 
                  href="/book" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="bg-[var(--color-brand-text)] text-white px-10 py-4 text-xs uppercase tracking-widest font-sans"
                >
                  Reserve Your Date
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
