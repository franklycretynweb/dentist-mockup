"use client";

import Image from "next/image";
import Button from "./ui/Button";
import { greenBullets } from "@/lib/content";
import Pill from "./ui/Pill";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function GreenSplit() {
  return (
    <section className="w-full px-5 md:px-6 py-6">
      <div className="max-w-[1200px] mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="rounded-[24px] overflow-hidden grid grid-cols-1 lg:grid-cols-2 gap-0 min-h-[520px] hardware-accelerated"
        >
          {/* Left: green text z animowanym, organicznym tłem */}
          <div className="bg-green px-10 md:px-16 py-14 md:py-20 flex flex-col justify-center relative overflow-hidden">
            {/* Organic Aura Blobs */}
            <motion.div 
              animate={{ 
                rotate: [0, 90, 0], 
                scale: [1, 1.1, 1] 
              }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute top-[-30%] right-[-20%] w-[400px] h-[400px] rounded-full bg-green2/80 opacity-60 blur-3xl pointer-events-none hardware-accelerated" 
            />
            <motion.div 
              animate={{ 
                rotate: [0, -90, 0], 
                scale: [1, 1.1, 1] 
              }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute bottom-[-20%] left-[-10%] w-[350px] h-[350px] rounded-[40%_60%_70%_30%] bg-emerald-900/40 opacity-60 blur-3xl pointer-events-none hardware-accelerated" 
            />
            
            <motion.div
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.2, duration: 0.8 }}
               className="relative z-10"
            >
              <Pill className="self-start !bg-white/10 !border-white/15 !text-white/70 mb-7 backdrop-blur-sm">
                Nasze podejście
              </Pill>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="font-serif text-[30px] md:text-[38px] lg:text-[42px] leading-[1.08] text-white tracking-[-0.02em] relative z-10"
            >
              Oferujemy więcej
              <br />
              niż usługi
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="font-serif italic text-[20px] md:text-[24px] text-white/60 mt-3 tracking-[-0.01em] relative z-10"
            >
              dbamy o Twój uśmiech
            </motion.p>
            
            <ul className="mt-9 space-y-4 relative z-10">
              {greenBullets.map((b, i) => (
                <motion.li
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.6 }}
                  key={b}
                  className="flex items-center gap-3.5 text-[14.5px] text-white/85 group interactive-hover"
                >
                  <span className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-white/80 shrink-0 border border-white/20 group-hover:bg-white group-hover:text-green group-hover:border-white transition-all duration-300">
                    <Check size={14} strokeWidth={3} />
                  </span>
                  {b}
                </motion.li>
              ))}
            </ul>
            <motion.div
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.9, duration: 0.8 }}
               className="relative z-10"
            >
              <Button className="self-start mt-11 !bg-white !text-green hover:!bg-white/90 !px-8 !py-[14px] hover:scale-105 transition-transform duration-300">
                Sprawdź, jak pracujemy
              </Button>
            </motion.div>
          </div>

          {/* Right: photo */}
          <div className="relative min-h-[380px] lg:min-h-0 overflow-hidden interactive-hover">
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="w-full h-full"
            >
              <Image
                src="/images/green-split.webp"
                alt="Wnętrze gabinetu"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-green/10 pointer-events-none" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
