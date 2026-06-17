import InnerHero from "@/components/ui/InnerHero";
import FeaturedBrideStory from "@/components/testimonials/FeaturedBrideStory";
import Testimonials from "@/components/home/Testimonials";
import InstagramMoments from "@/components/home/InstagramMoments";
import FeaturedWorkCTA from "@/components/ui/FeaturedWorkCTA";

export const metadata = {
  title: "Love Stories | Glamwave Luxury Makeup",
  description: "Read the experiences of our real brides.",
};

export default function TestimonialsPage() {
  return (
    <>
      <InnerHero 
        title="Love Stories" 
        subtitle="Creating confidence and unforgettable memories."
        imageSrc="/images/hero-close.png"
      />
      <FeaturedBrideStory />
      <Testimonials />
      <InstagramMoments />
      <FeaturedWorkCTA 
        title="Reserve Your Bridal Date" 
        imageSrc="/images/studio.png" 
        linkTo="/book"
        linkText="Check Availability"
      />
    </>
  );
}
