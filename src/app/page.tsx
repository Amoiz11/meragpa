"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import ParticleBackground from "@/components/background/ParticleBackground";
import { GlassCard } from "@/components/ui/GlassCard";
import { ArrowRight, Calculator, FileText, CheckCircle2 } from "lucide-react";

export default function Home() {
  const [demoGpa, setDemoGpa] = useState("3.80");
  
  useEffect(() => {
    const values = ["3.80", "3.91", "4.00", "3.75"];
    let i = 0;
    const interval = setInterval(() => {
      i = (i + 1) % values.length;
      setDemoGpa(values[i]);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col relative overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            "name": "MeraGPA",
            "description": "Calculate your GPA and CGPA instantly for Pakistani universities.",
            "applicationCategory": "EducationalApplication",
            "operatingSystem": "All",
            "url": "https://meragpa.vercel.app"
          })
        }}
      />
      <ParticleBackground />
      
      <div className="flex-grow flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 z-10 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-heading font-bold text-[#14121F] tracking-tight mb-6">
            Calculate your <span className="text-gradient">GPA</span> <br className="hidden sm:block" />
            with precision.
          </h1>
          
          <p className="text-lg sm:text-xl text-[#6B6785] mb-12 max-w-2xl mx-auto leading-relaxed">
            The fastest, most accurate GPA and CGPA calculator built specifically for Pakistani universities. Get live results and download a professional transcript in seconds.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
            <Link 
              href="/gpa-calculator"
              className="w-full sm:w-auto bg-[#14121F] text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-black transition-colors shadow-[0_10px_30px_rgba(20,18,31,0.2)] flex items-center justify-center gap-2 group"
            >
              Calculate GPA
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              href="/grading-system"
              className="w-full sm:w-auto bg-white/50 backdrop-blur-sm text-[#14121F] border border-[#14121F]/10 px-8 py-4 rounded-full text-lg font-medium hover:bg-white transition-colors flex items-center justify-center"
            >
              See grading scales
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto w-full">
          <GlassCard className="flex flex-col items-start gap-4 hover:-translate-y-1 transition-transform duration-300">
            <div className="w-12 h-12 rounded-xl bg-gradient-accent flex items-center justify-center text-white shadow-lg">
              <Calculator className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-xl text-[#14121F]">GPA Calculator</h3>
            <p className="text-[#6B6785] text-sm leading-relaxed">
              Input your marks and credit hours. We handle the percentages and grade points automatically based on your university's exact scale.
            </p>
          </GlassCard>

          <GlassCard className="flex flex-col items-start gap-4 hover:-translate-y-1 transition-transform duration-300">
            <div className="w-12 h-12 rounded-xl bg-[#14121F] flex items-center justify-center text-white shadow-lg">
              <span className="font-mono font-bold text-lg">{demoGpa}</span>
            </div>
            <h3 className="font-heading font-bold text-xl text-[#14121F]">CGPA Tracking</h3>
            <p className="text-[#6B6785] text-sm leading-relaxed">
              Combine multiple semesters to find your cumulative GPA. Weighted perfectly by credit hours for total accuracy.
            </p>
          </GlassCard>

          <GlassCard className="flex flex-col items-start gap-4 hover:-translate-y-1 transition-transform duration-300">
            <div className="w-12 h-12 rounded-xl bg-white border-2 border-[#14121F]/10 flex items-center justify-center text-[#14121F] shadow-sm">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-xl text-[#14121F]">PDF Transcripts</h3>
            <p className="text-[#6B6785] text-sm leading-relaxed">
              Generate a clean, professional PDF transcript instantly. Perfect for sharing with advisors or keeping for your own records.
            </p>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
