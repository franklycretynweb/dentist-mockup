"use client";

import Image from "next/image";
import Button from "./ui/Button";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";

export default function WellbeingSplit() {
  const [isMounted, setIsMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const { scrollYProgress } = useScroll({
    target: isMounted ? containerRef : undefined,
    offset: ["start end", "end start"],
  });

  // Marquee scroll effect based on user scroll
  const x = useTransform(scrollYProgress, [0, 1], ["0%", isMounted ? "-20%" : "0%"]);

  return (
    <section ref={containerRef} className="w-full px-5 md:px-6 py-6 overflow-hidden">
      <div className="max-w-[1200px] mx-auto">
        {/* Scrolling text marquee */}
        <div className="overflow-hidden py-8 mb-8">
          <motion.div 
            style={{ x }}
            className="flex whitespace-nowrap gap-6"
          >
            {[...Array(6)].map((_, i) => (
              <span
                key={i}
                className="font-serif italic text-[44px] md:text-[60px] lg:text-[76px] text-ink/[0.04] tracking-[-0.02em] select-none"
              >
                Dental Support&nbsp;&nbsp;|&nbsp;&nbsp;Comprehensive Care&nbsp;&nbsp;|&nbsp;&nbsp;
              </span>
            ))}
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="rounded-[24px] overflow-hidden grid grid-cols-1 lg:grid-cols-2 gap-0 bg-card border border-border shadow-[0_8px_32px_rgba(20,19,18,0.06)] hardware-accelerated"
        >
          {/* Left: Image */}
          <div className="relative min-h-[380px] lg:min-h-[480px] overflow-hidden group">
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="w-full h-full"
            >
              <Image
                src="/images/wellbeing-split.webp"
                alt="Zrelaksowana pacjentka"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>

          {/* Right: Text */}
          <div className="px-10 md:px-16 py-14 md:py-20 flex flex-col justify-center">
            <motion.h2 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="font-serif text-[26px] md:text-[34px] lg:text-[38px] leading-[1.12] tracking-[-0.02em]"
            >
              Twoje samopoczucie jest{" "}
              <em className="font-serif italic">najważniejsze</em>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="mt-5 text-[15px] text-muted leading-[1.7] max-w-[380px]"
            >
              Pracujemy spokojnie i czytelnie: diagnoza → plan → leczenie. Bez
              presji, z pełnym zrozumieniem.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <Button className="self-start mt-9 hover:scale-105 transition-transform duration-300">Umów konsultację</Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
