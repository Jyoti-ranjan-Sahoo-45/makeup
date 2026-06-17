import InnerHero from "@/components/ui/InnerHero";
import FaqAccordion from "@/components/faq/FaqAccordion";
import FeaturedWorkCTA from "@/components/ui/FeaturedWorkCTA";

export const metadata = {
  title: "FAQ | Glamwave Luxury Makeup",
  description: "Frequently asked questions about our luxury bridal makeup and styling services.",
};

export default function FaqPage() {
  return (
    <>
      <InnerHero 
        title="FAQ" 
        subtitle="Important details regarding bookings, trials, and travel."
        imageSrc="/images/hero-close.png"
      />
      <FaqAccordion />
      <FeaturedWorkCTA 
        title="Have more questions?" 
        imageSrc="/images/studio.png" 
        linkTo="/contact"
        linkText="Contact The Studio"
      />
    </>
  );
}
