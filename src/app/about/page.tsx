import InnerHero from "@/components/ui/InnerHero";
import AboutStory from "@/components/about/AboutStory";
import Timeline from "@/components/about/Timeline";
import Philosophy from "@/components/home/Philosophy";
import FeaturedWorkCTA from "@/components/ui/FeaturedWorkCTA";

export const metadata = {
  title: "About The Artist | Glamwave Luxury Makeup",
  description: "Discover the journey and philosophy of Glamwave's lead artist.",
};

export default function AboutPage() {
  return (
    <>
      <InnerHero 
        title="The Artist" 
        subtitle="Crafting confidence, elegance, and timeless memories."
        imageSrc="/images/proud-artist.png"
      />
      <AboutStory />
      <Timeline />
      <Philosophy />
      <FeaturedWorkCTA 
        title="View My Signature Looks" 
        imageSrc="/images/bridal-pastel.png" 
      />
    </>
  );
}
