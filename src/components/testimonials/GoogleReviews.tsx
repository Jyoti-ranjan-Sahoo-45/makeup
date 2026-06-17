"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

export default function GoogleReviews() {
  const reviews = [
    {
      name: "Priya Singh",
      time: "2 weeks ago",
      text: "Booking Glamwave was the best decision for my wedding. The team was so professional, and my makeup stayed flawless for 12 hours despite the summer heat! Highly recommend for luxury bridal services.",
      rating: 5
    },
    {
      name: "Sneha Kapoor",
      time: "1 month ago",
      text: "The studio experience is out of this world. They really listen to what you want and elevate it to a Vogue-cover level. I felt so confident on my reception night.",
      rating: 5
    },
    {
      name: "Ananya Desai",
      time: "2 months ago",
      text: "I did the 4-week pre-bridal package and my skin has never looked better. The bridal makeup was just the cherry on top. Worth every penny.",
      rating: 5
    },
    {
      name: "Roshni Patel",
      time: "3 months ago",
      text: "The destination package is a lifesaver. The team travelled with us to Goa and handled multiple looks for me and my family perfectly. True professionals.",
      rating: 5
    }
  ];

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-6 max-w-6xl">
        
        {/* Google Stats Header */}
        <div className="flex flex-col md:flex-row items-center justify-between border-b border-[var(--color-brand-text)]/10 pb-12 mb-16 gap-8">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl text-[var(--color-brand-text)] mb-4">Google Reviews</h2>
            <div className="flex items-center gap-4">
              <span className="font-serif text-5xl text-[var(--color-brand-secondary)]">5.0</span>
              <div>
                <div className="flex gap-1 text-[var(--color-brand-secondary)] mb-1">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" strokeWidth={0} />)}
                </div>
                <p className="font-sans text-[10px] uppercase tracking-widest text-[var(--color-brand-text)]/50">Based on 142 Reviews</p>
              </div>
            </div>
          </div>
          <a href="#" className="font-sans text-[10px] uppercase tracking-widest text-white bg-[#4285F4] hover:bg-[#3367D6] px-8 py-3 transition-colors">
            Write a Review
          </a>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviews.map((review, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 border border-[var(--color-brand-text)]/5 bg-inner-luxury group hover:border-[var(--color-brand-secondary)]/30 transition-colors"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[var(--color-brand-text)]/5 flex items-center justify-center font-serif text-[var(--color-brand-text)]">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-sans text-xs font-bold text-[var(--color-brand-text)] mb-0.5">{review.name}</p>
                    <p className="font-sans text-[10px] text-[var(--color-brand-text)]/50">{review.time}</p>
                  </div>
                </div>
                <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" alt="Google" className="w-5 h-5 opacity-50 grayscale group-hover:grayscale-0 transition-all" />
              </div>
              <div className="flex gap-1 text-[#FBBC05] mb-4">
                {[...Array(review.rating)].map((_, i) => <Star key={i} size={12} fill="currentColor" strokeWidth={0} />)}
              </div>
              <p className="font-sans text-sm leading-relaxed text-[var(--color-brand-text)]/80">
                "{review.text}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
