"use client";

import Image from "next/image";
import { teamMembers } from "@/lib/content";
import Card from "./ui/Card";
import { motion } from "framer-motion";
import { Calendar } from "lucide-react";

export default function Team() {
  return (
    <section className="w-full px-5 md:px-6 py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-14">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="font-serif text-[28px] md:text-[38px] lg:text-[42px] leading-[1.1] tracking-[-0.02em] max-w-[560px] mx-auto hardware-accelerated"
          >
            Opieka zaczyna się od{" "}
            <em className="font-serif italic">właściwych</em> ludzi
          </motion.h2>
        </div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{
            visible: { transition: { staggerChildren: 0.2 } },
            hidden: {},
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {teamMembers.map((member) => (
            <motion.div key={member.name} variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } }}>
              <Card className="overflow-hidden group cursor-pointer hover:shadow-xl transition-shadow duration-500 interactive-hover">
                <div className="relative aspect-[5/6] w-full overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover group-hover:scale-105 group-hover:saturate-150 transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
                    unoptimized
                  />
                  {/* Ciemny gradient od dołu, pojawia się przy najeżdżaniu */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Przycisk wysuwający się z dołu zdjęcia */}
                  <div className="absolute bottom-0 left-0 w-full p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]">
                    <button className="w-full bg-white/90 backdrop-blur-md text-ink text-[13px] font-medium py-3 rounded-full flex items-center justify-center gap-2 hover:bg-white transition-colors">
                      <Calendar size={14} /> Umów wizytę
                    </button>
                  </div>
                </div>
                
                <div className="p-6 relative bg-card transition-colors duration-500 group-hover:bg-softYellow/20 z-10">
                  <h3 className="text-[16px] font-semibold text-ink leading-tight">
                    {member.name}
                  </h3>
                  <p className="text-[13.5px] text-muted mt-1">{member.role}</p>
                  <p className="text-[12px] text-muted/60 mt-1.5 font-medium tracking-wide uppercase">
                    {member.experience}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
