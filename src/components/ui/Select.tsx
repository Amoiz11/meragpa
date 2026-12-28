import React, { forwardRef } from "react";
import { ChevronDown } from "lucide-react";

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
  placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className = "", label, error, options, ...props }, ref) => {
    return (
      <div className="w-full flex flex-col gap-1 relative">
        {label && (
          <label className="text-sm font-medium text-[#161329]">
            {label}
          </label>
        )}
        <div className="relative">
          <select
            ref={ref}
            className={`
              w-full px-4 py-2 bg-white border rounded-xl text-[#161329] appearance-none cursor-pointer
              focus:outline-none focus:ring-2 focus:ring-[#7C6FEA]/20 focus:border-[#7C6FEA]
              transition-all
              ${error ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : "border-[#14121F]/10"}
              ${className}
            `}
            {...props}
          >
            <option value="" disabled hidden>{props.placeholder || "Select an option"}</option>
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#6B6785]">
            <ChevronDown className="w-4 h-4" />
          </div>
        </div>
        {error && (
          <span className="text-xs font-medium text-red-500">
            {error}
          </span>
        )}
      </div>
    );
  }
);

Select.displayName = "Select";
