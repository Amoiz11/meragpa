"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import MobileMenu from "./MobileMenu";
import { Logo } from "@/components/ui/Logo";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <nav className="w-full h-16 sm:h-20 bg-[#F6F4FE]/90 backdrop-blur-md border-b border-[#14121F]/5 sticky top-0 z-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto h-full flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <Logo className="w-8 h-8 sm:w-9 sm:h-9 shadow-sm rounded-2xl" />
            <span className="font-heading font-bold text-xl sm:text-2xl tracking-tight text-[#14121F] group-hover:opacity-80 transition-opacity">
              MeraGPA
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="/gpa-calculator" className="text-sm font-medium text-[#6B6785] hover:text-[#14121F] transition-colors">
              GPA Calculator
            </Link>
            <Link href="/cgpa-calculator" className="text-sm font-medium text-[#6B6785] hover:text-[#14121F] transition-colors">
              CGPA Calculator
            </Link>
            <Link href="/grading-system" className="text-sm font-medium text-[#6B6785] hover:text-[#14121F] transition-colors">
              Grading System
            </Link>
          </div>

          <div className="hidden md:flex items-center">
            <Link
              href="/gpa-calculator"
              className="bg-[#14121F] text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-black transition-colors shadow-sm"
            >
              Calculate GPA
            </Link>
          </div>

          <button
            className="md:hidden p-2 text-[#14121F]"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>
      
      {isMobileMenuOpen && (
        <MobileMenu onClose={() => setIsMobileMenuOpen(false)} />
      )}
    </>
  );
}
