import { NextResponse } from "next/server";

export async function GET(request: Request) {
  return NextResponse.json({
    success: true,
    data: [
      {
        id: "act_1",
        user: "Rohan Sharma",
        avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=256&auto=format&fit=crop",
        category: "Student Registered",
        action: "enrolled in Science Dept",
        timestamp: "5 mins ago",
      },
      {
        id: "act_2",
        user: "Prof. Rajesh Kumar",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&auto=format&fit=crop",
        category: "Homework Created",
        action: "posted 'Algebra II practice'",
        timestamp: "12 mins ago",
      },
      {
        id: "act_3",
        user: "Kabir Mehta",
        avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=256&auto=format&fit=crop",
        category: "Assignment Submitted",
        action: "uploaded 'Cell Normalization Report'",
        timestamp: "32 mins ago",
      },
      {
        id: "act_4",
        user: "Meenakshi Iyer",
        avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=256&auto=format&fit=crop",
        category: "Fee Paid",
        action: "completed Quarter 2 fee of ₹32,500",
        timestamp: "1 hr ago",
      },
      {
        id: "act_5",
        user: "System Monitor",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop",
        category: "Notification Sent",
        action: "dispatched class rescheduling SMS warnings",
        timestamp: "2 hrs ago",
      },
      {
        id: "act_6",
        user: "Ms. Shalini Gupta",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop",
        category: "Faculty Added",
        action: "registered to Physics Dept",
        timestamp: "Yesterday",
      },
    ],
  });
}
