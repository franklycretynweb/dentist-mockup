"use client";

import Image from "next/image";
import { treatments } from "@/lib/content";
import Card from "./ui/Card";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowRightCircle } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback } from "react";

const containerVariants: any = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants: any = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: "easeOut" } 
  },
};

export default function Treatments() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    align: "start",
    dragFree: true,
    containScroll: "trimSnaps"
  });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <section id="uslugi" className="w-full px-5 md:px-6 py-4">
      <div className="max-w-[1200px] mx-auto">
        <div className="bg-softYellow rounded-[24px] px-8 md:px-14 py-14 md:py-18 overflow-hidden relative">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <motion.h2 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="font-serif text-[28px] md:text-[36px] lg:text-[40px] leading-[1.1] max-w-[500px] tracking-[-0.02em] hardware-accelerated"
            >
              Poznaj pełen zakres leczenia{" "}
              <em className="font-serif italic">stomatologicznego</em>
            </motion.h2>
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex items-center gap-2 hardware-accelerated"
            >
              <button 
                onClick={scrollPrev}
                className="w-11 h-11 rounded-full bg-white border border-border flex items-center justify-center text-ink hover:bg-green hover:text-white hover:scale-105 transition-all duration-300 shadow-sm"
              >
                <ArrowLeft size={18} />
              </button>
              <button 
                onClick={scrollNext}
                className="w-11 h-11 rounded-full bg-white border border-border flex items-center justify-center text-ink hover:bg-green hover:text-white hover:scale-105 transition-all duration-300 shadow-sm"
              >
                <ArrowRight size={18} />
              </button>
            </motion.div>
          </div>

          {/* Embla Carousel */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="overflow-visible" 
            ref={emblaRef}
          >
            <div className="flex gap-5 cursor-grab active:cursor-grabbing interactive-hover">
              {treatments.map((t) => (
                <motion.div 
                  key={t.title} 
                  variants={cardVariants}
                  className="flex-[0_0_100%] sm:flex-[0_0_48%] lg:flex-[0_0_30%] min-w-0"
                >
                  <Card className="bg-card flex flex-col h-full group hover:shadow-[0_12px_40px_rgba(20,19,18,0.1)] transition-shadow duration-500 pointer-events-none select-none">
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <Image
                        src={t.image}
                        alt={t.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
                        unoptimized
                        draggable={false}
                      />
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="text-[14.5px] font-semibold text-ink leading-tight group-hover:text-green transition-colors">
                        {t.title}
                      </h3>
                      <p className="text-[13px] text-muted mt-1.5 leading-relaxed flex-1">
                        {t.description}
                      </p>
                      <div className="mt-4 self-start flex items-center gap-1.5 text-[12.5px] text-green font-medium">
                        Zobacz szczegóły 
                        <ArrowRightCircle size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
