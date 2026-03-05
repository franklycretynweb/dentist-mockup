"use client";

import { useState } from "react";
import { navLinks } from "@/lib/content";
import Button from "./ui/Button";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    setIsScrolled(latest > 50);
  });

  return (
    <>
      <motion.nav
        variants={{
          visible: { y: 0 },
          hidden: { y: "-100%" },
        }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className={cn(
          "fixed top-0 inset-x-0 z-50 w-full px-5 md:px-6 transition-all duration-300",
          isScrolled ? "bg-bg/85 backdrop-blur-xl border-b border-border/50 py-3" : "bg-transparent py-5"
        )}
      >
        <div className="max-w-[1200px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-12">
            <a href="/" className="font-serif text-[21px] font-bold text-ink tracking-tight relative z-[60]">
              Clinova
            </a>
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-[13.5px] text-muted hover:text-ink transition-colors duration-200 relative group"
                >
                  {link.label}
                  <span className="absolute left-0 -bottom-1 w-0 h-[1px] bg-ink transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-4 relative z-[60]">
            <Button className="hidden sm:inline-flex !text-[13px] !px-6 !py-2.5 hover:scale-105 transition-transform">
              Umów wizytę
            </Button>
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-ink hover:text-green transition-colors"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <motion.div
        initial="closed"
        animate={mobileMenuOpen ? "open" : "closed"}
        variants={{
          open: { opacity: 1, pointerEvents: "auto" },
          closed: { opacity: 0, pointerEvents: "none" },
        }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="fixed inset-0 z-[60] bg-bg flex flex-col items-center justify-center"
      >
        <button 
          onClick={() => setMobileMenuOpen(false)}
          className="absolute top-5 right-5 md:px-6 p-2 text-ink hover:text-green transition-colors"
        >
          <X size={32} strokeWidth={1.5} />
        </button>

        <div className="flex flex-col items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              variants={{
                open: { y: 0, opacity: 1, transition: { delay: i * 0.1 + 0.1 } },
                closed: { y: 20, opacity: 0 },
              }}
              onClick={() => setMobileMenuOpen(false)}
              className="font-serif text-[32px] text-ink hover:text-green transition-colors"
            >
              {link.label}
            </motion.a>
          ))}
          <motion.div
            variants={{
              open: { y: 0, opacity: 1, transition: { delay: 0.5 } },
              closed: { y: 20, opacity: 0 },
            }}
          >
            <Button className="mt-4 !text-[16px] !px-8 !py-4">Umów wizytę</Button>
          </motion.div>
        </div>
      </motion.div>
    </>
  );
}
