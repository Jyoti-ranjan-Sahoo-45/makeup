export interface ServicePackage {
  id: string;
  title: string;
  description: string;
  features: string[];
  priceRange?: string;
  duration?: string;
  image: string;
}

export const servicesData: ServicePackage[] = [
  {
    id: "s1",
    title: "Royal Bridal Experience",
    description: "Designed for brides who want timeless elegance with an editorial finish. This signature collection ensures you look flawless from the morning rituals to the final pheras.",
    features: [
      "Signature HD/Airbrush Makeup",
      "Advanced Structural Hair Styling",
      "Editorial Draping & Jewellery Setting",
      "Premium Mink Lashes",
      "Bridal Touch-up Kit"
    ],
    priceRange: "₹35,000 - ₹50,000",
    duration: "3.5 - 4 Hours",
    image: "/images/bridal-red.png"
  },
  {
    id: "s2",
    title: "The Reception Glamour",
    description: "A sophisticated, high-glamour look perfect for evening lights. Focuses on glowing, glass-like skin, soft smoky eyes, and modern silhouettes.",
    features: [
      "Glass Skin Preparation",
      "Evening Glamour Airbrush",
      "Modern Hollywood Waves or Updo",
      "Styling Consultation",
      "On-site Touchups (Optional)"
    ],
    priceRange: "₹25,000 - ₹35,000",
    duration: "2.5 - 3 Hours",
    image: "/images/bridal-reception.png"
  },
  {
    id: "s3",
    title: "Destination Bridal Package",
    description: "Uncompromised luxury, wherever your love story takes you. Our elite team travels with you to ensure consistent, flawless beauty across all your wedding events.",
    features: [
      "Multiple Custom Looks (Haldi, Mehendi, Wedding)",
      "Full Event Coverage & Standby",
      "Bridal Party Styling Included",
      "Dedicated Assistant Team",
      "Travel & Accommodation Inclusive"
    ],
    priceRange: "Custom Pricing",
    duration: "Multi-Day Coverage",
    image: "/images/hero-close.png"
  }
];
