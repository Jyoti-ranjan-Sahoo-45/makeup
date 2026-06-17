"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft } from "lucide-react";

export default function ConciergeForm() {
  const [step, setStep] = useState(1);
  const totalSteps = 4;

  const nextStep = () => {
    if (step < totalSteps) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    nextStep(); // Move to confirmation step
  };

  return (
    <section className="py-24 bg-inner-luxury">
      <div className="container mx-auto px-6 max-w-3xl">
        
        <div className="text-center mb-16">
          <p className="font-sans text-[var(--color-brand-secondary)] uppercase tracking-[0.3em] text-[10px] mb-4">
            Private Consultation
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-[var(--color-brand-text)] mb-6">
            Your Wedding Experience
          </h2>
          <p className="font-sans text-sm text-[var(--color-brand-text)]/70">
            Please share the details of your special day. A member of our concierge team will respond within 24 hours.
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="flex items-center justify-center gap-2 mb-16">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center gap-2">
              <div 
                className={`w-3 h-3 rounded-full transition-colors duration-500 ${
                  step >= i ? 'bg-[var(--color-brand-secondary)]' : 'border border-[var(--color-brand-text)]/20'
                }`}
              />
              {i < 4 && (
                <div 
                  className={`w-12 h-[1px] transition-colors duration-500 ${
                    step > i ? 'bg-[var(--color-brand-secondary)]' : 'bg-[var(--color-brand-text)]/10'
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Form Container */}
        <div className="bg-white p-8 md:p-12 shadow-sm border border-[var(--color-brand-text)]/5 relative overflow-hidden min-h-[400px]">
          <form onSubmit={handleSubmit}>
            <AnimatePresence mode="wait">
              
              {/* STEP 1: About You */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="font-serif text-2xl text-[var(--color-brand-text)] mb-8">01. About You</h3>
                  <div className="space-y-6">
                    <div>
                      <label className="font-sans text-[10px] uppercase tracking-widest text-[var(--color-brand-text)]/70 block mb-2">Full Name</label>
                      <input required type="text" className="w-full bg-transparent border-b border-[var(--color-brand-text)]/20 py-3 text-sm focus:outline-none focus:border-[var(--color-brand-secondary)] transition-colors" placeholder="e.g. Aanya Sharma" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="font-sans text-[10px] uppercase tracking-widest text-[var(--color-brand-text)]/70 block mb-2">Email Address</label>
                        <input required type="email" className="w-full bg-transparent border-b border-[var(--color-brand-text)]/20 py-3 text-sm focus:outline-none focus:border-[var(--color-brand-secondary)] transition-colors" placeholder="you@example.com" />
                      </div>
                      <div>
                        <label className="font-sans text-[10px] uppercase tracking-widest text-[var(--color-brand-text)]/70 block mb-2">Phone Number</label>
                        <input required type="tel" className="w-full bg-transparent border-b border-[var(--color-brand-text)]/20 py-3 text-sm focus:outline-none focus:border-[var(--color-brand-secondary)] transition-colors" placeholder="+91 XXXXX XXXXX" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* STEP 2: Wedding Details */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="font-serif text-2xl text-[var(--color-brand-text)] mb-8">02. Wedding Details</h3>
                  <div className="space-y-6">
                    <div>
                      <label className="font-sans text-[10px] uppercase tracking-widest text-[var(--color-brand-text)]/70 block mb-2">Wedding Date</label>
                      <input required type="date" className="w-full bg-transparent border-b border-[var(--color-brand-text)]/20 py-3 text-sm focus:outline-none focus:border-[var(--color-brand-secondary)] transition-colors" />
                    </div>
                    <div>
                      <label className="font-sans text-[10px] uppercase tracking-widest text-[var(--color-brand-text)]/70 block mb-2">Location / Venue</label>
                      <input required type="text" className="w-full bg-transparent border-b border-[var(--color-brand-text)]/20 py-3 text-sm focus:outline-none focus:border-[var(--color-brand-secondary)] transition-colors" placeholder="e.g. Taj Lake Palace, Udaipur" />
                    </div>
                    <div>
                      <label className="font-sans text-[10px] uppercase tracking-widest text-[var(--color-brand-text)]/70 block mb-2">Number of Events Requiring Makeup</label>
                      <select className="w-full bg-transparent border-b border-[var(--color-brand-text)]/20 py-3 text-sm focus:outline-none focus:border-[var(--color-brand-secondary)] transition-colors">
                        <option>Just the Wedding</option>
                        <option>Wedding + Reception</option>
                        <option>Multiple Events (Haldi, Mehendi, Wedding, Reception)</option>
                      </select>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* STEP 3: Bridal Style */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="font-serif text-2xl text-[var(--color-brand-text)] mb-8">03. Your Bridal Vision</h3>
                  <div className="space-y-6">
                    <div>
                      <label className="font-sans text-[10px] uppercase tracking-widest text-[var(--color-brand-text)]/70 block mb-2">Preferred Look Style</label>
                      <select className="w-full bg-transparent border-b border-[var(--color-brand-text)]/20 py-3 text-sm focus:outline-none focus:border-[var(--color-brand-secondary)] transition-colors">
                        <option>Royal Traditional</option>
                        <option>Modern Minimalist</option>
                        <option>South Indian Classic</option>
                        <option>Evening Glamour</option>
                        <option>Undecided / Need Consultation</option>
                      </select>
                    </div>
                    <div>
                      <label className="font-sans text-[10px] uppercase tracking-widest text-[var(--color-brand-text)]/70 block mb-2">Anything else we should know?</label>
                      <textarea rows={3} className="w-full bg-transparent border-b border-[var(--color-brand-text)]/20 py-3 text-sm focus:outline-none focus:border-[var(--color-brand-secondary)] transition-colors resize-none" placeholder="Tell us about your outfit colors, skin type, or any specific requirements..."></textarea>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* STEP 4: Confirmation */}
              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 rounded-full bg-[var(--color-brand-secondary)]/10 flex items-center justify-center mx-auto mb-6">
                    <span className="font-serif text-3xl text-[var(--color-brand-secondary)]">G</span>
                  </div>
                  <h3 className="font-serif text-3xl text-[var(--color-brand-text)] mb-4">Request Received</h3>
                  <p className="font-sans text-sm leading-relaxed text-[var(--color-brand-text)]/70 max-w-md mx-auto">
                    Thank you for sharing your wedding details. Our concierge team will review your request and contact you within 24 hours to confirm availability and discuss the next steps.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation Buttons */}
            {step < 4 && (
              <div className="flex items-center justify-between mt-16 pt-8 border-t border-[var(--color-brand-text)]/10">
                <button
                  type="button"
                  onClick={prevStep}
                  disabled={step === 1}
                  className={`font-sans text-[10px] uppercase tracking-widest flex items-center gap-2 transition-opacity ${step === 1 ? 'opacity-0 pointer-events-none' : 'opacity-100 hover:text-[var(--color-brand-secondary)]'}`}
                >
                  <ArrowLeft size={14} /> Back
                </button>
                
                {step < 3 ? (
                  <button
                    type="button"
                    onClick={nextStep}
                    className="group inline-flex items-center gap-4 bg-[var(--color-brand-text)] text-white px-8 py-3 font-sans text-[10px] uppercase tracking-widest hover:bg-[var(--color-brand-secondary)] transition-colors relative overflow-hidden"
                  >
                    <span className="relative z-10">Next Step</span>
                    <ArrowRight size={14} className="relative z-10 group-hover:translate-x-1 transition-transform" />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[sweep_1s_ease-in-out]" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="group inline-flex items-center gap-4 bg-[var(--color-brand-secondary)] text-white px-8 py-3 font-sans text-[10px] uppercase tracking-widest hover:bg-[#b89552] transition-colors relative overflow-hidden"
                  >
                    <span className="relative z-10">Submit Request</span>
                    <ArrowRight size={14} className="relative z-10 group-hover:translate-x-1 transition-transform" />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[sweep_1s_ease-in-out]" />
                  </button>
                )}
              </div>
            )}
          </form>
        </div>

      </div>
    </section>
  );
}
