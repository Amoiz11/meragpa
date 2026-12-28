"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";

export interface SearchableSelectProps {
  label?: string;
  options: { value: string; label: string }[];
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  allowSearch?: boolean;
  allowCustom?: boolean;
  dropdownPosition?: 'top' | 'bottom';
}

export function SearchableSelect({ 
  label, 
  options, 
  placeholder, 
  value, 
  onChange,
  allowSearch = true,
  allowCustom = true,
  dropdownPosition = 'bottom'
}: SearchableSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setHighlightedIndex(0);
  }, [searchTerm]);

  // Sync internal search term when external value changes
  useEffect(() => {
    const matchedOption = options.find(o => o.value === value);
    setSearchTerm(matchedOption ? matchedOption.label : value);
  }, [value, options]);

  // Handle clicking outside to close dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        // Revert search term to currently selected value on blur if not confirmed
        const matchedOption = options.find(o => o.value === value);
        setSearchTerm(matchedOption ? matchedOption.label : value);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [value, options]);

  const filteredOptions = allowSearch 
    ? options.filter(opt => 
        opt.label.toLowerCase().includes(searchTerm.toLowerCase()) || 
        opt.value.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : options;

  const showCustomOption = allowCustom && searchTerm.trim() !== "" && !options.some(opt => opt.label.toLowerCase() === searchTerm.trim().toLowerCase());
  const totalItems = filteredOptions.length + (showCustomOption ? 1 : 0);

  return (
    <div className="w-full flex flex-col gap-1 relative" ref={wrapperRef}>
      {label && (
        <label className="text-sm font-medium text-[#161329]">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          type="text"
          className={`w-full px-4 py-2 bg-white border border-[#14121F]/10 rounded-xl text-[#161329] focus:outline-none focus:ring-2 focus:ring-[#7C6FEA]/20 focus:border-[#7C6FEA] transition-all pr-10 ${
            !allowSearch ? 'cursor-pointer' : ''
          }`}
          placeholder={placeholder || "Search or type custom..."}
          value={searchTerm}
          readOnly={!allowSearch}
          onChange={(e) => {
            if (!allowSearch) return;
            setSearchTerm(e.target.value);
            setIsOpen(true);
          }}
          onKeyDown={(e) => {
            if (!isOpen && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
              setIsOpen(true);
              e.preventDefault();
              return;
            }
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              setHighlightedIndex(prev => (prev < totalItems - 1 ? prev + 1 : prev));
            } else if (e.key === 'ArrowUp') {
              e.preventDefault();
              setHighlightedIndex(prev => (prev > 0 ? prev - 1 : prev));
            } else if (e.key === 'Enter') {
              e.preventDefault();
              if (isOpen && totalItems > 0) {
                if (highlightedIndex < filteredOptions.length) {
                  const opt = filteredOptions[highlightedIndex];
                  onChange(opt.value);
                  setSearchTerm(opt.label);
                } else if (showCustomOption) {
                  onChange(searchTerm.trim());
                  setSearchTerm(searchTerm.trim());
                }
                setIsOpen(false);
              }
            } else if (e.key === 'Escape') {
              setIsOpen(false);
              const matchedOption = options.find(o => o.value === value);
              setSearchTerm(matchedOption ? matchedOption.label : value);
            }
          }}
          onFocus={() => setIsOpen(true)}
          onClick={() => setIsOpen(true)}
        />
        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#6B6785]">
          <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
        </div>
      </div>
      
      {/* Dropdown */}
      <div 
        className={`absolute ${
          dropdownPosition === 'top' ? 'bottom-[calc(100%+0.5rem)]' : 'top-[calc(100%+0.5rem)]'
        } left-0 right-0 bg-white border border-[#14121F]/10 rounded-xl shadow-xl z-[150] overflow-hidden transition-all duration-150 ${
          isOpen ? 'opacity-100 visible pointer-events-auto' : 'opacity-0 invisible pointer-events-none border-transparent'
        }`}
      >
        <div className="overflow-y-auto py-1 max-h-80">
          {filteredOptions.map((opt, index) => (
            <button
              key={opt.value}
              type="button"
              className={`w-full text-left px-4 py-2 text-sm transition-colors text-[#161329] ${
                index === highlightedIndex ? 'bg-[#F6F4FE]' : 'hover:bg-[#F6F4FE]'
              }`}
              onMouseEnter={() => setHighlightedIndex(index)}
              onClick={() => {
                onChange(opt.value);
                setSearchTerm(opt.label);
                setIsOpen(false);
              }}
            >
              {opt.label}
            </button>
          ))}
          
          {showCustomOption && (
            <button
              type="button"
              className={`w-full text-left px-4 py-2 text-sm transition-colors text-[#7C6FEA] font-medium ${
                highlightedIndex === filteredOptions.length ? 'bg-[#F6F4FE]' : 'hover:bg-[#F6F4FE]'
              }`}
              onMouseEnter={() => setHighlightedIndex(filteredOptions.length)}
              onClick={() => {
                onChange(searchTerm.trim());
                setSearchTerm(searchTerm.trim());
                setIsOpen(false);
              }}
            >
              Use &quot;{searchTerm.trim()}&quot;
            </button>
          )}

          {filteredOptions.length === 0 && (!allowCustom || searchTerm.trim() === "") && (
            <div className="px-4 py-3 text-sm text-[#6B6785]">
              No options found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
