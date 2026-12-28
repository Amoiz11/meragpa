"use client";

import { useState, useMemo } from "react";
import { useUniversities } from "@/lib/universities";
import { calculateGpa } from "@/lib/calculations";
import { Course, StudentInfo } from "@/types";
import { generateTranscriptPdf } from "@/components/transcript/generateTranscriptPdf";
import ParticleBackground from "@/components/background/ParticleBackground";
import { CourseRow } from "@/components/calculator/CourseRow";
import { GpaSummaryCard } from "@/components/calculator/GpaSummaryCard";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { SearchableSelect } from "@/components/ui/SearchableSelect";
import { Button } from "@/components/ui/Button";
import { Plus, X } from "lucide-react";

export default function GpaCalculator() {
  const [studentInfo, setStudentInfo] = useState<StudentInfo>({
    fullName: "",
    rollNumber: "",
    degreeProgram: "",
    universityId: "",
    semester: ""
  });

  const [courses, setCourses] = useState<Course[]>([
    { id: Math.random().toString(36).substring(2, 9), name: "", totalMarks: 100, obtainedMarks: '', creditHours: '' },
    { id: Math.random().toString(36).substring(2, 9), name: "", totalMarks: 100, obtainedMarks: '', creditHours: '' },
    { id: Math.random().toString(36).substring(2, 9), name: "", totalMarks: 100, obtainedMarks: '', creditHours: '' }
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const { universities, loading, error } = useUniversities();

  const selectedUniversity = universities.find(u => u.id === studentInfo.universityId) || universities[0];

  const { gpa, totalCredits, qualityPoints } = useMemo(() => {
    if (!selectedUniversity) return { gpa: 0, totalCredits: 0, qualityPoints: 0 };
    return calculateGpa(courses, selectedUniversity.gradingScale);
  }, [courses, selectedUniversity]);

  const handleStudentInfoChange = (field: keyof StudentInfo, value: string) => {
    setStudentInfo(prev => ({ ...prev, [field]: value }));
  };

  const updateCourse = (id: string, field: string, value: string | number) => {
    setCourses(prev => prev.map(c => c.id === id ? { ...c, [field]: value } : c));
  };

  const addCourse = () => {
    if (courses.length >= 15) return;
    setCourses(prev => [...prev, { id: Math.random().toString(36).substring(2, 9), name: "", totalMarks: 100, obtainedMarks: '', creditHours: '' }]);
  };

  const addLab = () => {
    if (courses.length >= 15) return;
    setCourses(prev => [...prev, { id: Math.random().toString(36).substring(2, 9), name: "", totalMarks: 50, obtainedMarks: '', creditHours: 1 }]);
  };

  const removeCourse = (id: string) => {
    setCourses(prev => prev.filter(c => c.id !== id));
  };

  const handleDownloadClick = () => {
    if (totalCredits === 0) {
      alert("Please add at least one valid subject with credit hours before generating your transcript.");
      return;
    }
    const incompleteCourse = courses.find(c => c.obtainedMarks === '' || c.creditHours === '');
    if (incompleteCourse) {
      alert("Please fill in marks and credit hours for all subjects before downloading.");
      return;
    }
    setIsModalOpen(true);
  };

  const submitModal = async () => {
    setIsGenerating(true);
    try {
      await generateTranscriptPdf(studentInfo, selectedUniversity, courses);
      setIsModalOpen(false);
    } catch (err) {
      console.error('Failed to generate PDF:', err);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const universityOptions = universities.map(u => ({ value: u.id, label: u.name }));

  const missingNameCourseIndex = courses.findIndex(course => 
    typeof course.obtainedMarks === 'number' && 
    typeof course.totalMarks === 'number' && 
    typeof course.creditHours === 'number' &&
    course.totalMarks > 0 &&
    course.obtainedMarks >= 0 &&
    course.obtainedMarks <= course.totalMarks &&
    course.name.trim() === ''
  );

  const missingCreditCourseIndex = courses.findIndex(course => 
    typeof course.obtainedMarks === 'number' && 
    typeof course.totalMarks === 'number' && 
    course.totalMarks > 0 &&
    course.obtainedMarks >= 0 &&
    course.obtainedMarks <= course.totalMarks &&
    course.creditHours === ''
  );

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col relative">
      <div className="absolute inset-0 z-0 opacity-50 pointer-events-none">
        <ParticleBackground />
      </div>

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 z-10">
        <div className="mb-12">
          <h1 className="text-4xl font-heading font-bold text-[#14121F] mb-4">
            GPA Calculator
          </h1>
          <p className="text-[#6B6785] max-w-2xl">
            Enter your marks below. The calculator automatically applies your university's exact grading scale.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 space-y-8">
            {/* Subjects List */}
            <div className="bg-white/70 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-white/40 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-heading font-semibold text-[#14121F]">Subjects</h2>
                <div className="flex gap-3">
                  <Button variant="outline" size="sm" onClick={addLab} className="gap-2" disabled={courses.length >= 15}>
                    <Plus className="w-4 h-4" />
                    Add Lab
                  </Button>
                  <Button variant="outline" size="sm" onClick={addCourse} className="gap-2" disabled={courses.length >= 15}>
                    <Plus className="w-4 h-4" />
                    Add Subject
                  </Button>
                </div>
              </div>

              <div className="space-y-4">
                {courses.map((course) => (
                  <CourseRow
                    key={course.id}
                    {...course}
                    onUpdate={updateCourse}
                    onRemove={removeCourse}
                    showRemove={courses.length > 1}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <GpaSummaryCard
              type="GPA"
              value={gpa}
              totalCredits={totalCredits}
              qualityPoints={qualityPoints}
              onDownload={handleDownloadClick}
            />
          </div>
        </div>
      </div>

      {/* Download Transcript Modal */}
      <div 
        className={`fixed inset-0 z-[100] flex items-center justify-center p-4 transition-all duration-300 ${
          isModalOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <div 
          className="absolute inset-0 bg-[#14121F]/40 backdrop-blur-sm transition-opacity duration-300" 
          onClick={() => setIsModalOpen(false)} 
        />
        <div 
          className={`bg-white rounded-2xl max-w-md w-full relative shadow-2xl transition-all duration-300 transform overflow-hidden max-h-[85vh] ${
            isModalOpen ? "scale-100 translate-y-0" : "scale-95 translate-y-4"
          }`}
        >
          <button 
            onClick={() => setIsModalOpen(false)}
            className="absolute top-4 right-4 p-2 text-[#6B6785] hover:text-[#14121F] transition-colors rounded-full hover:bg-gray-100 z-10 bg-white shadow-sm"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="px-6 py-5 overflow-y-auto">
            <h2 className="text-xl font-heading font-bold text-[#14121F] mb-1 pr-8">
              We need a few details to generate your transcript.
            </h2>
            <p className="text-[#6B6785] text-sm mb-4">
              This information will be printed directly on your official PDF document.
            </p>

            <div className="space-y-2.5 mb-5">
              <Input 
                label="Full Name" 
                placeholder="e.g. ABDUL MOIZ"
                value={studentInfo.fullName}
                onChange={(e) => handleStudentInfoChange('fullName', e.target.value)}
              />
              <Input 
                label="Roll Number" 
                placeholder="e.g. 2025F-BSE-101"
                value={studentInfo.rollNumber}
                onChange={(e) => handleStudentInfoChange('rollNumber', e.target.value)}
              />
              <SearchableSelect 
                label="University" 
                placeholder={loading ? "Loading universities..." : error ? "Failed to load" : "Search or type your university"}
                options={universityOptions}
                value={studentInfo.universityId}
                onChange={(value) => handleStudentInfoChange('universityId', value)}
              />
            <div className="grid grid-cols-2 gap-4">
              <Input 
                label="Degree Program" 
                placeholder="e.g. BSSE"
                value={studentInfo.degreeProgram}
                onChange={(e) => handleStudentInfoChange('degreeProgram', e.target.value)}
              />
              <SearchableSelect 
                label="Semester" 
                placeholder="Select"
                allowSearch={false}
                allowCustom={false}
                dropdownPosition="top"
                options={[
                  { value: '1', label: '1st Semester' },
                  { value: '2', label: '2nd Semester' },
                  { value: '3', label: '3rd Semester' },
                  { value: '4', label: '4th Semester' },
                  { value: '5', label: '5th Semester' },
                  { value: '6', label: '6th Semester' },
                  { value: '7', label: '7th Semester' },
                  { value: '8', label: '8th Semester' },
                ]}
                value={studentInfo.semester}
                onChange={(value) => handleStudentInfoChange('semester', value)}
              />
            </div>
          </div>

          {totalCredits === 0 ? (
            <div className="text-red-500 text-sm text-center mb-3">
              * At least one valid, completed course is required.
            </div>
          ) : missingCreditCourseIndex !== -1 ? (
            <div className="text-red-500 text-sm text-center mb-3">
              * Select credit hours for row {missingCreditCourseIndex + 1} before generating your transcript.
            </div>
          ) : missingNameCourseIndex !== -1 && (
            <div className="text-red-500 text-sm text-center mb-3">
              * Add a subject name for row {missingNameCourseIndex + 1} before generating your transcript.
            </div>
          )}
          <div className="flex gap-3">
            <Button 
              variant="outline" 
              fullWidth 
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </Button>
            <Button 
              fullWidth 
              onClick={submitModal} 
              disabled={isGenerating || !studentInfo.fullName || !studentInfo.rollNumber || !studentInfo.universityId || !studentInfo.semester || totalCredits === 0 || missingNameCourseIndex !== -1 || missingCreditCourseIndex !== -1}
            >
              {isGenerating ? "Generating..." : "Generate PDF"}
            </Button>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
}
