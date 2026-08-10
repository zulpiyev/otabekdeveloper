"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "#home", label: "HOME" },
  { href: "#content", label: "CONTENT" },
  { href: "#projects", label: "PROJECTS" },
  { href: "#otabek", label: "OTABEK" }
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = LINKS.map((l) => document.querySelector(l.href)).filter(
      (el): el is Element => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
          scrolled ? "border-b border-border/80 bg-bg/70 backdrop-blur-lg" : "border-b border-transparent"
        )}
      >
        <nav className="mx-auto flex max-w-shell items-center justify-between px-5 py-4 sm:px-8">
          <a
            href="#home"
            data-cursor-hover
            className="font-display text-sm font-semibold tracking-[0.2em] text-ink"
          >
            OTABEK<span className="text-neon">.</span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  data-cursor-hover
                  className={cn(
                    "relative rounded-full px-4 py-2 font-mono text-xs tracking-[0.15em] transition-colors",
                    active === link.href ? "text-neon" : "text-ink-dim hover:text-ink"
                  )}
                >
                  {link.label}
                  {active === link.href && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-3 -bottom-px h-px bg-neon shadow-glow-sm"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#otabek"
            data-cursor-hover
            className="hidden items-center gap-2 rounded-full border border-neon/30 bg-neon/[0.06] px-4 py-2 font-mono text-xs tracking-[0.15em] text-neon transition-colors hover:bg-neon/[0.12] md:flex"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-neon" />
            ONLINE
          </a>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-ink md:hidden"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col bg-bg/98 backdrop-blur-xl md:hidden"
          >
            <div className="cyber-grid absolute inset-0 opacity-30" aria-hidden="true" />
            <nav className="relative flex flex-1 flex-col items-start justify-center gap-2 px-8">
              {LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i, duration: 0.35, ease: "easeOut" }}
                  className="font-display text-4xl font-semibold tracking-tight text-ink transition-colors active:text-neon"
                >
                  <span className="mr-3 font-mono text-sm text-neon/70">0{i + 1}</span>
                  {link.label}
                </motion.a>
              ))}
            </nav>
            <div className="relative flex items-center gap-2 px-8 pb-10 font-mono text-xs tracking-[0.2em] text-neon">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-neon" />
              STATUS: ONLINE
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
