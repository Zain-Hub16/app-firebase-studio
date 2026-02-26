
"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Send, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function Contact() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulating API call
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Pesan Terkirim!",
        description: "Terima kasih telah menghubungi Dadakan Squad. Kami akan segera menghubungi Anda.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl grid lg:grid-cols-5 border">
          <div className="lg:col-span-2 bg-primary p-12 lg:p-16 text-white space-y-12">
            <div className="space-y-4">
              <h3 className="text-4xl font-headline font-bold">Mari Berdiskusi</h3>
              <p className="text-white/70 text-lg">
                Punya proyek menarik atau sekadar ingin bertanya? Kami siap mendengarkan ide-ide hebat Anda.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-6 group">
                <div className="h-12 w-12 rounded-2xl bg-white/10 flex items-center justify-center group-hover:bg-accent transition-colors">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-white/50 uppercase font-bold">Email</p>
                  <p className="text-lg font-bold">halo@dadakansquad.id</p>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="h-12 w-12 rounded-2xl bg-white/10 flex items-center justify-center group-hover:bg-accent transition-colors">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-white/50 uppercase font-bold">Telepon</p>
                  <p className="text-lg font-bold">+62 21 1234 5678</p>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="h-12 w-12 rounded-2xl bg-white/10 flex items-center justify-center group-hover:bg-accent transition-colors">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-white/50 uppercase font-bold">Alamat</p>
                  <p className="text-lg font-bold">Sudirman Central Business District, Jakarta</p>
                </div>
              </div>
            </div>

            <div className="pt-8 flex gap-4">
               {['fb', 'tw', 'ig', 'li'].map(social => (
                 <div key={social} className="h-10 w-10 rounded-full bg-white/10 hover:bg-accent transition-colors cursor-pointer flex items-center justify-center uppercase text-[10px] font-bold">
                   {social}
                 </div>
               ))}
            </div>
          </div>

          <div className="lg:col-span-3 p-12 lg:p-16 space-y-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-primary">Nama Lengkap</label>
                  <Input placeholder="Masukkan nama Anda" className="rounded-xl bg-background border-none h-12" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-primary">Alamat Email</label>
                  <Input type="email" placeholder="email@contoh.com" className="rounded-xl bg-background border-none h-12" required />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-primary">Subjek</label>
                <Input placeholder="Apa yang bisa kami bantu?" className="rounded-xl bg-background border-none h-12" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-primary">Pesan</label>
                <Textarea placeholder="Tuliskan detail proyek atau pertanyaan Anda di sini..." className="rounded-xl bg-background border-none min-h-[150px]" required />
              </div>
              <Button type="submit" size="lg" disabled={loading} className="w-full sm:w-auto rounded-full px-12 h-14 bg-accent hover:bg-primary transition-all shadow-xl shadow-accent/20">
                {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <>Kirim Pesan <Send className="ml-2 h-4 w-4" /></>}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
