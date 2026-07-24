import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const facultyId = searchParams.get("facultyId") || "fac_1";

  return NextResponse.json({
    success: true,
    data: {
      attendanceScore: 98.2,
      teachingHoursScore: 84.5,
      homeworkReviewRate: 96.7,
      assignmentReviewRate: 92.4,
      studentFeedbackRating: 4.92,
      recordedClassesUploads: 24,
      activitiesManagedCount: 6,
      overallPerformanceScore: 93.4,
      monthlyRank: 3,
      departmentRank: 1,
      evaluatedMonth: "2026-07",
    },
  });
}
