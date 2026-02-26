"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Plus } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const projects = [
  {
    id: 1,
    title: "STEALTH BANKING",
    category: "Mobile",
    image: PlaceHolderImages.find(img => img.id === "project-1")?.imageUrl,
    description: "Modernisasi total platform finansial dengan enkripsi tingkat tinggi."
  },
  {
    id: 2,
    title: "UNSTOPPABLE COMMERCE",
    category: "Web",
    image: PlaceHolderImages.find(img => img.id === "project-2")?.imageUrl,
    description: "Ekosistem jual beli tanpa hambatan dengan skalabilitas ekstrem."
  },
  {
    id: 3,
    title: "NEOTECH REBORN",
    category: "Design",
    image: PlaceHolderImages.find(img => img.id === "project-3")?.imageUrl,
    description: "Visual identity yang mendefinisikan ulang standar estetika industri."
  },
  {
    id: 4,
    title: "URBAN GUARDIAN",
    category: "Mobile",
    image: "https://picsum.photos/seed/dadakan_m1/800/600",
    description: "Monitoring infrastruktur kota dengan presisi real-time."
  },
  {
    id: 5,
    title: "CYBER ACADEMY",
    category: "Web",
    image: "https://picsum.photos/seed/dadakan_m2/800/600",
    description: "Platform edukasi masa depan dengan pengalaman imersif."
  },
  {
    id: 6,
    title: "ALPHA STRATEGY",
    category: "Design",
    image: "https://picsum.photos/seed/dadakan_m3/800/600",
    description: "High-conversion architecture untuk pemimpin pasar."
  }
];

const categories = ["All", "Web", "Mobile", "Design"];

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="portfolio" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-20">
          <div className="space-y-4 max-w-2xl">
            <h2 className="text-primary font-black uppercase tracking-[0.3em] text-sm italic">Hall of Fame</h2>
            <h3 className="text-5xl md:text-7xl font-black text-white italic tracking-tighter">Mission Results</h3>
            <p className="text-muted-foreground text-lg font-medium">
              Bukti nyata dari setiap keberhasilan yang kami kerjakan dengan integritas tinggi.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-3 glass p-2 rounded-2xl border-white/10">
            {categories.map((cat) => (
              <Button
                key={cat}
                variant={activeCategory === cat ? "default" : "ghost"}
                className={`rounded-xl px-8 font-black uppercase italic tracking-wider transition-all ${
                  activeCategory === cat ? "bg-primary" : "text-muted-foreground hover:text-white"
                }`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div 
              key={project.id} 
              className="group relative bg-white/[0.02] border border-white/5 rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-500"
            >
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={project.image || "https://picsum.photos/seed/dadakan1/800/600"}
                  alt={project.title}
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                />
                <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-6">
                   <Button size="icon" variant="secondary" className="rounded-full bg-white text-black hover:bg-black hover:text-white h-14 w-14">
                     <Plus className="h-6 w-6" />
                   </Button>
                   <Button size="icon" variant="secondary" className="rounded-full bg-white text-black hover:bg-black hover:text-white h-14 w-14">
                     <ExternalLink className="h-6 w-6" />
                   </Button>
                </div>
              </div>
              <div className="p-10 space-y-4">
                <div className="flex items-center justify-between">
                  <Badge className="bg-primary/20 text-primary border-none font-black italic rounded-none px-3 uppercase text-[10px]">
                    {project.category}
                  </Badge>
                  <span className="text-[10px] text-muted-foreground font-black">PROJECT 00{project.id}</span>
                </div>
                <h4 className="text-3xl font-black text-white italic tracking-tighter group-hover:text-primary transition-colors uppercase">
                  {project.title}
                </h4>
                <p className="text-muted-foreground text-sm font-medium leading-relaxed">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-20 text-center">
          <Button asChild size="lg" className="rounded-none px-16 h-16 bg-white text-black hover:bg-primary hover:text-white transition-all font-black skew-x-[-12deg]">
            <Link href="#contact" className="skew-x-[12deg]">ENLIST NOW</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
