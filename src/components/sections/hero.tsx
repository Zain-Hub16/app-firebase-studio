"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ChevronRight, Zap } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Hero() {
  const heroImg = PlaceHolderImages.find(img => img.id === "hero-bg");

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#050505]">
      {/* Background Glows */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] -z-10" />

      <div className="container mx-auto px-4 md:px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-8 animate-in fade-in slide-in-from-left duration-1000">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-primary text-xs font-black uppercase tracking-[0.2em]">
            <Zap className="h-3 w-3 fill-primary" />
            Elite Creative Agency
          </div>
          <h1 className="text-6xl md:text-8xl font-black leading-none uppercase italic tracking-tighter">
            We Build <br />
            <span className="text-gradient">Digital Icons</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-lg font-medium leading-relaxed">
            Dadakan Squad bukan sekadar agency. Kami adalah arsitek masa depan digital Anda. Berani, Tajam, dan Tanpa Kompromi.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button asChild size="lg" className="rounded-none text-lg px-10 h-16 bg-primary hover:bg-orange-600 transition-all font-black skew-x-[-12deg]">
              <Link href="#portfolio" className="skew-x-[12deg] flex items-center">
                LAUNCH PROJECT <ChevronRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-none text-lg px-10 h-16 glass border-white/20 hover:bg-white/10 font-black skew-x-[-12deg]">
              <Link href="#services" className="skew-x-[12deg]">OUR ARSENAL</Link>
            </Button>
          </div>
          
          <div className="flex items-center gap-6 pt-12 border-t border-white/5">
            <div className="flex -space-x-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-12 w-12 rounded-full border-2 border-background overflow-hidden relative grayscale hover:grayscale-0 transition-all cursor-pointer">
                   <Image src={`https://picsum.photos/seed/${i+50}/100/100`} fill alt="Client" className="object-cover" />
                </div>
              ))}
            </div>
            <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest">
              Trusted by <span className="text-white">500+</span> Global Rebels
            </p>
          </div>
        </div>

        <div className="relative animate-in fade-in slide-in-from-right duration-1000 hidden lg:block">
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 group">
            <Image
              src={heroImg?.imageUrl || "https://picsum.photos/seed/karya1/1920/1080"}
              alt="Macho Tech"
              fill
              className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
              priority
              data-ai-hint="cyberpunk office"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
            
            <div className="absolute bottom-8 left-8 right-8 glass p-6 rounded-xl border-white/10 translate-y-4 group-hover:translate-y-0 transition-transform">
               <div className="flex items-center justify-between">
                  <div>
                    <p className="text-primary font-black text-3xl italic">100%</p>
                    <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Adrenaline Boosted</p>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-black text-xl italic">DOMINATION</p>
                    <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Market Status</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
