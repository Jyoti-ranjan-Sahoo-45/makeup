import InnerHero from "@/components/ui/InnerHero";
import GoogleReviews from "@/components/testimonials/GoogleReviews";
import Testimonials from "@/components/home/Testimonials";
import FeaturedWorkCTA from "@/components/ui/FeaturedWorkCTA";

export const metadata = {
  title: "Reviews & Testimonials | Glamwave Luxury Makeup",
  description: "See what our beautiful brides have to say about their Glamwave luxury experience.",
};

export default function ReviewsPage() {
  return (
    <>
      <InnerHero 
        title="Reviews" 
        subtitle="Trusted by over 500 brides worldwide."
        imageSrc="/images/bridal-reception.png"
      />
      <GoogleReviews />
      <Testimonials />
      <FeaturedWorkCTA 
        title="Ready for your transformation?" 
        imageSrc="/images/hero-close.png" 
        linkTo="/book"
        linkText="Check Availability"
      />
    </>
  );
}
