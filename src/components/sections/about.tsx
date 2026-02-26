
"use client";

import React from "react";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const values = [
  "Inovasi Tanpa Batas",
  "Kualitas Terbaik",
  "Transparansi Penuh",
  "Fokus Pada Klien"
];

const team = [
  {
    name: "Ahmad Fauzi",
    role: "CEO & Founder",
    image: PlaceHolderImages.find(img => img.id === "team-1")?.imageUrl
  },
  {
    name: "Siska Amelia",
    role: "Creative Director",
    image: PlaceHolderImages.find(img => img.id === "team-2")?.imageUrl
  },
  {
    name: "Rendy Pratama",
    role: "Lead Developer",
    image: PlaceHolderImages.find(img => img.id === "team-3")?.imageUrl
  }
];

export function About() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl z-10">
              <Image
                src="https://picsum.photos/seed/karya_team/800/1000"
                alt="Our Team Workspace"
                fill
                className="object-cover"
                data-ai-hint="team workshop"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-accent p-10 rounded-[2rem] shadow-xl text-white z-20 max-w-[280px]">
              <p className="text-4xl font-bold mb-2">10+</p>
              <p className="text-sm font-medium opacity-90 uppercase tracking-widest">Tahun Pengalaman Industri</p>
            </div>
            {/* Background pattern */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-accent/20 rounded-full -z-10" />
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-accent font-bold uppercase tracking-widest text-sm">Tentang Kami</h2>
              <h3 className="text-4xl md:text-5xl font-headline font-bold text-primary">Misi Kami: Mendorong Batas Kreativitas</h3>
              <p className="text-muted-foreground text-lg">
                Karya Digital didirikan dengan visi untuk menyederhanakan kompleksitas teknologi bagi bisnis. Kami percaya bahwa setiap ide hebat layak mendapatkan eksekusi digital yang sempurna.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {values.map((value, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="h-6 w-6 text-accent shrink-0" />
                  <span className="font-bold text-primary">{value}</span>
                </div>
              ))}
            </div>

            <div className="pt-8 border-t">
              <h4 className="text-xl font-bold text-primary mb-6">Pimpinan Kami</h4>
              <div className="flex flex-wrap gap-8">
                {team.map((member, i) => (
                  <div key={i} className="flex flex-col items-center text-center space-y-2 group">
                    <div className="h-20 w-20 rounded-2xl overflow-hidden shadow-md group-hover:scale-110 transition-transform duration-300">
                      <Image 
                        src={member.image || `https://picsum.photos/seed/${i+5}/200/200`} 
                        width={80} 
                        height={80} 
                        alt={member.name}
                        className="object-cover h-full w-full" 
                      />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-primary">{member.name}</p>
                      <p className="text-xs text-muted-foreground">{member.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
