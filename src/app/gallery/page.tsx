import InnerHero from "@/components/ui/InnerHero";
import LookbookGrid from "@/components/portfolio/LookbookGrid";
import FeaturedWorkCTA from "@/components/ui/FeaturedWorkCTA";

export const metadata = {
  title: "Bridal Gallery | Glamwave Luxury Makeup",
  description: "View all signature bridal transformations by Glamwave.",
};

export default function GalleryPage() {
  return (
    <>
      <InnerHero 
        title="The Gallery" 
        subtitle="Every bride is a masterpiece."
        imageSrc="/images/bridal-south.png"
      />
      <LookbookGrid />
      <FeaturedWorkCTA 
        title="Ready to book your look?" 
        imageSrc="/images/studio.png" 
        linkTo="/book"
        linkText="Consultation Inquiry"
      />
    </>
  );
}
