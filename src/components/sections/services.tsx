"use client";

import React from "react";
import { 
  Monitor, 
  Smartphone, 
  Palette, 
  BarChart, 
  ShieldCheck, 
  Cpu 
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const services = [
  {
    title: "Forge Web",
    description: "Website berperforma tinggi yang dibangun dengan presisi militer dan kecepatan kilat.",
    icon: Monitor,
  },
  {
    title: "Mobile Strike",
    description: "Aplikasi seluler yang mendominasi pasar App Store & Play Store secara instan.",
    icon: Smartphone,
  },
  {
    title: "Visual Identity",
    description: "Branding yang tajam, ikonik, dan meninggalkan kesan mendalam yang tak terlupakan.",
    icon: Palette,
  },
  {
    title: "Growth Engine",
    description: "Strategi digital agresif yang melipatgandakan ROI Anda tanpa ampun.",
    icon: BarChart,
  },
  {
    title: "Cyber Shield",
    description: "Pertahanan digital berlapis baja untuk mengamankan data paling sensitif Anda.",
    icon: ShieldCheck,
  },
  {
    title: "AI Overdrive",
    description: "Integrasi kecerdasan buatan tingkat lanjut untuk otomasi bisnis tanpa batas.",
    icon: Cpu,
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-[#080808]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-20 max-w-3xl mx-auto">
          <h2 className="text-primary font-black uppercase tracking-[0.3em] text-sm italic">Our Arsenal</h2>
          <h3 className="text-5xl md:text-7xl font-black text-white italic tracking-tighter">Tools of the Trade</h3>
          <p className="text-muted-foreground text-lg font-medium">
            Kami tidak hanya memberikan layanan, kami memberikan keunggulan kompetitif.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="group border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-500 rounded-2xl overflow-hidden relative">
              <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
                <service.icon className="w-32 h-32" />
              </div>
              <CardHeader className="space-y-6 p-10">
                <div className="w-14 h-14 rounded-xl glass flex items-center justify-center transition-transform duration-500 group-hover:rotate-[15deg] group-hover:scale-110">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>
                <div className="space-y-3">
                  <CardTitle className="text-2xl font-black italic tracking-tight group-hover:text-primary transition-colors">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground text-sm leading-relaxed font-medium">
                    {service.description}
                  </CardDescription>
                </div>
                <div className="pt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="h-1 w-12 bg-primary rounded-full" />
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
