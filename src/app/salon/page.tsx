import InnerHero from "@/components/ui/InnerHero";
import SalonServices from "@/components/salon/SalonServices";
import FeaturedWorkCTA from "@/components/ui/FeaturedWorkCTA";

export const metadata = {
  title: "Luxury Salon | Glamwave",
  description: "Experience premium hair, skin, and pre-bridal services at the Glamwave Luxury Studio.",
};

export default function SalonPage() {
  return (
    <>
      <InnerHero 
        title="The Salon" 
        subtitle="Elevated care for hair, skin, and spirit."
        imageSrc="/images/bridal-pastel.png"
      />
      <SalonServices />
      <FeaturedWorkCTA 
        title="Ready for your transformation?" 
        imageSrc="/images/bridal-reception.png" 
        linkTo="/services"
        linkText="View Bridal Packages"
      />
    </>
  );
}
