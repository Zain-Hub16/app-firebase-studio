
"use client";

import React from "react";
import Image from "next/image";
import { Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Budi Santoso",
    role: "CEO TechInvest",
    content: "Dadakan Squad berhasil mengubah visi kami menjadi produk nyata yang luar biasa. Kerjasama yang sangat profesional.",
    avatar: "https://picsum.photos/seed/face1/100/100"
  },
  {
    name: "Lina Marlina",
    role: "Product Manager GlobalShop",
    content: "Layanan UI/UX mereka sangat detail dan berfokus pada pengguna. Konversi website kami naik 40% setelah redesain.",
    avatar: "https://picsum.photos/seed/face2/100/100"
  },
  {
    name: "David Wijaya",
    role: "Founder EduSmart",
    content: "Tim Dadakan Squad sangat responsif dan ahli di bidangnya. Sistem e-learning kami berjalan tanpa hambatan.",
    avatar: "https://picsum.photos/seed/face3/100/100"
  }
];

export function Testimonials() {
  return (
    <section className="py-24 bg-primary text-white overflow-hidden relative">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center space-y-4 mb-16 max-w-3xl mx-auto">
          <h2 className="text-accent font-bold uppercase tracking-widest text-sm">Testimoni</h2>
          <h3 className="text-4xl md:text-5xl font-headline font-bold text-white">Apa Kata Klien Dadakan Squad</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <Card key={i} className="bg-white/10 backdrop-blur-md border-none text-white relative group">
              <CardContent className="pt-12 p-8 space-y-6">
                <Quote className="absolute top-6 left-6 h-8 w-8 text-accent/50" />
                <p className="text-lg italic leading-relaxed relative z-10">"{t.content}"</p>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full overflow-hidden border-2 border-accent relative">
                    <Image src={t.avatar} fill alt={t.name} className="object-cover" />
                  </div>
                  <div>
                    <p className="font-bold">{t.name}</p>
                    <p className="text-xs text-accent uppercase tracking-wider">{t.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
      
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-10 left-10 w-96 h-96 bg-accent rounded-full blur-[120px]" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent rounded-full blur-[120px]" />
      </div>
    </section>
  );
}
