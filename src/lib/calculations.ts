import { Course, Semester, GradeScale } from '@/types';

export const calculatePercentage = (obtained: number, total: number): number => {
  if (total <= 0) return 0;
  return (obtained / total) * 100;
};

export const marksToGradePoint = (percentage: number, scale: GradeScale[]): number => {
  const roundedPercentage = Math.round(percentage); // Assuming we round the percentage to nearest whole number
  const grade = scale.find(
    (g) => roundedPercentage >= g.minPercentage && roundedPercentage <= g.maxPercentage
  );
  return grade ? grade.gradePoint : 0.00;
};

export const calculateGpa = (courses: Course[], scale: GradeScale[]): { gpa: number; totalCredits: number; qualityPoints: number } => {
  let totalQualityPoints = 0;
  let totalCredits = 0;

  for (const course of courses) {
    if (
      typeof course.obtainedMarks === 'number' && 
      typeof course.totalMarks === 'number' && 
      typeof course.creditHours === 'number' &&
      course.totalMarks > 0 &&
      course.obtainedMarks >= 0 &&
      course.obtainedMarks <= course.totalMarks
    ) {
      const percentage = calculatePercentage(course.obtainedMarks, course.totalMarks);
      const gradePoint = marksToGradePoint(percentage, scale);
      totalQualityPoints += gradePoint * course.creditHours;
      totalCredits += course.creditHours;
    }
  }

  const gpa = totalCredits > 0 ? totalQualityPoints / totalCredits : 0;

  return {
    gpa: Number(gpa.toFixed(2)),
    totalCredits,
    qualityPoints: Number(totalQualityPoints.toFixed(2)),
  };
};

export const calculateCgpa = (semesters: Semester[]): { cgpa: number; totalCredits: number } => {
  let totalWeightedGpa = 0;
  let totalCredits = 0;

  for (const sem of semesters) {
    if (
      typeof sem.gpa === 'number' && 
      typeof sem.creditHours === 'number' &&
      sem.gpa >= 0 &&
      sem.gpa <= 4 &&
      sem.creditHours > 0 &&
      sem.creditHours <= 30
    ) {
      totalWeightedGpa += sem.gpa * sem.creditHours;
      totalCredits += sem.creditHours;
    }
  }

  const cgpa = totalCredits > 0 ? totalWeightedGpa / totalCredits : 0;

  return {
    cgpa: Number(cgpa.toFixed(2)),
    totalCredits,
  };
};
