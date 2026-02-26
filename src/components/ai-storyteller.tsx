"use client";

import React, { useState } from "react";
import { generateProjectDescription, GenerateProjectDescriptionOutput } from "@/ai/flows/generate-project-description";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Sparkles, Loader2, Copy, Check, Wand2, ShieldAlert } from "lucide-react";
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
    <section id="ai-tool" className="py-24 bg-black relative overflow-hidden">
      {/* Visual Glitch Decor */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-20" />
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-20" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-6xl mx-auto space-y-16">
          <div className="text-center space-y-6">
            <Badge className="bg-primary/20 text-primary font-black px-6 py-2 uppercase tracking-[0.2em] rounded-none italic">Neural Network Active</Badge>
            <h3 className="text-5xl md:text-7xl font-black text-white italic tracking-tighter uppercase flex items-center justify-center gap-6">
              Project <span className="text-primary">Intelligence</span> <Sparkles className="h-12 w-12 text-primary animate-pulse" />
            </h3>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-medium">
              Gunakan core AI kami untuk mengonversi data proyek mentah menjadi narasi pemasaran kelas atas.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <Card className="border-white/5 bg-white/[0.03] rounded-2xl shadow-2xl p-4">
              <CardHeader>
                <CardTitle className="text-2xl font-black italic uppercase text-white">System Input</CardTitle>
                <CardDescription className="text-muted-foreground uppercase font-black text-[10px] tracking-widest">Feed the machine with project intel</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleGenerate} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Project Codename</label>
                    <Input 
                      name="projectName" 
                      placeholder="e.g. OPERATION SKYFALL" 
                      onChange={handleInputChange} 
                      required 
                      className="rounded-none border-white/10 bg-black/50 h-14 font-bold text-white focus:border-primary"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Sector</label>
                      <select 
                        name="projectCategory" 
                        onChange={handleInputChange} 
                        className="w-full rounded-none border border-white/10 bg-black h-14 px-4 text-sm font-bold text-white outline-none focus:border-primary appearance-none"
                      >
                        <option>Web Development</option>
                        <option>Mobile App</option>
                        <option>Branding</option>
                        <option>UI/UX Design</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Target Demographic</label>
                      <Input 
                        name="targetAudience" 
                        placeholder="Elite Users" 
                        onChange={handleInputChange} 
                        required 
                        className="rounded-none border-white/10 bg-black/50 h-14 font-bold text-white focus:border-primary"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Objectives (One per line)</label>
                    <Textarea 
                      name="projectGoals" 
                      placeholder="Total dominance in market..." 
                      onChange={handleInputChange} 
                      required 
                      className="rounded-none border-white/10 bg-black/50 min-h-[100px] font-bold text-white focus:border-primary"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Tactical Challenges</label>
                    <Textarea 
                      name="projectChallenges" 
                      placeholder="High-frequency lag issues..." 
                      onChange={handleInputChange} 
                      required 
                      className="rounded-none border-white/10 bg-black/50 min-h-[100px] font-bold text-white focus:border-primary"
                    />
                  </div>
                  <Button 
                    type="submit" 
                    disabled={loading} 
                    className="w-full rounded-none h-16 bg-primary hover:bg-orange-600 transition-all text-xl font-black italic skew-x-[-12deg]"
                  >
                    {loading ? (
                      <span className="skew-x-[12deg] flex items-center">
                        <Loader2 className="mr-3 h-6 w-6 animate-spin" /> ANALYZING...
                      </span>
                    ) : (
                      <span className="skew-x-[12deg] flex items-center">
                        RUN NEURAL ENGINE <Wand2 className="ml-3 h-6 w-6" />
                      </span>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            <div className="space-y-8">
              {result ? (
                <div className="space-y-8 animate-in zoom-in-95 duration-700">
                  <div className="glass p-8 rounded-2xl border-primary/20 relative group overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 bg-primary text-white font-black italic text-[10px] skew-x-[-12deg] translate-x-2 -translate-y-2">
                      SUMMARY.CORE
                    </div>
                    <div className="flex justify-between items-start mb-6">
                      <h4 className="text-xl font-black italic text-primary uppercase">Executive Summary</h4>
                      <Button variant="ghost" size="sm" onClick={() => handleCopy(result.summary)} className="hover:text-primary">
                        {copied ? <Check className="h-5 w-5 text-green-500" /> : <Copy className="h-5 w-5" />}
                      </Button>
                    </div>
                    <p className="text-white text-lg font-medium leading-relaxed italic border-l-2 border-primary pl-6">
                      {result.summary}
                    </p>
                  </div>

                  <div className="glass p-8 rounded-2xl border-white/10 relative overflow-hidden">
                    <div className="flex justify-between items-start mb-6">
                      <h4 className="text-xl font-black italic text-white uppercase">Detailed Intel</h4>
                      <Button variant="ghost" size="sm" onClick={() => handleCopy(result.detailedDescription)} className="hover:text-primary">
                        {copied ? <Check className="h-5 w-5 text-green-500" /> : <Copy className="h-5 w-5" />}
                      </Button>
                    </div>
                    <div className="text-muted-foreground whitespace-pre-wrap leading-relaxed font-medium text-sm">
                      {result.detailedDescription}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="h-full min-h-[500px] flex flex-col items-center justify-center border border-dashed border-white/10 rounded-2xl text-center p-16 glass relative group">
                  <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <ShieldAlert className="h-20 w-20 text-white/10 mb-8 animate-pulse" />
                  <p className="text-white font-black italic text-2xl uppercase tracking-tighter mb-2">Awaiting Data Feed</p>
                  <p className="text-muted-foreground font-medium uppercase text-[10px] tracking-widest">Neural processor in standby mode</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
