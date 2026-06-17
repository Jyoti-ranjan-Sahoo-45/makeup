import HeroSequence from "@/components/home/HeroSequence";
import Philosophy from "@/components/home/Philosophy";
import BrandStory from "@/components/home/BrandStory";
import SignatureLooks from "@/components/home/SignatureLooks";
import Transformation from "@/components/home/Transformation";
import ExperienceTimeline from "@/components/home/ExperienceTimeline";
import Collections from "@/components/home/Collections";
import AcademyPreview from "@/components/home/AcademyPreview";
import Testimonials from "@/components/home/Testimonials";
import InstagramMoments from "@/components/home/InstagramMoments";
import BookingForm from "@/components/home/BookingForm";

export default function Home() {
  return (
    <>
      <HeroSequence />
      <Philosophy />
      <BrandStory />
      <SignatureLooks />
      <Transformation />
      <ExperienceTimeline />
      <Collections />
      <AcademyPreview />
      <Testimonials />
      <InstagramMoments />
      <BookingForm />
    </>
  );
}
