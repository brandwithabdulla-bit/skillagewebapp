import { NextResponse } from "next/server";

export async function GET(request: Request) {
  return NextResponse.json({
    success: true,
    data: {
      tasks: [
        { id: "t1", title: "Grade 10 Calculus homework evaluation", category: "Homework Review", done: false, progress: 45, items: "18/40 reviews" },
        { id: "t2", title: "Approve Faculty recruitment contracts", category: "Faculty Request", done: true, progress: 100, items: "3/3 approvals" },
        { id: "t3", title: "Review CS DBMS Normalization assignments", category: "Assignment Review", done: false, progress: 15, items: "6/40 reviews" },
        { id: "t4", title: "Pending Fee reminders auto-SMS clearance", category: "Pending Fees", done: false, progress: 85, items: "155/182 sent" },
        { id: "t5", title: "Authorize student sick leave requests", category: "Leave Request", done: false, progress: 0, items: "4 approvals pending" },
        { id: "t6", title: "Board meeting presentation preparation", category: "Upcoming Meeting", done: false, progress: 50, items: "Draft complete" },
      ],
    },
  });
}
