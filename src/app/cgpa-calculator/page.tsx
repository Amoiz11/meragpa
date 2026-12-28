"use client";

import { useState, useMemo } from "react";
import { calculateCgpa } from "@/lib/calculations";
import { Semester } from "@/types";
import ParticleBackground from "@/components/background/ParticleBackground";
import { SemesterRow } from "@/components/calculator/SemesterRow";
import { GpaSummaryCard } from "@/components/calculator/GpaSummaryCard";
import { Button } from "@/components/ui/Button";
import { Plus } from "lucide-react";

export default function CgpaCalculator() {
  const [semesters, setSemesters] = useState<Semester[]>([
    { id: Math.random().toString(36).substring(2, 9), name: "Semester 1", gpa: '', creditHours: '' },
    { id: Math.random().toString(36).substring(2, 9), name: "Semester 2", gpa: '', creditHours: '' },
  ]);

  const { cgpa, totalCredits } = useMemo(() => calculateCgpa(semesters), [semesters]);

  const updateSemester = (id: string, field: string, value: string | number) => {
    setSemesters(prev => prev.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const renumberSemesters = (sem: Semester[]) => {
    return sem.map((s, index) => ({ ...s, name: `Semester ${index + 1}` }));
  };

  const addSemester = () => {
    if (semesters.length >= 15) return;
    setSemesters(prev => {
      const newSem: Semester = { 
        id: Math.random().toString(36).substring(2, 9), 
        name: `Semester ${prev.length + 1}`, 
        gpa: '', 
        creditHours: '' 
      };
      return renumberSemesters([...prev, newSem]);
    });
  };

  const removeSemester = (id: string) => {
    setSemesters(prev => renumberSemesters(prev.filter(s => s.id !== id)));
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col relative">
      <div className="absolute inset-0 z-0 opacity-50 pointer-events-none">
        <ParticleBackground />
      </div>

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 z-10">
        <div className="mb-12">
          <h1 className="text-4xl font-heading font-bold text-[#14121F] mb-4">
            CGPA Calculator
          </h1>
          <p className="text-[#6B6785] max-w-2xl">
            Calculate your cumulative GPA accurately by entering your semester GPAs and corresponding credit hours. 
            Credit hours are required for the weighted average.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white/70 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-white/40 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-heading font-semibold text-[#14121F]">Semesters</h2>
                <Button variant="outline" size="sm" onClick={addSemester} className="gap-2" disabled={semesters.length >= 15}>
                  <Plus className="w-4 h-4" />
                  Add Semester
                </Button>
              </div>

              <div className="space-y-4">
                {semesters.map((semester) => (
                  <SemesterRow
                    key={semester.id}
                    {...semester}
                    onUpdate={updateSemester}
                    onRemove={removeSemester}
                    showRemove={semesters.length > 1}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <GpaSummaryCard
              type="CGPA"
              value={cgpa}
              totalCredits={totalCredits}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
