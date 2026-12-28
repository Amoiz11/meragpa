import React, { forwardRef } from "react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  allowDecimals?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className = "", label, error, allowDecimals = false, ...props }, ref) => {
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (props.type === "number") {
        const invalidChars = ["-", "+", "e", "E"];
        if (!allowDecimals) invalidChars.push(".");
        
        if (invalidChars.includes(e.key)) {
          e.preventDefault();
        }
      }
      props.onKeyDown?.(e);
    };

    return (
      <div className="w-full flex flex-col gap-1">
        {label && (
          <label className="text-sm font-medium text-[#161329]">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={`
            w-full px-4 py-2 bg-white border rounded-xl text-[#161329] placeholder:text-[#6B6785]/50
            focus:outline-none focus:ring-2 focus:ring-[#7C6FEA]/20 focus:border-[#7C6FEA]
            transition-all
            ${error ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : "border-[#14121F]/10"}
            ${className}
          `}
          {...props}
          onKeyDown={handleKeyDown}
        />
        {error && (
          <span className="text-xs font-medium text-red-500">
            {error}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
