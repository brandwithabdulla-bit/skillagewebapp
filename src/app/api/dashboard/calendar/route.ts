import { NextResponse } from "next/server";

export async function GET(request: Request) {
  // Calendar dates mapping for July 2026 (corresponding to current local time July 2026)
  return NextResponse.json({
    success: true,
    data: [
      { id: "e1", title: "Algebra Mid-Term Exam", date: "2026-07-28", type: "Examination", time: "10:00 AM", description: "Grade 10 math exam in Room 4B" },
      { id: "e2", title: "DBMS Normalization Project Due", date: "2026-07-29", type: "Assignment Due", time: "11:59 PM", description: "CS assignment submission link closes" },
      { id: "e3", title: "Quarter 2 Fee Clearance Deadline", date: "2026-07-30", type: "Fee Deadline", time: "05:00 PM", description: "Invoices overdue after today" },
      { id: "e4", title: "Parent Teacher Council Meeting", date: "2026-08-05", type: "Meeting", time: "02:00 PM", description: "Auditorium discussion on term performance" },
      { id: "e5", title: "Independent Coding Hackathon", date: "2026-08-02", type: "Event", time: "09:00 AM", description: "24-hour coding sprint at labs" },
      { id: "e6", title: "Newtonian Physics Lab submission", date: "2026-07-27", type: "Homework Deadline", time: "08:00 AM", description: "Submit worksheets to Shalini Gupta" },
      { id: "e7", title: "LMS Server Maintenance downtime", date: "2026-07-31", type: "System Alert", time: "01:00 AM", description: "Scheduled cloud hosting backups" },
    ],
  });
}
