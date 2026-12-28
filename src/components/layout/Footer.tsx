import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-[#F6F4FE] border-t border-[#14121F]/5 py-12 px-4 sm:px-6 lg:px-8 z-10 relative">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="font-heading font-bold text-lg text-[#14121F]">
            MeraGPA
          </span>
          <p className="text-sm text-[#6B6785]">
            Built for Pakistani university students.
          </p>
        </div>

        <div className="flex items-center gap-6">
          <Link href="/gpa-calculator" className="text-sm font-medium text-[#6B6785] hover:text-[#14121F] transition-colors">
            GPA
          </Link>
          <Link href="/cgpa-calculator" className="text-sm font-medium text-[#6B6785] hover:text-[#14121F] transition-colors">
            CGPA
          </Link>
          <Link href="/grading-system" className="text-sm font-medium text-[#6B6785] hover:text-[#14121F] transition-colors">
            Grading Scales
          </Link>
          <Link href="/terms" className="text-sm font-medium text-[#6B6785] hover:text-[#14121F] transition-colors">
            Terms & Privacy
          </Link>
        </div>
        
        <div className="text-xs text-[#6B6785]">
          © {new Date().getFullYear()} MeraGPA. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
