"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { useEffect } from "react";
import { Logo } from "@/components/ui/Logo";

interface MobileMenuProps {
  onClose: () => void;
}

export default function MobileMenu({ onClose }: MobileMenuProps) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[100] bg-[#F6F4FE]/95 backdrop-blur-md flex flex-col">
      <div className="h-16 flex items-center justify-between px-4 border-b border-[#14121F]/5">
        <div className="flex items-center gap-2.5">
          <Logo className="w-8 h-8 rounded-xl shadow-sm" />
          <span className="font-heading font-bold text-xl text-[#14121F]">MeraGPA</span>
        </div>
        <button onClick={onClose} className="p-2 text-[#14121F]" aria-label="Close menu">
          <X className="w-6 h-6" />
        </button>
      </div>
      
      <div className="flex-grow flex flex-col items-center justify-center gap-8 p-4">
        <Link 
          href="/gpa-calculator" 
          onClick={onClose}
          className="text-2xl font-heading font-semibold text-[#14121F]"
        >
          GPA Calculator
        </Link>
        <Link 
          href="/cgpa-calculator" 
          onClick={onClose}
          className="text-2xl font-heading font-semibold text-[#14121F]"
        >
          CGPA Calculator
        </Link>
        <Link 
          href="/grading-system" 
          onClick={onClose}
          className="text-2xl font-heading font-semibold text-[#14121F]"
        >
          Grading System
        </Link>
        
        <Link 
          href="/gpa-calculator" 
          onClick={onClose}
          className="mt-8 bg-[#14121F] text-white px-8 py-3 rounded-full text-lg font-medium shadow-md"
        >
          Calculate GPA
        </Link>
      </div>
    </div>
  );
}
