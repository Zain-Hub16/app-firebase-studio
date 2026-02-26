
"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ChevronRight, ArrowRight } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Hero() {
  const heroImg = PlaceHolderImages.find(img => img.id === "hero-bg");

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-8 animate-in fade-in slide-in-from-left duration-1000">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 text-primary text-xs font-bold uppercase tracking-wider">
            <span className="flex h-2 w-2 rounded-full bg-accent animate-pulse" />
            Digital Agency Masa Depan
          </div>
          <h1 className="text-5xl md:text-7xl font-headline font-extrabold leading-tight">
            Membangun <span className="text-accent">Visi Digital</span> Anda Menjadi Kenyataan
          </h1>
          <p className="text-lg text-muted-foreground max-w-lg">
            Dadakan Squad adalah mitra kreatif dalam transformasi digital. Menghasilkan solusi inovatif 
            melalui desain berorientasi pengguna dan teknologi mutakhir.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" className="rounded-full text-base px-8 h-12 shadow-lg hover:shadow-primary/20">
              <Link href="#portfolio">Lihat Portfolio <ChevronRight className="ml-2 h-4 w-4" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full text-base px-8 h-12 bg-white/50 backdrop-blur-sm">
              <Link href="#services">Layanan Kami</Link>
            </Button>
          </div>
          <div className="flex items-center gap-6 pt-4 text-muted-foreground">
            <div className="flex -space-x-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-10 w-10 rounded-full border-2 border-background overflow-hidden relative">
                   <Image src={`https://picsum.photos/seed/${i+10}/100/100`} fill alt="Client" className="object-cover" />
                </div>
              ))}
              <div className="h-10 w-10 rounded-full bg-accent flex items-center justify-center text-xs font-bold text-white border-2 border-background">
                +150
              </div>
            </div>
            <p className="text-sm font-medium">Dipercaya oleh ratusan klien global</p>
          </div>
        </div>

        <div className="relative animate-in fade-in slide-in-from-right duration-1000">
          <div className="relative aspect-square md:aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white">
            <Image
              src={heroImg?.imageUrl || "https://picsum.photos/seed/karya1/1920/1080"}
              alt={heroImg?.description || "Modern Office"}
              fill
              className="object-cover"
              priority
              data-ai-hint="modern office"
            />
          </div>
          {/* Decorative elements */}
          <div className="absolute -top-6 -right-6 h-32 w-32 bg-accent/30 rounded-full blur-3xl" />
          <div className="absolute -bottom-10 -left-10 h-48 w-48 bg-primary/20 rounded-full blur-3xl" />
          
          <div className="absolute top-1/2 -left-8 -translate-y-1/2 bg-white p-6 rounded-2xl shadow-xl hidden lg:block border border-border">
             <div className="flex items-center gap-4">
                <div className="bg-accent/10 p-3 rounded-full">
                   <ArrowRight className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase font-bold">Proyek Selesai</p>
                  <p className="text-2xl font-bold">500+</p>
                </div>
             </div>
          </div>
        </div>
      </div>
      
      {/* Background Shapes */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent -z-10" />
      <div className="absolute bottom-0 left-0 w-1/4 h-2/3 bg-gradient-to-tr from-accent/5 to-transparent -z-10" />
    </section>
  );
}
