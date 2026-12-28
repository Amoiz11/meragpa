import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { Course, StudentInfo, University } from "@/types";
import { calculatePercentage, marksToGradePoint, calculateGpa } from "@/lib/calculations";
import { registerCustomFonts } from "./fonts";

export const generateTranscriptPdf = async (
  studentInfo: StudentInfo,
  university: University,
  courses: Course[]
) => {
  const doc = new jsPDF("p", "mm", "a4");
  
  // Register and apply custom fonts
  registerCustomFonts(doc);
  
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 20;

  // 1. Decorative Outer Frame
  // Soft off-white background
  doc.setFillColor(249, 248, 254);
  doc.rect(0, 0, pageWidth, pageHeight, "F");

  // Outer thin navy border
  doc.setDrawColor(20, 18, 31);
  doc.setLineWidth(0.3);
  doc.roundedRect(12, 12, pageWidth - 24, pageHeight - 24, 3, 3);
  
  // Inner slightly thicker violet border
  doc.setDrawColor(124, 111, 234);
  doc.setLineWidth(1.2);
  doc.roundedRect(14, 14, pageWidth - 28, pageHeight - 28, 2, 2);

  // 2. Header Band
  let logoLoaded = false;
  if (university.logoUrl) {
    try {
      const response = await fetch(university.logoUrl, { mode: 'cors' });
      if (response.ok) {
        const blob = await response.blob();
        const objectUrl = URL.createObjectURL(blob);
        
        const base64 = await new Promise<string>((resolve, reject) => {
          const img = new Image();
          img.onload = () => {
            const canvas = document.createElement("canvas");
            canvas.width = img.width;
            canvas.height = img.height;
            const ctx = canvas.getContext("2d");
            if (ctx) {
              ctx.drawImage(img, 0, 0);
              resolve(canvas.toDataURL("image/png"));
            } else {
              reject(new Error("No canvas context"));
            }
            URL.revokeObjectURL(objectUrl);
          };
          img.onerror = (e) => {
            URL.revokeObjectURL(objectUrl);
            reject(e);
          };
          img.src = objectUrl;
        });

        // Add to PDF
        const img = new Image();
        img.src = base64;
        await new Promise((resolve) => { img.onload = resolve; });
        const ratio = img.width / img.height;
        let w = 28;
        let h = 28;
        if (ratio > 1) { h = w / ratio; } else { w = h * ratio; }
        
        doc.addImage(base64, "PNG", pageWidth / 2 - w / 2, 20, w, h);
        logoLoaded = true;
      }
    } catch (e) {
      console.error("Failed to load university logo for PDF", e);
    }
  }

  const headerY = logoLoaded ? 58 : 30;
  doc.setFont("Space Grotesk", "bold");
  doc.setFontSize(22);
  doc.setTextColor(20, 18, 31);
  doc.text(university.name.toUpperCase(), pageWidth / 2, headerY, { align: "center" });

  doc.setFont("Space Grotesk", "bold");
  doc.setFontSize(11);
  doc.setTextColor(124, 111, 234); // Violet accent
  doc.text("ACADEMIC TRANSCRIPT (UNOFFICIAL)", pageWidth / 2, headerY + 8, { align: "center" });

  // 3. Student Identity Block
  const idY = headerY + 28;
  doc.setFont("Space Grotesk", "bold");
  doc.setFontSize(24);
  doc.setTextColor(20, 18, 31);
  doc.text(studentInfo.fullName || "Student Name", margin + 5, idY);
  
  doc.setFont("Inter", "normal");
  doc.setFontSize(9);
  doc.setTextColor(107, 103, 133);
  doc.text("ROLL NO.", margin + 5, idY + 8);
  doc.text("PROGRAM", margin + 45, idY + 8);
  doc.text("SEMESTER", margin + 95, idY + 8);

  doc.setFont("IBM Plex Mono", "normal");
  doc.setFontSize(10);
  doc.setTextColor(20, 18, 31);
  doc.text(studentInfo.rollNumber || "-", margin + 5, idY + 13);
  
  doc.setFont("Space Grotesk", "bold");
  doc.text(studentInfo.degreeProgram || "-", margin + 45, idY + 13);
  
  doc.setFont("IBM Plex Mono", "normal");
  doc.text(studentInfo.semester || "-", margin + 95, idY + 13);

  // 4. Prominent GPA Display
  const { gpa, totalCredits, qualityPoints } = calculateGpa(courses, university.gradingScale);
  
  const badgeX = pageWidth - margin - 15;
  const badgeY = idY - 2;
  
  doc.setDrawColor(124, 111, 234);
  doc.setLineWidth(0.5);
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(badgeX - 18, badgeY - 16, 36, 32, 3, 3, "FD");

  doc.setFont("Inter", "normal");
  doc.setFontSize(7);
  doc.setTextColor(107, 103, 133);
  doc.text("SEMESTER GPA", badgeX, badgeY - 8, { align: "center" });

  doc.setFont("Space Grotesk", "bold");
  doc.setFontSize(26);
  doc.setTextColor(20, 18, 31);
  doc.text(gpa.toFixed(2), badgeX, badgeY + 4, { align: "center" });

  doc.setFont("Inter", "normal");
  doc.setFontSize(7);
  doc.setTextColor(124, 111, 234);
  doc.text("POINTS: " + qualityPoints.toFixed(1), badgeX, badgeY + 12, { align: "center" });

  // 5. Course Table
  const tableColumn = ["Subject Name", "Cr. Hr", "Marks", "%", "GP"];
  const tableRows: any[] = [];

  courses.forEach(course => {
    if (
      typeof course.obtainedMarks === 'number' && 
      typeof course.totalMarks === 'number' && 
      typeof course.creditHours === 'number' &&
      course.totalMarks > 0 &&
      course.obtainedMarks >= 0 &&
      course.obtainedMarks <= course.totalMarks
    ) {
      const percentage = calculatePercentage(course.obtainedMarks, course.totalMarks);
      const gp = marksToGradePoint(percentage, university.gradingScale);
      
      const gpStr = gp.toFixed(2);
      
      tableRows.push([
        course.name || "Untitled Subject",
        course.creditHours.toString(),
        `${course.obtainedMarks} / ${course.totalMarks}`,
        percentage.toFixed(1) + "%",
        gpStr
      ]);
    }
  });

  autoTable(doc, {
    startY: idY + 22,
    margin: { left: margin, right: margin },
    head: [tableColumn],
    body: tableRows,
    theme: 'grid',
    headStyles: { 
      fillColor: [20, 18, 31], 
      textColor: [255, 255, 255],
      font: "Space Grotesk",
      fontStyle: "bold",
      fontSize: 10,
      halign: 'center'
    },
    bodyStyles: {
      font: "IBM Plex Mono",
      fontSize: 9,
      textColor: [20, 18, 31],
      halign: 'center'
    },
    columnStyles: {
      0: { font: "Inter", halign: 'left' }
    },
    alternateRowStyles: { fillColor: [246, 244, 254] }, // Very subtle lavender tint for rows
  });

  // @ts-ignore
  const finalY = (doc as any).lastAutoTable?.finalY || (idY + 30);

  // 6. Totals Row
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(20, 18, 31);
  doc.setLineWidth(0.3);
  doc.rect(margin, finalY + 5, pageWidth - margin * 2, 12, "FD");
  
  doc.setFont("Space Grotesk", "bold");
  doc.setFontSize(9);
  doc.setTextColor(20, 18, 31);
  doc.text("TOTALS", margin + 5, finalY + 13);
  
  doc.setFont("Inter", "normal");
  doc.text("CREDITS:", pageWidth / 2 - 20, finalY + 13);
  doc.text("POINTS:", pageWidth - margin - 35, finalY + 13);
  
  doc.setFont("IBM Plex Mono", "normal");
  doc.text(totalCredits.toString(), pageWidth / 2 - 2, finalY + 13);
  doc.text(qualityPoints.toFixed(2), pageWidth - margin - 18, finalY + 13);

  // 7. Grading Scale Reference & 8. Verification Block
  let bottomSectionY = finalY + 25;
  if (bottomSectionY > pageHeight - margin - 60) {
    doc.addPage();
    doc.setFillColor(249, 248, 254);
    doc.rect(0, 0, pageWidth, pageHeight, "F");
    doc.setDrawColor(20, 18, 31);
    doc.setLineWidth(0.3);
    doc.roundedRect(12, 12, pageWidth - 24, pageHeight - 24, 3, 3);
    doc.setDrawColor(124, 111, 234);
    doc.setLineWidth(1.2);
    doc.roundedRect(14, 14, pageWidth - 28, pageHeight - 28, 2, 2);
    bottomSectionY = margin + 10;
  }
  
  doc.setFont("Space Grotesk", "bold");
  doc.setFontSize(9);
  doc.setTextColor(20, 18, 31);
  doc.text("GRADING SCALE REFERENCE", margin + 1, bottomSectionY);
  
  const scaleRows: string[][] = [];
  const sortedScale = [...university.gradingScale].sort((a, b) => b.minPercentage - a.minPercentage);
  sortedScale.forEach(s => {
    scaleRows.push([`${s.minPercentage}% - ${s.maxPercentage}%`, s.grade || "-", s.gradePoint.toFixed(2)]);
  });

  autoTable(doc, {
    startY: bottomSectionY + 3,
    margin: { left: margin, right: pageWidth / 2 + 15 },
    head: [["Marks", "Grade", "GP"]],
    body: scaleRows,
    theme: 'grid',
    headStyles: { 
      fillColor: [20, 18, 31], 
      textColor: [255, 255, 255], 
      fontSize: 7, 
      font: 'Space Grotesk', 
      fontStyle: 'bold',
      halign: 'center'
    },
    bodyStyles: { 
      fontSize: 7, 
      textColor: [20, 18, 31], 
      font: 'IBM Plex Mono',
      halign: 'center'
    },
    columnStyles: {
      0: { halign: 'left' }
    },
    alternateRowStyles: { fillColor: [246, 244, 254] },
    styles: { cellPadding: 1 }
  });

  // Verification Block
  const verifyY = bottomSectionY + 40;
  doc.setDrawColor(20, 18, 31);
  doc.setLineWidth(0.3);
  doc.line(pageWidth - margin - 60, verifyY, pageWidth - margin, verifyY);
  doc.setFont("Inter", "normal");
  doc.setFontSize(8);
  doc.setTextColor(107, 103, 133);
  doc.text("AUTHORIZED SIGNATURE / SEAL", pageWidth - margin - 30, verifyY + 5, { align: "center" });

  // 9. Footer & Watermark
  const footerY = pageHeight - 17; // Flush with inner border at pageHeight - 14
  
  // Subtle Watermark
  doc.setFont("Space Grotesk", "bold");
  doc.setFontSize(40);
  doc.setTextColor(20, 18, 31);
  doc.setGState(new (doc as any).GState({ opacity: 0.04 }));
  doc.text("MeraGPA", pageWidth - margin - 32, bottomSectionY + 7.5, { align: "center" });
  doc.setGState(new (doc as any).GState({ opacity: 1.0 }));

  // Disclaimer
  doc.setFont("Inter", "normal");
  doc.setFontSize(7);
  doc.setTextColor(107, 103, 133);
  doc.text(
    "This Transcript is auto-generated for estimation purposes. Verify with official records.",
    pageWidth / 2, footerY, { align: "center" }
  );

  // Branding
  doc.setFont("Space Grotesk", "bold");
  doc.setTextColor(20, 18, 31);
  doc.setFontSize(9.5);
  doc.text("Generated with MeraGPA", margin, footerY - 6);
  
  // Date
  const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  doc.setFont("IBM Plex Mono", "normal");
  doc.setFontSize(9.5);
  doc.text(`DATE: ${today}`, pageWidth - margin, footerY - 6, { align: "right" });

  doc.save(`Transcript_${studentInfo.rollNumber || 'Download'}.pdf`);
};
