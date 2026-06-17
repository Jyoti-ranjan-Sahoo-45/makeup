export interface TestimonialItem {
  id: string;
  brideName: string;
  weddingDate: string;
  review: string;
  image: string;
  videoId?: string;
}

export const testimonialsData: TestimonialItem[] = [
  {
    id: "t1",
    brideName: "Ananya Sharma",
    weddingDate: "November 14, 2025",
    review: "The Glamwave team made me feel like royalty. The makeup lasted flawlessly through my 12-hour wedding and reception. It was exactly the timeless look I dreamed of.",
    image: "/images/bridal-red.png"
  },
  {
    id: "t2",
    brideName: "Priya Patel",
    weddingDate: "January 22, 2026",
    review: "Absolutely breathtaking experience. They understood my vision for a modern, minimal bridal look and executed it with such precision. The products felt so light and luxurious.",
    image: "/images/bridal-pastel.png"
  },
  {
    id: "t3",
    brideName: "Meera Reddy",
    weddingDate: "March 05, 2026",
    review: "From the consultation to the final touch-up, everything was handled with extreme professionalism. I received endless compliments on my South Indian bridal transformation.",
    image: "/images/bridal-south.png"
  }
];
