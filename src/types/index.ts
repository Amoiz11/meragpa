export interface GradeScale {
  minPercentage: number;
  maxPercentage: number;
  gradePoint: number;
  grade?: string;
}

export interface University {
  id: string;
  name: string;
  logoUrl?: string; // Phase 2: Supabase storage URL
  gradingScale: GradeScale[];
}

export interface Course {
  id: string;
  name: string;
  totalMarks: number | '';
  obtainedMarks: number | '';
  creditHours: number | '';
}

export interface Semester {
  id: string;
  name: string;
  gpa: number | '';
  creditHours: number | '';
}

export interface StudentInfo {
  fullName: string;
  rollNumber: string;
  degreeProgram: string;
  universityId: string;
  semester: string;
}
