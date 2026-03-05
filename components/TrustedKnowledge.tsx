"use client";

import Image from "next/image";
import { articles } from "@/lib/content";
import Card from "./ui/Card";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function TrustedKnowledge() {
  return (
    <section className="w-full px-5 md:px-6 py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="font-serif text-[26px] md:text-[34px] lg:text-[38px] leading-[1.12] tracking-[-0.02em] hardware-accelerated"
          >
            Zaufana wiedza od{" "}
            <em className="font-serif italic">profesjonalistów</em>
          </motion.h2>
        </div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{
            visible: { transition: { staggerChildren: 0.15 } },
            hidden: {},
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {articles.map((a) => (
            <motion.div key={a.title} variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } }}>
              <Card className="overflow-hidden group cursor-pointer hover:shadow-[0_16px_40px_rgba(20,19,18,0.08)] transition-all duration-500 hover:-translate-y-1 bg-card">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={a.image}
                    alt={a.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/10 transition-colors duration-500" />
                </div>
                <div className="p-6">
                  <h3 className="text-[15px] font-semibold text-ink leading-snug group-hover:text-green transition-colors">
                    {a.title}
                  </h3>
                  <div className="mt-4 flex items-center gap-2 text-[12.5px] text-green font-medium">
                    Czytaj artykuł
                    <ArrowRight size={14} className="-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300" />
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
