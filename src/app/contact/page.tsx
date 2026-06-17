import InnerHero from "@/components/ui/InnerHero";
import ContactForm from "@/components/contact/ContactForm";

export const metadata = {
  title: "Contact | Glamwave Luxury Makeup",
  description: "Get in touch with the Glamwave luxury makeup studio and academy.",
};

export default function ContactPage() {
  return (
    <>
      <InnerHero 
        title="Contact" 
        subtitle="Let us bring your vision to life."
        imageSrc="/images/studio.png"
      />
      <ContactForm />
    </>
  );
}
