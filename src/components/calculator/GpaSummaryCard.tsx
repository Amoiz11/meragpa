import React, { useEffect, useState } from "react";
import { GlassCard } from "../ui/GlassCard";
import { Button } from "../ui/Button";
import { Download } from "lucide-react";

interface GpaSummaryCardProps {
  type: "GPA" | "CGPA";
  value: number;
  totalCredits: number;
  qualityPoints?: number;
  onDownload?: () => void;
  isDownloadDisabled?: boolean;
}

export function GpaSummaryCard({
  type,
  value,
  totalCredits,
  qualityPoints,
  onDownload,
  isDownloadDisabled = false
}: GpaSummaryCardProps) {
  const [animatedValue, setAnimatedValue] = useState(0);

  // Animate the GPA value and stroke
  useEffect(() => {
    setAnimatedValue(value);
  }, [value]);

  const radius = 70;
  const strokeWidth = 14;
  const normalizedRadius = radius - strokeWidth / 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  // Based on a 4.0 scale
  const strokeDashoffset = circumference - (animatedValue / 4) * circumference;

  return (
    <GlassCard className="flex flex-col h-full sticky top-24">
      <h3 className="font-heading font-semibold text-xl text-[#14121F] mb-4 text-center">
        {type} Summary
      </h3>
      
      <div className="flex-grow flex flex-col items-center justify-center py-6 relative">
        <svg
          height={radius * 2}
          width={radius * 2}
          className="transform -rotate-90"
        >
          {/* Background Ring */}
          <circle
            stroke="#14121F"
            strokeOpacity="0.05"
            fill="transparent"
            strokeWidth={strokeWidth}
            r={normalizedRadius}
            cx={radius}
            cy={radius}
          />
          {/* Progress Ring */}
          <circle
            stroke="url(#gradient)"
            fill="transparent"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference + ' ' + circumference}
            style={{ strokeDashoffset, transition: 'stroke-dashoffset 0.8s ease-out' }}
            strokeLinecap="round"
            r={normalizedRadius}
            cx={radius}
            cy={radius}
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7C6FEA" />
              <stop offset="100%" stopColor="#4F8EF7" />
            </linearGradient>
          </defs>
        </svg>

        {/* Center Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <div className="text-4xl font-mono font-bold text-[#14121F]">
            {value.toFixed(2)}
          </div>
          <div className="text-[10px] font-medium text-[#6B6785] uppercase tracking-wider mt-1">
            Final {type}
          </div>
        </div>
      </div>

      <div className="space-y-4 mb-6 mt-2">
        <div className="flex justify-between items-center py-2 border-b border-[#14121F]/10">
          <span className="text-sm text-[#6B6785]">Total Credit Hours</span>
          <span className="font-mono font-medium text-[#14121F]">{totalCredits}</span>
        </div>
        {qualityPoints !== undefined && (
          <div className="flex justify-between items-center py-2 border-b border-[#14121F]/10">
            <span className="text-sm text-[#6B6785]">Quality Points</span>
            <span className="font-mono font-medium text-[#14121F]">{qualityPoints.toFixed(2)}</span>
          </div>
        )}
      </div>

      {onDownload && (
        <Button 
          fullWidth 
          onClick={onDownload} 
          disabled={isDownloadDisabled}
          className="gap-2"
        >
          <Download className="w-4 h-4" />
          Download Transcript
        </Button>
      )}
    </GlassCard>
  );
}
