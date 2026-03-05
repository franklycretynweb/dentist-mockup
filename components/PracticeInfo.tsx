"use client";

import Image from "next/image";
import { practiceFeatures } from "@/lib/content";
import Card from "./ui/Card";
import Pill from "./ui/Pill";
import { motion } from "framer-motion";
import { Clock, ClipboardList, SmilePlus } from "lucide-react";

const FeatureIcons = [Clock, ClipboardList, SmilePlus];

export default function PracticeInfo() {
  return (
    <section id="o-nas" className="w-full px-5 md:px-6 py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Pill className="mb-7">O gabinecie</Pill>
        </motion.div>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-serif text-[26px] md:text-[34px] lg:text-[38px] leading-[1.18] max-w-[680px] mx-auto tracking-[-0.02em]"
        >
          Nasz gabinet to nowoczesna przestrzeń i sprzęt, które wspierają{" "}
          <em className="font-serif italic">komfort</em> każdego dnia.
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-5 text-[15px] text-muted max-w-[480px] mx-auto leading-[1.7]"
        >
          Dbamy o spokój, higienę i ludzkie podejście.
        </motion.p>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{ visible: { transition: { staggerChildren: 0.15 } }, hidden: {} }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-14 hardware-accelerated"
        >
          {practiceFeatures.map((f, i) => {
            const Icon = FeatureIcons[i];
            return (
              <motion.div key={f.title} variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}>
                <Card className="text-left group hover:-translate-y-2 transition-transform duration-500 cursor-default">
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={f.image}
                      alt={f.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      unoptimized
                    />
                  </div>
                  <div className="p-6 bg-card">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-green/5 border border-green/10 text-green mb-4 group-hover:bg-green group-hover:text-white transition-colors duration-300">
                      <Icon size={16} />
                    </span>
                    <h3 className="text-[15px] font-semibold text-ink group-hover:text-green transition-colors">{f.title}</h3>
                    <p className="text-[13px] text-muted mt-2 leading-[1.6]">
                      {f.description}
                    </p>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
