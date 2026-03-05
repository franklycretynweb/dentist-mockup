"use client";

import Image from "next/image";
import Button from "./ui/Button";
import { motion } from "framer-motion";
import { CircularBadge } from "./ui/Icons";

const fadeUp: any = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const staggerContainer: any = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

export default function Hero() {
  return (
    <section className="relative w-full min-h-[90vh] md:min-h-screen flex items-center pt-24 md:pt-0 overflow-hidden bg-bg">
      {/* Tło pod zdjęciem, które lekko wylewa się na środek ekranu */}
      <div className="absolute top-0 right-0 w-full lg:w-[45%] h-full bg-softYellow/30 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto w-full px-5 md:px-10 lg:px-16 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-0 items-center z-10">
        
        {/* Left: Typography & CTA */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col justify-center pt-10 lg:pt-0 lg:pr-16"
        >
          <motion.h1 
            variants={fadeUp} 
            className="font-serif text-[56px] sm:text-[68px] md:text-[80px] lg:text-[96px] xl:text-[110px] leading-[0.95] tracking-[-0.03em] text-ink"
          >
            Because
            <br />
            every <em className="font-serif italic text-green">smile</em>
            <br />
            matters
          </motion.h1>
          
          <motion.p variants={fadeUp} className="mt-8 text-[16px] md:text-[18px] leading-[1.6] text-muted max-w-[460px]">
            Your smile is more than just an expression; it's a reflection of your confidence, health, and happiness.
          </motion.p>
          
          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4 mt-10">
            <Button variant="dark">Book your appointment</Button>
            <Button variant="ghost">Learn more about us</Button>
          </motion.div>

          {/* New Trust Stats Layout */}
          <motion.div variants={fadeUp} className="flex flex-wrap md:flex-nowrap items-center gap-8 md:gap-14 mt-16 pt-10 border-t border-border/60">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border border-green flex items-center justify-center text-green text-[18px] font-serif italic">C</div>
              <div>
                <p className="text-[15px] font-semibold text-ink leading-tight">Healthy Smile</p>
                <p className="text-[12px] text-muted">Trusted by thousands</p>
              </div>
            </div>
            
            <div className="hidden md:block w-[1px] h-10 bg-border/60" />
            
            <div>
              <p className="text-[20px] font-bold text-ink leading-tight">100%</p>
              <p className="text-[12px] text-muted font-medium uppercase tracking-wider mt-0.5">Satisfaction</p>
            </div>
            
            <div className="hidden md:block w-[1px] h-10 bg-border/60" />
            
            <div>
              <p className="text-[20px] font-bold text-ink leading-tight">4.98</p>
              <div className="flex text-yellow-500 text-[10px] mt-1">★★★★★</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Right: Full Bleed Image with SVG Badge */}
        <div className="relative w-full h-[50vh] md:h-[600px] lg:h-[85vh] rounded-[32px] overflow-hidden lg:rounded-l-[40px] lg:rounded-r-none lg:-mr-16">
          <motion.div
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <Image
              src="/images/hero-main.webp"
              alt="Confident smile"
              fill
              className="object-cover"
              priority
            />
            {/* Delikatny gradient z dołu na mobile, by tekst był czytelny w razie czego */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent lg:hidden" />
          </motion.div>

          {/* Rotating SVG Badge */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.5, rotate: -45 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 1, duration: 1, ease: "easeOut" }}
            className="absolute bottom-8 right-8 lg:bottom-12 lg:left-[-60px] w-32 h-32 md:w-40 md:h-40 bg-white rounded-full flex items-center justify-center shadow-[0_20px_40px_rgba(0,0,0,0.1)] text-green z-20"
          >
            <CircularBadge text="• EXCELLENCE IN CARE • CLINOVA 2026" className="w-[85%] h-[85%]" />
          </motion.div>
        </div>

      </div>
    </section>
  );
}
