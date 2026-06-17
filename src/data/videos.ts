export interface VideoItem {
  id: string;
  title: string;
  url: string;
  poster: string;
  category: 'Hero' | 'BTS' | 'Reaction' | 'Process';
  duration: string;
}

export const videoData: VideoItem[] = [
  {
    id: "v1",
    title: "Cinematic Bridal Experience",
    url: "https://www.w3schools.com/html/mov_bbb.mp4", // Replace with actual luxury video URL
    poster: "https://images.unsplash.com/photo-1595959648942-1e9efaf55a82?q=80&w=1920&auto=format&fit=crop",
    category: "Hero",
    duration: "1:45"
  },
  {
    id: "v2",
    title: "The Getting Ready Process",
    url: "https://www.w3schools.com/html/mov_bbb.mp4",
    poster: "https://images.unsplash.com/photo-1621013145452-f1f3131c93a9?q=80&w=1200&auto=format&fit=crop",
    category: "Process",
    duration: "0:45"
  },
  {
    id: "v3",
    title: "First Look Reaction",
    url: "https://www.w3schools.com/html/mov_bbb.mp4",
    poster: "https://images.unsplash.com/photo-1583939000570-8e1cb1dc81f6?q=80&w=1200&auto=format&fit=crop",
    category: "Reaction",
    duration: "1:20"
  }
];
