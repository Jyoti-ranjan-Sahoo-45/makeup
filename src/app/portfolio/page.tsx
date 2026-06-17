import InnerHero from "@/components/ui/InnerHero";
import LookbookGrid from "@/components/portfolio/LookbookGrid";
import InstagramMoments from "@/components/home/InstagramMoments";

export const metadata = {
  title: "The Lookbook | Glamwave Luxury Makeup",
  description: "A collection of timeless bridal transformations crafted for unforgettable moments.",
};

export default function PortfolioPage() {
  return (
    <>
      <InnerHero 
        title="The Lookbook" 
        subtitle="A collection of timeless bridal transformations crafted for unforgettable moments."
        imageSrc="/images/bridal-pastel.png"
      />
      <LookbookGrid />
      <InstagramMoments />
    </>
  );
}
