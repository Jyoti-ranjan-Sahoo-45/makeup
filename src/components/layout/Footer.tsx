"use client";

import Link from "next/link";
import { Mail, MapPin, Phone, Clock, ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[var(--color-brand-primary)] pt-24 pb-10 border-t border-[var(--color-brand-secondary)]/20 relative overflow-hidden">
      {/* Background Floral Overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[url('https://www.svgrepo.com/show/339233/floral-leaf-2.svg')] bg-no-repeat bg-contain opacity-[0.02] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-[1400px] relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-20">
          
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <h2 className="font-serif text-3xl text-[var(--color-brand-text)] mb-4">
              Let's Create Your <br/> Dream Bridal Look
            </h2>
            <p className="font-sans text-[11px] text-[var(--color-brand-text)] opacity-70 mb-6 max-w-[250px]">
              Limited Dates Available. <br/> Reserve your consultation today.
            </p>
            <p className="font-script text-4xl text-[var(--color-brand-secondary)]">
              Xo, Glamwave
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[10px] font-bold uppercase tracking-widest text-[var(--color-brand-text)] mb-6">Quick Links</h3>
            <ul className="space-y-4 font-sans text-[11px] text-[var(--color-brand-text)] opacity-80">
              <li><Link href="/" className="hover:text-[var(--color-brand-secondary)] transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-[var(--color-brand-secondary)] transition-colors">About</Link></li>
              <li><Link href="/portfolio" className="hover:text-[var(--color-brand-secondary)] transition-colors">Signature Looks</Link></li>
              <li><Link href="/services" className="hover:text-[var(--color-brand-secondary)] transition-colors">Experience</Link></li>
              <li><Link href="/blog" className="hover:text-[var(--color-brand-secondary)] transition-colors">Journal</Link></li>
              <li><Link href="/contact" className="hover:text-[var(--color-brand-secondary)] transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Our Services */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[10px] font-bold uppercase tracking-widest text-[var(--color-brand-text)] mb-6">Our Services</h3>
            <ul className="space-y-4 font-sans text-[11px] text-[var(--color-brand-text)] opacity-80">
              <li><Link href="/services" className="hover:text-[var(--color-brand-secondary)] transition-colors">Bridal Makeup</Link></li>
              <li><Link href="/services" className="hover:text-[var(--color-brand-secondary)] transition-colors">Engagement Makeup</Link></li>
              <li><Link href="/services" className="hover:text-[var(--color-brand-secondary)] transition-colors">Reception Makeup</Link></li>
              <li><Link href="/services" className="hover:text-[var(--color-brand-secondary)] transition-colors">Party Makeup</Link></li>
              <li><Link href="/services" className="hover:text-[var(--color-brand-secondary)] transition-colors">Hair Styling</Link></li>
              <li><Link href="/academy" className="hover:text-[var(--color-brand-secondary)] transition-colors">Makeup Lessons</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[10px] font-bold uppercase tracking-widest text-[var(--color-brand-text)] mb-6">Contact Info</h3>
            <ul className="space-y-4 font-sans text-[11px] text-[var(--color-brand-text)] opacity-80">
              <li className="flex gap-3">
                <Phone size={14} className="text-[var(--color-brand-secondary)] shrink-0 mt-0.5" />
                <span>+91 6005277192</span>
              </li>
              <li className="flex gap-3">
                <Mail size={14} className="text-[var(--color-brand-secondary)] shrink-0 mt-0.5" />
                <span>hello@glamwave.com</span>
              </li>
              <li className="flex gap-3">
                <MapPin size={14} className="text-[var(--color-brand-secondary)] shrink-0 mt-0.5" />
                <span>Mumbai, India</span>
              </li>
              <li className="flex gap-3">
                <Clock size={14} className="text-[var(--color-brand-secondary)] shrink-0 mt-0.5" />
                <span>Mon - Sun: 9:00 AM - 8:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[10px] font-bold uppercase tracking-widest text-[var(--color-brand-text)] mb-6">Newsletter</h3>
            <p className="font-sans text-[11px] text-[var(--color-brand-text)] opacity-80 mb-4">
              Stay updated with our latest looks & offers!
            </p>
            <form className="flex border border-[var(--color-brand-text)]/20 bg-white shadow-sm overflow-hidden" onSubmit={(e) => e.preventDefault()}>
              <input 
                suppressHydrationWarning
                type="email" 
                placeholder="Enter your email" 
                className="w-full px-4 py-2 text-[10px] font-sans text-[var(--color-brand-text)] focus:outline-none"
                required
              />
              <button suppressHydrationWarning type="submit" className="px-3 bg-white hover:bg-[var(--color-brand-primary)] transition-colors border-l border-[var(--color-brand-text)]/10 flex items-center justify-center text-[var(--color-brand-secondary)]">
                <ArrowRight size={14} />
              </button>
            </form>
          </div>

        </div>

        {/* Copyright & Credits */}
        <div className="border-t border-[var(--color-brand-text)]/10 pt-8 flex flex-col items-center gap-6 text-[9px] font-sans text-[var(--color-brand-text)] opacity-70 uppercase tracking-widest text-center">
          <div className="w-full flex flex-col md:flex-row justify-between items-center gap-4">
            <p>&copy; {new Date().getFullYear()} Glamwave Studio. All Rights Reserved.</p>
            <div className="flex gap-6">
              <Link href="/privacy" className="hover:text-[var(--color-brand-secondary)] transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-[var(--color-brand-secondary)] transition-colors">Terms & Conditions</Link>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6 pt-2 w-full justify-center opacity-90">
            <p className="text-pink-500">
              Sponsored by <a href="https://bridalconnect.in/" target="_blank" rel="noopener noreferrer" className="font-bold hover:text-pink-700 hover:underline transition-all duration-300">Bridal Connect</a>
            </p>
            <span className="hidden md:block opacity-50 text-[var(--color-brand-text)]">|</span>
            <p className="text-blue-500">
              Developed by <a href="http://visionaxistechnoliges.com/" target="_blank" rel="noopener noreferrer" className="font-bold hover:text-blue-700 hover:underline transition-all duration-300">Vision Axis Technologies</a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
