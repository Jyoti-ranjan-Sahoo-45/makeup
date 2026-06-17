import InnerHero from "@/components/ui/InnerHero";
import FeaturedWorkCTA from "@/components/ui/FeaturedWorkCTA";
import LuxuryImage from "@/components/ui/LuxuryImage";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "Journal | Glamwave Luxury Makeup",
  description: "Bridal beauty trends, skincare advice, and behind-the-scenes stories from the Glamwave studio.",
};

const blogPosts = [
  {
    id: 1,
    title: "The Ultimate Pre-Bridal Skincare Timeline",
    category: "Skincare",
    date: "October 12, 2026",
    image: "/images/bridal-pastel.png",
    excerpt: "Achieving that coveted glass-skin glow doesn't happen overnight. Discover our 6-month timeline to flawless bridal skin.",
  },
  {
    id: 2,
    title: "Decoding the Royal Red Bridal Look",
    category: "Bridal Trends",
    date: "September 28, 2026",
    image: "/images/bridal-red.png",
    excerpt: "Why the classic crimson lip and subtle gold cut-crease remains the most requested look for destination palace weddings.",
  },
  {
    id: 3,
    title: "Airbrush vs. HD Makeup: What's Right For You?",
    category: "Beauty Guide",
    date: "September 15, 2026",
    image: "/images/hero-close.png",
    excerpt: "An in-depth guide to understanding the difference between High-Definition and Airbrush makeup techniques for your big day.",
  }
];

export default function BlogPage() {
  return (
    <>
      <InnerHero 
        title="The Journal" 
        subtitle="Insights, trends, and stories from the world of luxury bridal beauty."
        imageSrc="/images/studio.png"
      />
      
      <section className="py-24 md:py-32 bg-inner-luxury">
        <div className="container mx-auto px-6 max-w-6xl">
          
          <div className="text-center mb-20">
            <p className="font-sans text-[var(--color-brand-secondary)] uppercase tracking-[0.3em] text-[10px] mb-4">
              Latest Articles
            </p>
            <h2 className="font-serif text-3xl md:text-5xl text-[var(--color-brand-text)] mb-6">
              Editorial Insights
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {blogPosts.map((post) => (
              <article key={post.id} className="group cursor-pointer">
                <Link href="#" className="block">
                  <div className="w-full aspect-[4/5] relative overflow-hidden mb-6">
                    <LuxuryImage 
                      src={post.image} 
                      alt={post.title} 
                      className="w-full h-full"
                      overlayText="READ ARTICLE"
                    />
                  </div>
                  <div className="flex items-center gap-4 mb-4">
                    <span className="font-sans text-[9px] uppercase tracking-widest text-[var(--color-brand-secondary)]">{post.category}</span>
                    <span className="w-4 h-[1px] bg-[var(--color-brand-text)]/20" />
                    <span className="font-sans text-[9px] uppercase tracking-widest text-[var(--color-brand-text)]/50">{post.date}</span>
                  </div>
                  <h3 className="font-serif text-2xl text-[var(--color-brand-text)] mb-3 group-hover:text-[var(--color-brand-secondary)] transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="font-sans text-xs leading-relaxed text-[var(--color-brand-text)]/70 mb-6 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <span className="inline-flex items-center gap-2 text-[10px] font-sans uppercase tracking-widest text-[var(--color-brand-text)] group-hover:text-[var(--color-brand-secondary)] transition-colors">
                    Read More <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              </article>
            ))}
          </div>

        </div>
      </section>

      <FeaturedWorkCTA 
        title="Ready to start your bridal journey?" 
        imageSrc="/images/bridal-reception.png" 
        linkTo="/book"
        linkText="Consultation Inquiry"
      />
    </>
  );
}
