import { NextResponse } from "next/server";

export async function GET(request: Request) {
  // Statistics dataset for the 16 cards categorized for better presentation
  return NextResponse.json({
    success: true,
    data: {
      general: [
        { key: "students", label: "Total Students", value: "3,842", trend: "+12.4%", isPositive: true, comparison: "vs last term", type: "number" },
        { key: "faculty", label: "Total Faculty", value: "248", trend: "+3.2%", isPositive: true, comparison: "vs last term", type: "number" },
        { key: "courses", label: "Active Courses", value: "48", trend: "0.0%", isPositive: true, comparison: "no change", type: "number" },
        { key: "departments", label: "Departments", value: "8", trend: "0.0%", isPositive: true, comparison: "no change", type: "number" },
      ],
      academics: [
        { key: "attendance", label: "Today's Attendance", value: "96.2%", trend: "+1.5%", isPositive: true, comparison: "vs yesterday", type: "percentage" },
        { key: "score", label: "Avg Student Score", value: "82.4%", trend: "+2.1%", isPositive: true, comparison: "vs last test", type: "percentage" },
        { key: "pending_homework", label: "Homework Pending", value: "142", trend: "-5.4%", isPositive: true, comparison: "vs last week", type: "number" },
        { key: "pending_assignments", label: "Assignments Pending", value: "78", trend: "+12.8%", isPositive: false, comparison: "vs last week", type: "number" },
        { key: "recorded_classes", label: "Recorded Classes", value: "1,240", trend: "+45 this week", isPositive: true, comparison: "vs last week", type: "number" },
        { key: "live_classes", label: "Upcoming Live Classes", value: "12", trend: "Active today", isPositive: true, comparison: "scheduled", type: "number" },
      ],
      operations: [
        { key: "today_fees", label: "Fee Collection Today", value: "₹4,82,500", trend: "+24.5%", isPositive: true, comparison: "vs last Monday", type: "currency" },
        { key: "revenue", label: "Monthly Revenue", value: "₹18,40,000", trend: "+8.2%", isPositive: true, comparison: "vs last month", type: "currency" },
        { key: "outstanding_fees", label: "Outstanding Fees", value: "₹3,12,000", trend: "-14.2%", isPositive: true, comparison: "vs last month", type: "currency" },
        { key: "certificates", label: "Certificates Issued", value: "312", trend: "+85 this month", isPositive: true, comparison: "vs last month", type: "number" },
        { key: "activity_hours", label: "Total Activity Hours", value: "1,420 hrs", trend: "+120 hrs this week", isPositive: true, comparison: "vs last week", type: "number" },
        { key: "today_events", label: "Today's Events", value: "3", trend: "Ongoing", isPositive: true, comparison: "active", type: "number" },
      ]
    }
  });
}
