"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(pointer: fine)");
    setEnabled(media.matches);

    const onMove = (event: MouseEvent) =>
      setPosition({ x: event.clientX, y: event.clientY });
    window.addEventListener("mousemove", onMove);

    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  if (!enabled) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[70] hidden h-7 w-7 rounded-full border border-indigo-400/60 bg-indigo-300/15 backdrop-blur-sm md:block"
      animate={{ x: position.x - 14, y: position.y - 14 }}
      transition={{ type: "spring", damping: 35, stiffness: 420, mass: 0.2 }}
    />
  );
}
