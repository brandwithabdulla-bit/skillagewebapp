import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    success: true,
    data: {
      currentAcademicYear: "2026-2027",
      departmentsCount: 5,
      programsCount: 6,
      coursesCount: 18,
      subjectsCount: 42,
      facultyAssigned: 242,
      studentsEnrolled: 1850,
      todayClassesCount: 42,
      upcomingExamsCount: 4,
      pendingTimetableCount: 0,
      
      // Visual distribution splits
      courseDistribution: [
        { name: "Computer Sci", count: 8 },
        { name: "Mathematics", count: 4 },
        { name: "Physics", count: 3 },
        { name: "Chemistry", count: 3 },
      ],
      semesterDistribution: [
        { label: "Semester 1", value: 350 },
        { label: "Semester 3", value: 310 },
        { label: "Semester 5", value: 280 },
        { label: "Semester 7", value: 240 },
      ]
    }
  });
}
