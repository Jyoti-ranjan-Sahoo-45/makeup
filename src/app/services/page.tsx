import InnerHero from "@/components/ui/InnerHero";
import LuxuryCatalogue from "@/components/services/LuxuryCatalogue";
import Transformation from "@/components/home/Transformation";
import FeaturedWorkCTA from "@/components/ui/FeaturedWorkCTA";

export const metadata = {
  title: "The Experience | Glamwave Luxury Makeup",
  description: "Explore our curated luxury bridal makeup collections and experiences.",
};

export default function ServicesPage() {
  return (
    <>
      <InnerHero 
        title="The Experience" 
        subtitle="Meticulously crafted bridal collections for your most unforgettable moments."
        imageSrc="/images/bridal-red.png"
      />
      <LuxuryCatalogue />
      <Transformation />
      <FeaturedWorkCTA 
        title="See Our Brides Shine" 
        imageSrc="/images/bridal-south.png" 
        linkTo="/portfolio"
        linkText="Explore The Lookbook"
      />
    </>
  );
}
