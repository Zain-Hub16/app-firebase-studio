"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Arsenal", href: "#services" },
    { name: "Missions", href: "#portfolio" },
    { name: "Intel", href: "#about" },
    { name: "AI Core", href: "#ai-tool" },
    { name: "Comms", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/80 backdrop-blur-xl py-3 border-b border-white/10 shadow-2xl"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="bg-primary p-2.5 rounded-none skew-x-[-12deg] group-hover:rotate-6 transition-all shadow-[0_0_15px_rgba(255,80,0,0.5)]">
            <Zap className="h-6 w-6 text-white fill-white skew-x-[12deg]" />
          </div>
          <span className="text-2xl font-black tracking-tighter italic uppercase text-white group-hover:text-primary transition-colors">
            DADAKAN<span className="text-primary">SQUAD</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-xs font-black uppercase tracking-[0.2em] text-white/70 hover:text-primary transition-all hover:translate-y-[-2px] italic"
            >
              {link.name}
            </Link>
          ))}
          <Button asChild className="rounded-none font-black italic uppercase tracking-widest bg-white text-black hover:bg-primary hover:text-white transition-all skew-x-[-12deg] px-8 h-12">
            <Link href="#contact" className="skew-x-[12deg]">ENLIST</Link>
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-primary"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 top-[70px] bg-black z-40 p-8 flex flex-col gap-8 animate-in slide-in-from-right duration-500">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-4xl font-black italic uppercase tracking-tighter text-white hover:text-primary transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Button asChild className="w-full h-20 text-2xl font-black italic uppercase tracking-tighter rounded-none mt-auto" onClick={() => setIsOpen(false)}>
            <Link href="#contact">ENLIST NOW</Link>
          </Button>
        </div>
      )}
    </nav>
  );
}
