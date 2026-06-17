import Link from "next/link";
import { ArrowRight } from "lucide-react";
import LuxuryImage from "@/components/ui/LuxuryImage";

interface FeaturedWorkCTAProps {
  title?: string;
  imageSrc?: string;
  linkTo?: string;
  linkText?: string;
}

export default function FeaturedWorkCTA({
  title = "Explore The Lookbook",
  imageSrc = "/images/bridal-red.png",
  linkTo = "/portfolio",
  linkText = "View Portfolio"
}: FeaturedWorkCTAProps) {
  return (
    <section className="py-24 bg-[var(--color-brand-primary)] border-t border-[var(--color-brand-text)]/5">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col md:flex-row items-center gap-12">
          
          <div className="w-full md:w-1/2">
            <p className="font-sans text-[var(--color-brand-secondary)] uppercase tracking-[0.3em] text-[10px] mb-4">
              Featured Work
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-[var(--color-brand-text)] mb-8">
              {title}
            </h2>
            <Link 
              href={linkTo}
              className="inline-flex items-center gap-4 text-xs font-sans uppercase tracking-widest text-[var(--color-brand-text)] hover:text-[var(--color-brand-secondary)] transition-colors group"
            >
              {linkText}
              <div className="w-10 h-10 rounded-full border border-[var(--color-brand-text)]/20 flex items-center justify-center group-hover:border-[var(--color-brand-secondary)] transition-colors">
                <ArrowRight size={16} strokeWidth={1} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </div>

          <div className="w-full md:w-1/2">
            <Link href={linkTo} className="block w-full aspect-[4/3]">
              <LuxuryImage 
                src={imageSrc} 
                alt="Featured Work" 
                className="w-full h-full rounded-sm"
              />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
