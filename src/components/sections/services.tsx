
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
    title: "Web Development",
    description: "Website modern, responsif, dan berperforma tinggi untuk bisnis Anda.",
    icon: Monitor,
    color: "bg-blue-50 text-blue-600"
  },
  {
    title: "Mobile App Development",
    description: "Aplikasi Android dan iOS yang intuitif dengan teknologi terbaru.",
    icon: Smartphone,
    color: "bg-green-50 text-green-600"
  },
  {
    title: "UI/UX Design",
    description: "Desain antarmuka yang memukau dan pengalaman pengguna yang mulus.",
    icon: Palette,
    color: "bg-purple-50 text-purple-600"
  },
  {
    title: "Digital Marketing",
    description: "Strategi pemasaran digital untuk meningkatkan visibilitas brand Anda.",
    icon: BarChart,
    color: "bg-orange-50 text-orange-600"
  },
  {
    title: "Cyber Security",
    description: "Perlindungan data menyeluruh untuk keamanan aset digital Anda.",
    icon: ShieldCheck,
    color: "bg-red-50 text-red-600"
  },
  {
    title: "AI Integration",
    description: "Optimasi proses bisnis dengan kecerdasan buatan masa kini.",
    icon: Cpu,
    color: "bg-cyan-50 text-cyan-600"
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-white/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-16 max-w-3xl mx-auto">
          <h2 className="text-accent font-bold uppercase tracking-widest text-sm">Layanan Kami</h2>
          <h3 className="text-4xl md:text-5xl font-headline font-bold text-primary">Solusi Digital Dadakan Squad</h3>
          <p className="text-muted-foreground text-lg">
            Kami menyediakan berbagai layanan teknologi untuk membantu bisnis Anda tumbuh dan bersaing di era digital yang dinamis.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group border-none shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <CardHeader className="space-y-6">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${service.color}`}>
                  <service.icon className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <CardTitle className="text-2xl font-bold group-hover:text-accent transition-colors">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    {service.description}
                  </CardDescription>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
