import InnerHero from "@/components/ui/InnerHero";
import ConciergeForm from "@/components/book/ConciergeForm";
import { MapPin, Phone, MessageSquare } from "lucide-react";

export const metadata = {
  title: "Reserve Your Date | Glamwave Luxury Makeup",
  description: "Book your exclusive luxury bridal makeup consultation with Glamwave.",
};

export default function BookPage() {
  return (
    <>
      <InnerHero 
        title="Reserve Your Date" 
        subtitle="Begin your journey to timeless bridal beauty."
        imageSrc="/images/studio.png"
      />
      
      <ConciergeForm />

      {/* Studio Location & WhatsApp CTA */}
      <section className="py-24 bg-[var(--color-brand-primary)] border-t border-[var(--color-brand-text)]/5">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            
            {/* Location */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
              <div className="w-16 h-16 rounded-full border border-[var(--color-brand-secondary)] flex items-center justify-center mb-8">
                <MapPin className="text-[var(--color-brand-secondary)]" size={24} strokeWidth={1} />
              </div>
              <h3 className="font-serif text-3xl text-[var(--color-brand-text)] mb-4">The Studio</h3>
              <p className="font-sans text-sm leading-relaxed text-[var(--color-brand-text)]/70 mb-6">
                123 Luxury Avenue, Upper Level<br />
                Mumbai, Maharashtra 400001<br />
                India
              </p>
              <p className="font-sans text-[10px] uppercase tracking-widest text-[var(--color-brand-secondary)]">
                By Appointment Only
              </p>
            </div>

            {/* Direct Contact */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
              <div className="w-16 h-16 rounded-full border border-[var(--color-brand-secondary)] flex items-center justify-center mb-8">
                <Phone className="text-[var(--color-brand-secondary)]" size={24} strokeWidth={1} />
              </div>
              <h3 className="font-serif text-3xl text-[var(--color-brand-text)] mb-4">Direct Inquiry</h3>
              <p className="font-sans text-sm leading-relaxed text-[var(--color-brand-text)]/70 mb-8">
                For urgent inquiries or destination wedding availability, please reach out directly to our concierge.
              </p>
              
              <a 
                href="https://wa.me/910000000000" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-4 bg-[#25D366] text-white px-8 py-4 font-sans text-[10px] uppercase tracking-widest hover:bg-[#20bd5a] transition-colors relative overflow-hidden"
              >
                <span className="relative z-10">Chat on WhatsApp</span>
                <MessageSquare size={16} className="relative z-10" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[sweep_1s_ease-in-out]" />
              </a>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
