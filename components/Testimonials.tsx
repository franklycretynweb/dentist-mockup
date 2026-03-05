"use client";

import Image from "next/image";
import { testimonials } from "@/lib/content";
import Pill from "./ui/Pill";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export default function Testimonials() {
  return (
    <section id="opinie" className="w-full px-5 md:px-6 py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-14">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="font-serif text-[26px] md:text-[36px] lg:text-[40px] leading-[1.12] tracking-[-0.02em] max-w-[580px] mx-auto hardware-accelerated"
          >
            Świętujemy uśmiechy, po jednej{" "}
            <em className="font-serif italic">metamorfozie</em> na raz
          </motion.h2>
        </div>

        <div className="space-y-6">
          {testimonials.map((t, i) => {
            const reversed = i % 2 !== 0;
            return (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: "easeOut" }}
                key={t.name}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                <div
                  className={`bg-green rounded-[22px] p-8 md:p-10 flex flex-col justify-between min-h-[300px] group transition-colors duration-500 relative overflow-hidden interactive-hover ${
                    reversed ? "md:order-2" : ""
                  }`}
                >
                  {/* Organic Mesh effect on hover */}
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileHover={{ opacity: 1, scale: 1, rotate: 15 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="absolute top-[-20%] right-[-10%] w-[300px] h-[300px] rounded-full bg-green2 blur-3xl opacity-60 pointer-events-none z-0 hardware-accelerated"
                  />
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileHover={{ opacity: 1, scale: 1, rotate: -15 }}
                    transition={{ duration: 2, ease: "easeOut" }}
                    className="absolute bottom-[-10%] left-[-10%] w-[250px] h-[250px] rounded-full bg-emerald-900/40 blur-3xl opacity-60 pointer-events-none z-0 hardware-accelerated"
                  />

                  <div className="relative z-10">
                    <div className="text-white/20 mb-4 transform group-hover:scale-110 transition-transform duration-500 origin-left">
                      <Quote size={40} className="fill-white/10" />
                    </div>
                    <p className="text-[17px] md:text-[20px] text-white leading-[1.55] max-w-[380px]">
                      {t.quote}
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-8 relative z-10">
                    <Pill className="!bg-white/10 !border-white/15 !text-white/80 backdrop-blur-sm">
                      {t.name}
                    </Pill>
                    <button className="text-[12.5px] text-white/50 hover:text-white transition-colors cursor-pointer flex items-center gap-2 group-hover:translate-x-1 duration-300">
                      Umów wizytę <span className="text-[16px]">→</span>
                    </button>
                  </div>
                </div>

                <div
                  className={`relative rounded-[22px] overflow-hidden min-h-[300px] interactive-hover ${
                    reversed ? "md:order-1" : ""
                  }`}
                >
                  <motion.div 
                    whileHover={{ scale: 1.05 }} 
                    transition={{ duration: 0.8, ease: "easeOut" }} 
                    className="w-full h-full"
                  >
                    <Image
                      src={t.image}
                      alt={t.name}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                    <div className="absolute inset-0 bg-green/5 group-hover:bg-transparent transition-colors duration-500" />
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
