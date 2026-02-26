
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
    title: "BCA Mobile Redesign",
    category: "Mobile",
    image: PlaceHolderImages.find(img => img.id === "project-1")?.imageUrl,
    description: "Modernisasi antarmuka perbankan seluler untuk 20 juta pengguna."
  },
  {
    id: 2,
    title: "Tokopedia Dashboard",
    category: "Web",
    image: PlaceHolderImages.find(img => img.id === "project-2")?.imageUrl,
    description: "Sistem manajemen inventori cerdas untuk pelapak UMKM."
  },
  {
    id: 3,
    title: "Brand Identity: Neotech",
    category: "Design",
    image: PlaceHolderImages.find(img => img.id === "project-3")?.imageUrl,
    description: "Pengembangan identitas visual untuk startup bio-teknologi."
  },
  {
    id: 4,
    title: "Smart City App",
    category: "Mobile",
    image: "https://picsum.photos/seed/dadakan_m1/800/600",
    description: "Platform pemantauan lalu lintas dan fasilitas publik real-time."
  },
  {
    id: 5,
    title: "E-Learning Pro",
    category: "Web",
    image: "https://picsum.photos/seed/dadakan_m2/800/600",
    description: "Sistem manajemen pembelajaran untuk institusi pendidikan tinggi."
  },
  {
    id: 6,
    title: "Fintech Landing Page",
    category: "Design",
    image: "https://picsum.photos/seed/dadakan_m3/800/600",
    description: "Optimasi konversi landing page untuk produk investasi digital."
  }
];

const categories = ["All", "Web", "Mobile", "Design"];

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="portfolio" className="py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="space-y-4 max-w-2xl">
            <h2 className="text-accent font-bold uppercase tracking-widest text-sm">Portfolio</h2>
            <h3 className="text-4xl md:text-5xl font-headline font-bold text-primary">Karya Unggulan Dadakan Squad</h3>
            <p className="text-muted-foreground text-lg">
              Eksplorasi hasil kolaborasi kami dengan berbagai mitra industri untuk menciptakan dampak digital.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <Button
                key={cat}
                variant={activeCategory === cat ? "default" : "outline"}
                className="rounded-full px-6"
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
              className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 animate-in fade-in zoom-in"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={project.image || "https://picsum.photos/seed/dadakan1/800/600"}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  data-ai-hint="project showcase"
                />
                <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                   <Button size="icon" variant="secondary" className="rounded-full">
                     <Plus className="h-5 w-5" />
                   </Button>
                   <Button size="icon" variant="secondary" className="rounded-full">
                     <ExternalLink className="h-5 w-5" />
                   </Button>
                </div>
              </div>
              <div className="p-8 space-y-3">
                <Badge variant="secondary" className="bg-accent/10 text-primary border-none font-bold">
                  {project.category}
                </Badge>
                <h4 className="text-2xl font-bold text-primary group-hover:text-accent transition-colors">
                  {project.title}
                </h4>
                <p className="text-muted-foreground text-sm line-clamp-2">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <Button asChild size="lg" variant="outline" className="rounded-full px-12 border-primary text-primary hover:bg-primary hover:text-white transition-all">
            <Link href="#contact">Mulai Proyek Bersama Kami</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
