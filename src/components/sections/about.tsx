
"use client";

import React from "react";
import Image from "next/image";
import { CheckCircle2, Shield, Users, Target, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const values = [
  { title: "UNSTOPPABLE INNOVATION", icon: Zap },
  { title: "ELITE QUALITY", icon: Shield },
  { title: "TOTAL TRANSPARENCY", icon: Users },
  { title: "MISSION FOCUSED", icon: Target }
];

export function About() {
  return (
    <section id="about" className="py-24 bg-black overflow-hidden relative">
      {/* Decorative Background Text */}
      <div className="absolute top-0 right-0 text-[20vw] font-black text-white/[0.02] leading-none select-none italic pointer-events-none uppercase">
        Intel
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative group">
            {/* The Highlight Image: Dadakan Squad Team */}
            <div className="relative aspect-[3/4] rounded-none overflow-hidden border-2 border-white/10 skew-x-[-2deg] transition-all duration-700 group-hover:skew-x-0 group-hover:border-primary/50">
              <Image
                src="https://storage.googleapis.com/fetch-api-74673.appspot.com/a9768a41-8f5b-4328-9719-74e2a149f13e.png"
                alt="Dadakan Squad Team"
                fill
                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
            </div>
            
            {/* Experience Badge */}
            <div className="absolute -bottom-6 -right-6 bg-primary p-8 md:p-12 skew-x-[-12deg] shadow-[10px_10px_0px_0px_rgba(255,255,255,0.1)] z-20">
              <div className="skew-x-[12deg] text-center">
                <p className="text-5xl md:text-7xl font-black text-white italic leading-none">10+</p>
                <p className="text-[10px] font-black text-white/80 uppercase tracking-[0.2em] mt-2">Years of Chaos Control</p>
              </div>
            </div>
            
            {/* Decorative Frame */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-primary z-0" />
          </div>

          <div className="space-y-10">
            <div className="space-y-6">
              <Badge className="bg-primary/20 text-primary font-black px-4 py-1 rounded-none italic uppercase tracking-widest border-none">
                Classified: Mission Origin
              </Badge>
              <h3 className="text-5xl md:text-7xl font-black text-white italic tracking-tighter uppercase leading-[0.9]">
                Who are <br />
                <span className="text-primary">The Squad?</span>
              </h3>
              <p className="text-muted-foreground text-xl font-medium leading-relaxed max-w-xl">
                Dadakan Squad bukan sekadar tim IT. Kami adalah unit taktis yang dibangun untuk menghancurkan kompleksitas digital. Kami percaya setiap ide liar butuh eksekusi yang brutal dan presisi.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {values.map((value, i) => (
                <div key={i} className="flex items-center gap-4 bg-white/[0.03] p-4 border-l-4 border-primary italic group hover:bg-white/[0.06] transition-all">
                  <value.icon className="h-6 w-6 text-primary group-hover:scale-125 transition-transform" />
                  <span className="font-black text-white text-sm tracking-tighter">{value.title}</span>
                </div>
              ))}
            </div>

            <div className="pt-10 border-t border-white/10">
              <p className="text-xs font-black uppercase tracking-[0.4em] text-muted-foreground mb-6 italic">Current Commanding Officers</p>
              <div className="flex flex-wrap gap-12">
                {[
                  { name: "Ahmad Fauzi", role: "Elite Commander" },
                  { name: "Siska Amelia", role: "Visionary Strategist" },
                  { name: "Rendy Pratama", role: "Tech Mercenary" }
                ].map((member, i) => (
                  <div key={i} className="space-y-1">
                    <p className="text-lg font-black text-white italic uppercase tracking-tighter">{member.name}</p>
                    <p className="text-[10px] text-primary font-black uppercase tracking-widest">{member.role}</p>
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
