import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const studentId = searchParams.get("studentId") || "std_1";

  return NextResponse.json({
    success: true,
    data: [
      { id: "tl_1", category: "Admission", title: "Enrolled in B.Tech Computer Science", details: "Admitted into Year 1 Term 1 by Administrator", timestamp: "July 01, 2026, 10:00 AM" },
      { id: "tl_2", category: "Document Upload", title: "Aadhaar Card and Marksheets verified", details: "Uploaded by Admissions Desk", timestamp: "July 01, 2026, 11:30 AM" },
      { id: "tl_3", category: "Fee Payment", title: "Quarter 1 fees of ₹45,000 paid", details: "Online transaction receipt Ref #PAY-4892", timestamp: "July 03, 2026, 03:20 PM" },
      { id: "tl_4", category: "Attendance Updates", title: "Monthly Attendance compiled", details: "Ratio: 98.4% (marked present 24 out of 24 sessions)", timestamp: "July 15, 2026, 05:00 PM" },
      { id: "tl_5", category: "Homework Submission", title: "Submitted Homework: Algebra Worksheet", details: "Late Submission: No • Score: 10/10", timestamp: "July 20, 2026, 09:30 AM" },
      { id: "tl_6", category: "Assignment Submission", title: "Submitted Assignment: Cell Theory Project", details: "Attachments: cell_theory.pdf (4.8MB)", timestamp: "July 22, 2026, 11:00 AM" },
      { id: "tl_7", category: "Faculty Remark", title: "Excellent analytical skill demonstrated", details: "Remarked by Dr. Ananya Sen in CS 101", timestamp: "July 23, 2026, 02:30 PM" },
    ],
  });
}
