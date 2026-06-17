import Image from "next/image";
import { ReactNode } from "react";

interface LuxuryImageProps {
  src: string;
  alt: string;
  className?: string;
  overlayText?: string;
  priority?: boolean;
}

export default function LuxuryImage({ src, alt, className = "", overlayText = "VIEW STORY", priority = false }: LuxuryImageProps) {
  return (
    <div className={`relative overflow-hidden group cursor-pointer ${className}`} data-cursor="hover">
      {/* Image with Scale Hover */}
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      
      {/* Dark Overlay on Hover */}
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500 ease-out" />
      
      {/* Text Overlay on Hover */}
      {overlayText && (
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out">
          <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-white border border-white/30 px-6 py-2 backdrop-blur-sm">
            {overlayText}
          </span>
        </div>
      )}
    </div>
  );
}
