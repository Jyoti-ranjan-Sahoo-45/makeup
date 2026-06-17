import { galleryData } from "@/data/gallery";
import { notFound } from "next/navigation";
import InnerHero from "@/components/ui/InnerHero";
import FeaturedWorkCTA from "@/components/ui/FeaturedWorkCTA";
import Image from "next/image";

// Generate static params for all slugs
export function generateStaticParams() {
  return galleryData.map((item) => ({
    slug: item.slug,
  }));
}

export default async function PortfolioStoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const story = galleryData.find((item) => item.slug === resolvedParams.slug);

  if (!story || !story.details) {
    notFound();
  }

  // Find similar looks
  const similarLooks = galleryData.filter((item) => item.category === story.category && item.slug !== story.slug);

  return (
    <>
      <InnerHero 
        title={story.brideName || story.title} 
        subtitle={`${story.category} • ${story.weddingLocation}`}
        imageSrc={story.image}
      />

      {/* Story Content */}
      <section className="py-24 bg-inner-luxury">
        <div className="container mx-auto px-6 max-w-5xl">
          
          <div className="text-center mb-24">
            <p className="font-sans text-[var(--color-brand-secondary)] uppercase tracking-[0.3em] text-[10px] mb-4">
              The Vision
            </p>
            <h2 className="font-serif text-3xl md:text-5xl text-[var(--color-brand-text)] leading-relaxed max-w-4xl mx-auto">
              "{story.vision}"
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24 mb-32">
            {/* Image Detail */}
            <div className="relative aspect-[3/4] w-full">
              <Image 
                src={story.image} 
                alt={`${story.brideName} Bridal Look`} 
                fill 
                className="object-cover rounded-sm grayscale-[20%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-brand-primary)]/80 to-transparent" />
            </div>

            {/* Beauty Breakdown */}
            <div className="flex flex-col justify-center">
              <p className="font-sans text-[var(--color-brand-secondary)] uppercase tracking-[0.3em] text-[10px] mb-12">
                Beauty Breakdown
              </p>

              <div className="space-y-12">
                <div className="border-l border-[var(--color-brand-secondary)]/30 pl-6">
                  <h3 className="font-serif text-2xl text-[var(--color-brand-text)] mb-3">Hair Artistry</h3>
                  <p className="font-sans text-sm leading-relaxed text-[var(--color-brand-text)]/70">
                    {story.details.hair}
                  </p>
                </div>

                <div className="border-l border-[var(--color-brand-secondary)]/30 pl-6">
                  <h3 className="font-serif text-2xl text-[var(--color-brand-text)] mb-3">Makeup Formulation</h3>
                  <p className="font-sans text-sm leading-relaxed text-[var(--color-brand-text)]/70">
                    {story.details.makeup}
                  </p>
                </div>

                <div className="border-l border-[var(--color-brand-secondary)]/30 pl-6">
                  <h3 className="font-serif text-2xl text-[var(--color-brand-text)] mb-3">Jewellery Styling</h3>
                  <p className="font-sans text-sm leading-relaxed text-[var(--color-brand-text)]/70">
                    {story.details.jewellery}
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Similar Looks CTA */}
      <FeaturedWorkCTA 
        title="Reserve Your Bridal Look" 
        imageSrc={similarLooks.length > 0 ? similarLooks[0].image : "/images/bridal-reception.png"} 
        linkTo="/book"
        linkText="Consultation Inquiry"
      />
    </>
  );
}
