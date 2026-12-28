import { DEFAULT_GRADING_SCALE } from "@/lib/constants";
import { GlassCard } from "@/components/ui/GlassCard";
import { Info } from "lucide-react";
import ParticleBackground from "@/components/background/ParticleBackground";

export default function GradingSystem() {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col relative">
      <div className="absolute inset-0 z-0 opacity-50 pointer-events-none">
        <ParticleBackground />
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10 w-full">
      <div className="mb-12">
        <h1 className="text-4xl font-heading font-bold text-[#14121F] mb-4">
          Grading System & Math
        </h1>
        <p className="text-[#6B6785] text-lg">
          Understand exactly how your GPA and CGPA are calculated behind the scenes.
        </p>
      </div>

      <div className="space-y-12">
        <section>
          <h2 className="text-2xl font-heading font-bold text-[#14121F] mb-6">Standard Grading Scale</h2>
          <GlassCard className="overflow-hidden p-0 sm:p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#14121F] text-white">
                    <th className="px-6 py-4 font-medium text-sm">Percentage</th>
                    <th className="px-6 py-4 font-medium text-sm">Grade</th>
                    <th className="px-6 py-4 font-medium text-sm">Grade Point</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#14121F]/10">
                  {DEFAULT_GRADING_SCALE.map((scale, i) => (
                    <tr key={i} className="hover:bg-black/5 transition-colors">
                      <td className="px-6 py-4 font-mono text-[#161329]">
                        {scale.minPercentage} - {scale.maxPercentage}%
                      </td>
                      <td className="px-6 py-4 font-bold text-[#161329]">
                        {scale.grade}
                      </td>
                      <td className="px-6 py-4 font-mono text-gradient font-bold">
                        {scale.gradePoint.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </section>

        <section>
          <h2 className="text-2xl font-heading font-bold text-[#14121F] mb-6">How GPA is Calculated</h2>
          <div className="prose prose-[#6B6785] max-w-none space-y-6">
            <p>
              Your GPA (Grade Point Average) for a single semester is based on the quality points you earn across all subjects, divided by the total credit hours.
            </p>
            
            <div className="bg-white border border-[#14121F]/10 rounded-xl p-6 shadow-sm">
              <h3 className="font-heading font-semibold text-[#14121F] text-lg mb-4 flex items-center gap-2">
                <Info className="w-5 h-5 text-[#7C6FEA]" />
                Crucial Step: The Percentage Fix
              </h3>
              <p className="text-sm mb-4">
                We don't map raw marks directly to the grading table. Since courses have different total marks (e.g., a 50-mark lab vs a 100-mark theory course), we first calculate the percentage:
              </p>
              <code className="block bg-[#F6F4FE] p-3 rounded-lg text-[#14121F] font-mono text-sm border border-[#14121F]/5">
                Percentage = (Obtained Marks / Total Marks) × 100
              </code>
              <p className="text-sm mt-4">
                That percentage is then mapped to the grading table to find the <strong>Grade Point</strong>.
              </p>
            </div>

            <h3 className="font-heading font-semibold text-[#14121F] text-lg">Formulas</h3>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Quality Points (per subject)</strong> = Grade Point × Credit Hours</li>
              <li><strong>GPA</strong> = Total Quality Points / Total Credit Hours</li>
            </ul>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-heading font-bold text-[#14121F] mb-6">How CGPA is Calculated</h2>
          <div className="prose prose-[#6B6785] max-w-none space-y-6">
            <p>
              CGPA (Cumulative Grade Point Average) is not just a simple average of your semester GPAs. It is a <em>weighted</em> average based on credit hours.
            </p>
            <div className="bg-[#F6F4FE] p-4 rounded-xl border border-[#14121F]/10">
              <code className="text-sm font-mono text-[#14121F] break-all">
                CGPA = (GPA₁×Credits₁ + GPA₂×Credits₂ + ...) / Total Credit Hours
              </code>
            </div>

            <h3 className="font-heading font-semibold text-[#14121F] text-lg">Worked Example</h3>
            <GlassCard className="!p-6 space-y-4">
              <div className="flex justify-between border-b border-[#14121F]/10 pb-2">
                <span className="text-[#6B6785]">Semester 1:</span>
                <span className="font-mono text-[#14121F]">GPA 3.10, Credits 18</span>
              </div>
              <div className="flex justify-between border-b border-[#14121F]/10 pb-2">
                <span className="text-[#6B6785]">Semester 2:</span>
                <span className="font-mono text-[#14121F]">GPA 2.88, Credits 17</span>
              </div>
              <div className="pt-2">
                <p className="text-sm text-[#6B6785] mb-2">Calculation:</p>
                <code className="block bg-white p-3 rounded-lg text-[#14121F] font-mono text-sm border border-[#14121F]/5">
                  CGPA = (3.10 × 18 + 2.88 × 17) / (18 + 17)<br/>
                  CGPA = (55.8 + 48.96) / 35<br/>
                  CGPA = 104.76 / 35 = <span className="font-bold text-[#7C6FEA]">2.99</span>
                </code>
              </div>
            </GlassCard>
          </div>
        </section>
      </div>
      </div>
    </div>
  );
}
