import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
}

export function Button({ 
  children, 
  variant = "primary", 
  size = "md", 
  fullWidth = false,
  className = "",
  ...props 
}: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center font-medium transition-colors rounded-full whitespace-nowrap";
  
  const variants = {
    primary: "bg-[#14121F] text-white hover:bg-black shadow-sm",
    secondary: "bg-white text-[#14121F] hover:bg-gray-50 border border-gray-200 shadow-sm",
    outline: "border-2 border-[#14121F] text-[#14121F] hover:bg-[#14121F] hover:text-white",
    ghost: "text-[#6B6785] hover:text-[#14121F] hover:bg-[#14121F]/5"
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-2.5 text-base",
    lg: "px-8 py-3.5 text-lg"
  };

  const widthClass = fullWidth ? "w-full" : "";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${widthClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
