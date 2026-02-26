
"use client";

import React from "react";
import Link from "next/link";
import { Rocket, Facebook, Twitter, Instagram, Linkedin, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-white pt-24 pb-12 border-t">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-primary p-2 rounded-lg">
                <Rocket className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-headline font-bold text-primary">
                Karya<span className="text-accent">Digital</span>
              </span>
            </Link>
            <p className="text-muted-foreground leading-relaxed">
              Partner terpercaya Anda dalam membangun identitas dan solusi digital inovatif sejak 2014. Memberdayakan bisnis melalui teknologi.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors">
                <Linkedin className="h-5 w-5" />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-primary mb-6 text-lg">Tautan Cepat</h4>
            <ul className="space-y-4">
              {['Beranda', 'Layanan Kami', 'Project Portfolio', 'Tim Kami', 'Hubungi Kami'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-muted-foreground hover:text-accent transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-primary mb-6 text-lg">Layanan</h4>
            <ul className="space-y-4">
              {['Web Development', 'Mobile Apps', 'Branding Design', 'UI/UX Research', 'Digital Strategy'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-muted-foreground hover:text-accent transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-primary mb-6 text-lg">Berlangganan Newsletter</h4>
            <p className="text-muted-foreground mb-6 text-sm">Dapatkan update terbaru mengenai tren teknologi dan insight bisnis.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Alamat Email" 
                className="w-full bg-background border-none rounded-xl h-12 px-4 focus:ring-2 focus:ring-accent outline-none"
              />
              <button className="absolute right-2 top-2 h-8 px-4 bg-primary text-white rounded-lg text-xs font-bold hover:bg-accent transition-all">
                Gabung
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-muted-foreground">
          <p>© 2024 Karya Digital Indonesia. Semua Hak Dilindungi.</p>
          <div className="flex items-center gap-1">
            Made with <Heart className="h-4 w-4 text-red-500 fill-red-500" /> in Jakarta
          </div>
          <div className="flex gap-8">
            <Link href="#" className="hover:text-primary">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
