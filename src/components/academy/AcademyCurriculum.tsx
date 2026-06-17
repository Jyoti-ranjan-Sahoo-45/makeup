"use client";

import { motion } from "framer-motion";
import LuxuryImage from "@/components/ui/LuxuryImage";
import Link from "next/link";
import { ArrowRight, BookOpen, Star, Award } from "lucide-react";

export default function AcademyCurriculum() {
  const courses = [
    {
      title: "Masterclass in Luxury Bridal Artistry",
      duration: "4 Weeks Intensive",
      level: "Advanced / Professional",
      description: "Designed for working artists who want to elevate their craft to the luxury ₹1 Lakh+ bridal tier. Learn signature Glamwave techniques including HD Airbrush, advanced draping, and business positioning.",
      image: "/images/studio.png"
    },
    {
      title: "The Editorial Beauty Blueprint",
      duration: "2 Weeks",
      level: "Intermediate",
      description: "Focus purely on fashion, editorial, and high-fashion bridal looks. Perfect for artists looking to work with magazines, celebrities, and high-end campaigns.",
      image: "/images/hero-close.png"
    }
  ];

  return (
    <section className="py-24 bg-inner-luxury">
      <div className="container mx-auto px-6 max-w-6xl">
        
        {/* Philosophy */}
        <div className="text-center mb-32 max-w-3xl mx-auto">
          <p className="font-sans text-[var(--color-brand-secondary)] uppercase tracking-[0.3em] text-[10px] mb-4">
            Masterclass Philosophy
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-[var(--color-brand-text)] mb-8 leading-relaxed">
            "We don't just teach makeup application. We build luxury beauty empires."
          </h2>
          <p className="font-sans text-sm leading-relaxed text-[var(--color-brand-text)]/70">
            The Glamwave Academy of Professional Beauty is an exclusive, highly-selective institution dedicated to raising the standard of bridal artistry. Our curriculum goes beyond blending techniques—we teach luxury client psychology, portfolio building, and premium brand positioning.
          </p>
        </div>

        {/* Courses */}
        <div className="space-y-24 mb-32">
          {courses.map((course, idx) => (
            <div key={idx} className="flex flex-col md:flex-row gap-12 bg-white p-6 md:p-12 shadow-sm border border-[var(--color-brand-text)]/5 group">
              <div className="w-full md:w-5/12 aspect-[4/5] relative">
                <LuxuryImage src={course.image} alt={course.title} className="w-full h-full rounded-sm" overlayText="VIEW CURRICULUM" />
              </div>
              <div className="w-full md:w-7/12 flex flex-col justify-center">
                <div className="flex items-center gap-4 mb-4">
                  <span className="bg-[var(--color-brand-secondary)]/10 text-[var(--color-brand-secondary)] px-4 py-1 font-sans text-[9px] uppercase tracking-widest">{course.level}</span>
                  <span className="text-[var(--color-brand-text)]/50 font-sans text-[10px] uppercase tracking-widest">{course.duration}</span>
                </div>
                <h3 className="font-serif text-3xl md:text-4xl text-[var(--color-brand-text)] mb-6">{course.title}</h3>
                <p className="font-sans text-sm leading-relaxed text-[var(--color-brand-text)]/70 mb-8">
                  {course.description}
                </p>
                <Link 
                  href="/contact"
                  className="inline-flex items-center gap-4 text-xs font-sans uppercase tracking-widest text-[var(--color-brand-text)] hover:text-[var(--color-brand-secondary)] transition-colors"
                >
                  Request Syllabus
                  <div className="w-10 h-10 rounded-full border border-[var(--color-brand-text)]/20 flex items-center justify-center group-hover:border-[var(--color-brand-secondary)] transition-colors">
                    <ArrowRight size={16} strokeWidth={1} />
                  </div>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Training Method & Certificates */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center border-t border-[var(--color-brand-text)]/10 pt-24">
          <div className="flex flex-col items-center">
            <BookOpen className="text-[var(--color-brand-secondary)] mb-6" size={32} strokeWidth={1} />
            <h4 className="font-serif text-2xl text-[var(--color-brand-text)] mb-4">Hands-on Practice</h4>
            <p className="font-sans text-xs text-[var(--color-brand-text)]/70 leading-relaxed">
              Work with premium international brands and professional agency models during practice sessions.
            </p>
          </div>
          <div className="flex flex-col items-center">
            <Star className="text-[var(--color-brand-secondary)] mb-6" size={32} strokeWidth={1} />
            <h4 className="font-serif text-2xl text-[var(--color-brand-text)] mb-4">Portfolio Shoot</h4>
            <p className="font-sans text-xs text-[var(--color-brand-text)]/70 leading-relaxed">
              End your masterclass with a high-fashion editorial shoot to launch your professional portfolio.
            </p>
          </div>
          <div className="flex flex-col items-center">
            <Award className="text-[var(--color-brand-secondary)] mb-6" size={32} strokeWidth={1} />
            <h4 className="font-serif text-2xl text-[var(--color-brand-text)] mb-4">Global Certification</h4>
            <p className="font-sans text-xs text-[var(--color-brand-text)]/70 leading-relaxed">
              Receive a globally recognized Glamwave Certification upon successful completion.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
