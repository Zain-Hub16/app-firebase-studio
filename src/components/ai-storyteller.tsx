
"use client";

import React, { useState } from "react";
import { generateProjectDescription, GenerateProjectDescriptionOutput } from "@/ai/flows/generate-project-description";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Sparkles, Loader2, Copy, Check, Wand2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function AIStoryteller() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GenerateProjectDescriptionOutput | null>(null);
  const [copied, setCopied] = useState(false);

  const [formData, setFormData] = useState({
    projectName: "",
    projectCategory: "Web Development",
    projectGoals: "",
    projectChallenges: "",
    projectSolutions: "",
    projectOutcomes: "",
    targetAudience: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const response = await generateProjectDescription({
        projectName: formData.projectName,
        projectCategory: formData.projectCategory,
        projectGoals: formData.projectGoals.split("\n").filter(g => g.trim()),
        projectChallenges: formData.projectChallenges.split("\n").filter(c => c.trim()),
        projectSolutions: formData.projectSolutions.split("\n").filter(s => s.trim()),
        projectOutcomes: formData.projectOutcomes.split("\n").filter(o => o.trim()),
        targetAudience: formData.targetAudience
      });
      setResult(response);
    } catch (error) {
      console.error("AI Generation failed:", error);
      alert("Maaf, terjadi kesalahan saat menghasilkan deskripsi. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="ai-tool" className="py-24 bg-accent/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <Badge className="bg-accent text-primary font-bold px-4 py-1">AI Powered Tool</Badge>
            <h3 className="text-4xl font-headline font-bold text-primary flex items-center justify-center gap-3">
              AI Project Storyteller <Sparkles className="h-8 w-8 text-accent animate-pulse" />
            </h3>
            <p className="text-muted-foreground text-lg">
              Biarkan kecerdasan buatan kami membantu Anda merangkai narasi proyek yang memikat 
              hanya dengan memasukkan poin-poin utama kesuksesan Anda.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 items-start">
            <Card className="border-none shadow-xl rounded-[2rem]">
              <CardHeader>
                <CardTitle className="text-xl">Input Detail Proyek</CardTitle>
                <CardDescription>Lengkapi data di bawah ini untuk memulai narasi AI.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleGenerate} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold">Nama Proyek</label>
                    <Input 
                      name="projectName" 
                      placeholder="Contoh: Aplikasi Smart Banking v2" 
                      onChange={handleInputChange} 
                      required 
                      className="rounded-xl border-accent/20 h-12"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-bold">Kategori</label>
                      <select 
                        name="projectCategory" 
                        onChange={handleInputChange} 
                        className="w-full rounded-xl border-accent/20 bg-background h-12 px-3 text-sm focus:ring-2 focus:ring-primary outline-none"
                      >
                        <option>Web Development</option>
                        <option>Mobile App</option>
                        <option>Branding</option>
                        <option>UI/UX Design</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold">Target Audiens</label>
                      <Input 
                        name="targetAudience" 
                        placeholder="Contoh: Pengguna Millennial" 
                        onChange={handleInputChange} 
                        required 
                        className="rounded-xl border-accent/20 h-12"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold">Tujuan (Satu per baris)</label>
                    <Textarea 
                      name="projectGoals" 
                      placeholder="Meningkatkan efisiensi transaksi..." 
                      onChange={handleInputChange} 
                      required 
                      className="rounded-xl border-accent/20 min-h-[80px]"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold">Tantangan & Solusi (Satu per baris)</label>
                    <Textarea 
                      name="projectChallenges" 
                      placeholder="Masukkan tantangan..." 
                      onChange={handleInputChange} 
                      required 
                      className="rounded-xl border-accent/20 min-h-[80px]"
                    />
                    <Textarea 
                      name="projectSolutions" 
                      placeholder="Masukkan solusi..." 
                      onChange={handleInputChange} 
                      required 
                      className="rounded-xl border-accent/20 min-h-[80px]"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold">Hasil Akhir (Satu per baris)</label>
                    <Textarea 
                      name="projectOutcomes" 
                      placeholder="Peningkatan user base 30%..." 
                      onChange={handleInputChange} 
                      required 
                      className="rounded-xl border-accent/20 min-h-[80px]"
                    />
                  </div>
                  <Button 
                    type="submit" 
                    disabled={loading} 
                    className="w-full rounded-xl h-14 bg-primary hover:bg-accent transition-all text-lg font-bold shadow-lg"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Sedang Menulis...
                      </>
                    ) : (
                      <>
                        Generate Story <Wand2 className="ml-2 h-5 w-5" />
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            <div className="space-y-6">
              {result ? (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom duration-500">
                  <Card className="border-none shadow-xl bg-white rounded-[2rem]">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <CardTitle className="text-lg text-accent">Summary</CardTitle>
                      <Button variant="ghost" size="sm" onClick={() => handleCopy(result.summary)}>
                        {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                      </Button>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground leading-relaxed">{result.summary}</p>
                    </CardContent>
                  </Card>

                  <Card className="border-none shadow-xl bg-white rounded-[2rem]">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <CardTitle className="text-lg text-accent">Detailed Description</CardTitle>
                      <Button variant="ghost" size="sm" onClick={() => handleCopy(result.detailedDescription)}>
                        {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                      </Button>
                    </CardHeader>
                    <CardContent>
                      <div className="text-muted-foreground whitespace-pre-wrap leading-relaxed text-sm">
                        {result.detailedDescription}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ) : (
                <div className="h-full min-h-[400px] flex flex-col items-center justify-center border-2 border-dashed border-accent/20 rounded-[2rem] text-center p-12 bg-white/50">
                  <Wand2 className="h-16 w-16 text-accent/30 mb-6" />
                  <p className="text-muted-foreground font-medium">Hasil narasi AI akan muncul di sini setelah Anda melengkapi form dan klik tombol generate.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
