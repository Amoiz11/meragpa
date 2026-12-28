import { GradeScale } from '@/types';

export const DEFAULT_GRADING_SCALE: GradeScale[] = [
  { minPercentage: 86, maxPercentage: 100, gradePoint: 4.00, grade: 'A' },
  { minPercentage: 80, maxPercentage: 85.99, gradePoint: 3.66, grade: 'A-' },
  { minPercentage: 75, maxPercentage: 79.99, gradePoint: 3.33, grade: 'B+' },
  { minPercentage: 70, maxPercentage: 74.99, gradePoint: 3.00, grade: 'B' },
  { minPercentage: 67, maxPercentage: 69.99, gradePoint: 2.66, grade: 'B-' },
  { minPercentage: 63, maxPercentage: 66.99, gradePoint: 2.33, grade: 'C+' },
  { minPercentage: 60, maxPercentage: 62.99, gradePoint: 2.00, grade: 'C' },
  { minPercentage: 57, maxPercentage: 59.99, gradePoint: 1.66, grade: 'C-' },
  { minPercentage: 54, maxPercentage: 56.99, gradePoint: 1.33, grade: 'D+' },
  { minPercentage: 50, maxPercentage: 53.99, gradePoint: 1.00, grade: 'D' },
  { minPercentage: 0, maxPercentage: 49.99, gradePoint: 0.00, grade: 'F' },
];
