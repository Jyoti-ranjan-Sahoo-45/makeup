import InnerHero from "@/components/ui/InnerHero";
import AcademyCurriculum from "@/components/academy/AcademyCurriculum";
import Transformation from "@/components/home/Transformation";
import FeaturedWorkCTA from "@/components/ui/FeaturedWorkCTA";

export const metadata = {
  title: "Glamwave Academy of Professional Beauty",
  description: "Learn signature Glamwave techniques, luxury client psychology, and premium brand positioning.",
};

export default function AcademyPage() {
  return (
    <>
      <InnerHero 
        title="The Academy" 
        subtitle="Glamwave Academy of Professional Beauty"
        imageSrc="/images/studio.png"
      />
      <AcademyCurriculum />
      <Transformation />
      <FeaturedWorkCTA 
        title="Student Success Stories" 
        imageSrc="/images/proud-artist.png" 
        linkTo="/testimonials"
        linkText="Read Reviews"
      />
    </>
  );
}
