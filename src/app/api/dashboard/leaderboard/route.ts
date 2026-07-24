import { NextResponse } from "next/server";

export async function GET(request: Request) {
  return NextResponse.json({
    success: true,
    data: {
      students: [
        { name: "Kabir Mehta", score: "98.4%", badge: "Rank #1", avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=256&auto=format&fit=crop", trend: "up" },
        { name: "Priya Patel", score: "96.8%", badge: "Rank #2", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop", trend: "up" },
        { name: "Rohan Sharma", score: "95.5%", badge: "Rank #3", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&auto=format&fit=crop", trend: "flat" },
        { name: "Anjali Gupta", score: "94.2%", badge: "Rank #4", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=256&auto=format&fit=crop", trend: "up" },
      ],
      faculty: [
        { name: "Prof. Rajesh Kumar", score: "4.92 / 5.0", badge: "Maths", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&auto=format&fit=crop", trend: "up" },
        { name: "Dr. Ananya Sen", score: "4.88 / 5.0", badge: "Comp Sci", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=256&auto=format&fit=crop", trend: "up" },
        { name: "Ms. Shalini Gupta", score: "4.75 / 5.0", badge: "Physics", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop", trend: "flat" },
      ],
      departments: [
        { name: "Computer Science Dept", score: "94.2% efficiency", badge: "Grade A+", avatar: "", trend: "up" },
        { name: "Mathematics Dept", score: "91.8% efficiency", badge: "Grade A", avatar: "", trend: "up" },
        { name: "Physics Dept", score: "88.4% efficiency", badge: "Grade B+", avatar: "", trend: "flat" },
      ],
    },
  });
}
