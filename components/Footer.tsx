"use client";

import { navLinks } from "@/lib/content";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer id="kontakt" className="w-full px-5 md:px-6 py-4 pb-6 relative z-10 bg-bg">
      <div className="max-w-[1200px] mx-auto">
        <div className="bg-green rounded-[24px] px-8 md:px-14 py-14 md:py-18 relative overflow-hidden">
          {/* Dekoreacyjne kółka tła */}
          <div className="absolute top-[-30%] right-[-10%] w-[500px] h-[500px] rounded-full bg-white/5 blur-[80px] pointer-events-none" />
          <div className="absolute bottom-[-30%] left-[-10%] w-[300px] h-[300px] rounded-full bg-white/5 blur-[60px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr_380px] gap-12 lg:gap-10 relative z-10">
            {/* Left column */}
            <div>
              <div className="font-serif text-[28px] font-bold text-white tracking-tight mb-6">
                Clinova
              </div>
              <p className="text-[14px] text-white/60 leading-[1.7]">
                ul. Przykładowa 12
                <br />
                00-000 Warszawa
              </p>
              <div className="mt-6 space-y-2">
                <a href="tel:+48000000000" className="block text-[14px] text-white/60 hover:text-white transition-colors">
                  +48 000 000 000
                </a>
                <a href="mailto:kontakt@clinova.pl" className="block text-[14px] text-white/60 hover:text-white transition-colors">
                  kontakt@clinova.pl
                </a>
              </div>
            </div>

            {/* Links column */}
            <div>
              <h4 className="text-[12px] text-white/35 uppercase tracking-[0.08em] mb-6 font-semibold">
                Nawigacja
              </h4>
              <ul className="space-y-4">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[14px] text-white/60 hover:text-white transition-colors duration-200 flex items-center gap-2 group"
                    >
                      <ArrowRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Booking form */}
            <div className="bg-white/[0.04] rounded-[24px] p-8 border border-white/10 backdrop-blur-md">
              <h3 className="text-[18px] font-semibold text-white mb-6 tracking-tight">
                Umów wizytę
              </h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="text"
                  placeholder="Imię"
                  className="w-full bg-white/5 border border-white/10 rounded-[14px] px-4 py-3.5 text-[14px] text-white placeholder:text-white/40 outline-none focus:border-white/30 focus:bg-white/10 transition-all"
                />
                <input
                  type="tel"
                  placeholder="Telefon"
                  className="w-full bg-white/5 border border-white/10 rounded-[14px] px-4 py-3.5 text-[14px] text-white placeholder:text-white/40 outline-none focus:border-white/30 focus:bg-white/10 transition-all"
                />
                <button
                  type="submit"
                  className="w-full bg-white text-green font-semibold rounded-[999px] px-6 py-4 text-[14.5px] hover:bg-white/90 hover:scale-[1.02] transition-all cursor-pointer mt-2"
                >
                  Wyślij prośbę o kontakt
                </button>
              </form>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-16 pt-8 border-t border-white/10 flex flex-col items-center gap-10 relative z-10">
            <div className="flex flex-col md:flex-row w-full justify-between items-center gap-4">
              <p className="text-[13px] text-white/40">© Clinova 2026. Wszelkie prawa zastrzeżone.</p>
              <div className="flex gap-6">
                <a href="#" className="text-[13px] text-white/40 hover:text-white transition-colors">Polityka prywatności</a>
                <a href="#" className="text-[13px] text-white/40 hover:text-white transition-colors">Regulamin</a>
              </div>
            </div>
            
            {/* Create Off Script Big Text */}
            <div className="w-full flex justify-center mt-6 overflow-hidden">
              <a 
                href="https://createoffscript.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="font-sans font-black tracking-tighter text-[11vw] sm:text-[9vw] md:text-[7vw] lg:text-[85px] xl:text-[94px] leading-[0.8] text-white/[0.06] hover:text-white/20 transition-colors duration-500 uppercase select-none whitespace-nowrap"
              >
                CREATEOFFSCRIPT.COM
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
