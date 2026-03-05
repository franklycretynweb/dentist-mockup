"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";

export default function HygieneShowcase() {
  const [isMounted, setIsMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Pierwszy scroll do paralaksy tekstów i małego zdjęcia
  const { scrollYProgress: parallaxProgress } = useScroll({
    target: isMounted ? containerRef : undefined,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(parallaxProgress, [0, 1], [0, isMounted ? -100 : 0]);
  const y2 = useTransform(parallaxProgress, [0, 1], [0, isMounted ? 100 : 0]);

  // Drugi scroll do efektu "Reveal" szerokiego zdjęcia - bezpiecznie ignorowany w SSR
  const wideImageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: revealProgress } = useScroll({
    target: isMounted ? wideImageRef : undefined,
    offset: ["start 90%", "center 50%"],
  });

  const width = useTransform(revealProgress, [0, 1], ["90%", "100%"]);
  const borderRadius = useTransform(revealProgress, [0, 1], ["60px", "24px"]);
  const imageScale = useTransform(revealProgress, [0, 1], [1.1, 1]);

  return (
    <section ref={containerRef} className="w-full py-16 md:py-24 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-5 md:px-6">
        <div className="relative text-center mb-10">
          <motion.h2 
            style={{ x: y2 }}
            className="font-serif italic text-[72px] md:text-[110px] lg:text-[140px] leading-[0.9] tracking-[-0.03em] text-ink/[0.04] select-none whitespace-nowrap"
          >
            Supervision
          </motion.h2>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-serif text-[38px] md:text-[52px] leading-[1] tracking-[-0.02em] text-ink pointer-events-auto drop-shadow-md bg-white/40 backdrop-blur-[4px] px-6 py-2 rounded-2xl border border-white/60"
            >
              Higiena
            </motion.h3>
            <motion.div 
              style={{ y: y1 }}
              className="relative w-[180px] h-[120px] md:w-[220px] md:h-[150px] mt-4 rounded-[16px] overflow-hidden shadow-[0_24px_48px_rgba(20,19,18,0.15)] pointer-events-auto border-2 border-white interactive-hover group"
            >
              <Image
                src="/images/hygiene-small.webp"
                alt="Higiena"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              />
            </motion.div>
          </div>
        </div>

        <div className="h-24 md:h-32" />
      </div>

      <div ref={wideImageRef} className="w-full flex justify-center px-0 md:px-6">
        <motion.div 
          initial={{ borderRadius: "60px", width: "90%" }}
          whileInView={{ borderRadius: "24px", width: "100%" }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.2 }}
          className="relative aspect-[16/9] md:aspect-[1200/580] overflow-hidden shadow-[0_20px_60px_rgba(20,19,18,0.12)] interactive-hover hardware-accelerated"
        >
          <div className="absolute inset-0 w-full h-full">
            <Image
              src="/images/hygiene-wide.webp"
              alt="Pacjent w gabinecie"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-ink/5" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
