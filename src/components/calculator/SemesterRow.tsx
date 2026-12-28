import React from "react";
import { X } from "lucide-react";
import { Input } from "../ui/Input";

interface SemesterRowProps {
  id: string;
  name: string;
  gpa: number | '';
  creditHours: number | '';
  onUpdate: (id: string, field: string, value: string | number) => void;
  onRemove: (id: string) => void;
  showRemove: boolean;
}

export function SemesterRow({
  id,
  name,
  gpa,
  creditHours,
  onUpdate,
  onRemove,
  showRemove
}: SemesterRowProps) {
  const isGpaInvalid = typeof gpa === 'number' && (gpa < 0 || gpa > 4);
  const gpaError = isGpaInvalid ? `0.00 - 4.00` : undefined;

  const isCreditInvalid = typeof creditHours === 'number' && (creditHours <= 0 || creditHours > 30);
  const creditError = isCreditInvalid ? `1 - 30` : undefined;

  return (
    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center p-4 bg-white/50 rounded-xl border border-white/40 relative">
      <div className="w-full sm:w-[40%] flex items-center pl-2">
        <span className="font-heading font-medium text-[#14121F] text-[15px] sm:text-base whitespace-nowrap">
          {name}
        </span>
      </div>
      <div className="w-full sm:w-[25%]">
        <Input
          type="number"
          placeholder="GPA (0.00 - 4.00)"
          value={gpa}
          onChange={(e) => {
            const val = e.target.value;
            if (val === '') return onUpdate(id, 'gpa', '');
            if (val.includes('.') && val.split('.')[1].length > 2) return;
            onUpdate(id, 'gpa', Number(val));
          }}
          aria-label="GPA"
          min="0"
          max="4"
          step="0.01"
          error={gpaError}
          allowDecimals={true}
        />
      </div>
      <div className="w-full sm:w-[25%]">
        <Input
          type="number"
          placeholder="Credit Hours"
          value={creditHours}
          onChange={(e) => onUpdate(id, 'creditHours', e.target.value === '' ? '' : Number(e.target.value))}
          aria-label="Credit Hours"
          min="1"
          max="30"
          error={creditError}
        />
      </div>
      <div className="absolute top-2 right-2 sm:static sm:top-auto sm:right-auto">
        {showRemove ? (
          <button
            onClick={() => onRemove(id)}
            className="p-2 text-[#6B6785] hover:text-red-500 transition-colors rounded-full hover:bg-red-50"
            aria-label="Remove semester"
          >
            <X className="w-5 h-5" />
          </button>
        ) : (
          <div className="hidden sm:block w-9 h-9" />
        )}
      </div>
    </div>
  );
}
