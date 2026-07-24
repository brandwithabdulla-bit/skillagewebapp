import { NextResponse } from "next/server";

const mockProfilesData: Record<string, { name: string; avatar: string; email: string; permissions: string[]; department: string; year: string }> = {
  "usr_super_admin": {
    name: "Vikram Malhotra",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop",
    email: "super.admin@skillage.in",
    permissions: ["all", "manage:institutions", "read:logs"],
    department: "System Core",
    year: "2026-27",
  },
  "usr_institution_admin": {
    name: "Dr. Ananya Sen",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=256&auto=format&fit=crop",
    email: "ananya.sen@skillage.in",
    permissions: ["read:dashboard", "manage:departments", "manage:faculty", "manage:students", "manage:fees", "read:reports"],
    department: "Administration",
    year: "2026-27",
  },
  "usr_faculty": {
    name: "Prof. Rajesh Kumar",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&auto=format&fit=crop",
    email: "rajesh.kumar@skillage.in",
    permissions: ["read:dashboard", "read:classes", "manage:attendance", "manage:homework", "manage:assignments", "upload:videos"],
    department: "Mathematics",
    year: "2026-27",
  },
  "usr_student": {
    name: "Kabir Mehta",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=256&auto=format&fit=crop",
    email: "kabir.mehta@skillage.in",
    permissions: ["read:dashboard", "read:lessons", "submit:homework", "submit:assignments", "watch:videos", "read:grades"],
    department: "Science Dept",
    year: "2026-27",
  },
  "usr_parent": {
    name: "Sanjay Mehta",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=256&auto=format&fit=crop",
    email: "sanjay.mehta@gmail.com",
    permissions: ["read:dashboard", "read:child_attendance", "read:child_homework", "read:child_grades", "pay:fees"],
    department: "Parent Desk",
    year: "2026-27",
  },
};

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json({ error: "User ID is required." }, { status: 400 });
    }

    const profile = mockProfilesData[userId];
    if (!profile) {
      return NextResponse.json({ error: "Profile not found." }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      profile: {
        userId,
        ...profile,
        institution: "Skillage Academy (Bangalore)",
      },
    });
  } catch (err) {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
