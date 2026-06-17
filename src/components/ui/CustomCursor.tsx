"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorVariant, setCursorVariant] = useState("default");
  const [cursorText, setCursorText] = useState("");

  useEffect(() => {
    const mouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Look for data-cursor attributes in the element or its parents
      const cursorStateElement = target.closest('[data-cursor]');
      
      if (cursorStateElement) {
        const type = cursorStateElement.getAttribute('data-cursor') || 'hover';
        const text = cursorStateElement.getAttribute('data-cursor-text') || '';
        setCursorVariant(type);
        setCursorText(text);
      } else if (
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button')
      ) {
        setCursorVariant("hover");
        setCursorText("");
      } else {
        setCursorVariant("default");
        setCursorText("");
      }
    };

    window.addEventListener("mousemove", mouseMove);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", mouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  const variants = {
    default: {
      x: mousePosition.x - 8,
      y: mousePosition.y - 8,
      height: 16,
      width: 16,
      backgroundColor: "var(--color-brand-secondary)",
      mixBlendMode: "difference" as const,
      opacity: 1
    },
    hover: {
      x: mousePosition.x - 24,
      y: mousePosition.y - 24,
      height: 48,
      width: 48,
      backgroundColor: "var(--color-brand-secondary)",
      mixBlendMode: "difference" as const,
      opacity: 0.8
    },
    expand: {
      x: mousePosition.x - 40,
      y: mousePosition.y - 40,
      height: 80,
      width: 80,
      backgroundColor: "var(--color-brand-primary)",
      color: "var(--color-brand-text)",
      mixBlendMode: "normal" as const,
      opacity: 1
    },
    drag: {
      x: mousePosition.x - 40,
      y: mousePosition.y - 40,
      height: 80,
      width: 80,
      backgroundColor: "var(--color-brand-secondary)",
      color: "var(--color-brand-primary)",
      mixBlendMode: "normal" as const,
      opacity: 0.9
    }
  };

  return (
    <motion.div
      className="fixed top-0 left-0 z-[9999] rounded-full pointer-events-none flex items-center justify-center text-xs font-serif tracking-widest"
      variants={variants}
      animate={cursorVariant}
      transition={{ type: "spring", stiffness: 500, damping: 28, mass: 0.5 }}
    >
      {cursorText && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          {cursorText}
        </motion.span>
      )}
    </motion.div>
  );
}
