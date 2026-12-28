import React from "react";
import { X } from "lucide-react";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";

interface CourseRowProps {
  id: string;
  name: string;
  totalMarks: number | '';
  obtainedMarks: number | '';
  creditHours: number | '';
  onUpdate: (id: string, field: string, value: string | number) => void;
  onRemove: (id: string) => void;
  showRemove: boolean;
}

export function CourseRow({
  id,
  name,
  totalMarks,
  obtainedMarks,
  creditHours,
  onUpdate,
  onRemove,
  showRemove
}: CourseRowProps) {
  const isObtainedInvalid = typeof obtainedMarks === 'number' && typeof totalMarks === 'number' && (obtainedMarks < 0 || obtainedMarks > totalMarks);
  const obtainedError = isObtainedInvalid ? `0 - ${totalMarks}` : undefined;

  const isTotalInvalid = typeof totalMarks === 'number' && (totalMarks <= 0 || totalMarks > 100);
  const totalError = isTotalInvalid ? `1 - 100` : undefined;

  return (
    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center p-4 bg-white/50 rounded-xl border border-white/40 relative">
      <div className="w-full sm:w-[35%]">
        <Input
          label="Subject Name"
          placeholder="e.g. Calculus"
          value={name}
          onChange={(e) => onUpdate(id, 'name', e.target.value)}
        />
      </div>
      <div className="w-full sm:w-[15%]">
        <Input
          label="Total Marks"
          type="number"
          placeholder="100"
          value={totalMarks}
          onChange={(e) => onUpdate(id, 'totalMarks', e.target.value === '' ? '' : Number(e.target.value))}
          min="1"
          max="100"
          error={totalError}
        />
      </div>
      <div className="w-full sm:w-[20%]">
        <Input
          label="Obtained"
          type="number"
          placeholder="Marks"
          value={obtainedMarks}
          onChange={(e) => onUpdate(id, 'obtainedMarks', e.target.value === '' ? '' : Number(e.target.value))}
          min="0"
          max={totalMarks}
          error={obtainedError}
        />
      </div>
      <div className="w-full sm:w-[20%]">
        <Select
          label="Cr. Hours"
          placeholder="Select"
          value={creditHours === '' ? '' : creditHours.toString()}
          onChange={(e) => onUpdate(id, 'creditHours', e.target.value === '' ? '' : Number(e.target.value))}
          options={[
            { value: '1', label: '1' },
            { value: '2', label: '2' },
            { value: '3', label: '3' },
          ]}
        />
      </div>
      <div className="absolute top-2 right-2 sm:static sm:top-auto sm:right-auto sm:mt-6">
        {showRemove ? (
          <button
            onClick={() => onRemove(id)}
            className="p-2 text-[#6B6785] hover:text-red-500 transition-colors rounded-full hover:bg-red-50"
            aria-label="Remove course"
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
