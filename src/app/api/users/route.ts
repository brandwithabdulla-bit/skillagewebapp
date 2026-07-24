import { NextResponse } from "next/server";

let mockUsers = [
  { id: "usr_1", email: "admin@skillage.in", name: "Super Admin", role: "Super Admin", status: "ACTIVE" },
  { id: "usr_2", email: "sen.ananya@skillage.in", name: "Dr. Ananya Sen", role: "Faculty", status: "ACTIVE" },
  { id: "usr_3", email: "rahul.sharma@skillage.in", name: "Rahul Sharma", role: "Student", status: "ACTIVE" },
];

export async function GET() {
  return NextResponse.json({ success: true, users: mockUsers });
}

export async function POST(request: Request) {
  try {
    const { userId, action, role } = await request.json();

    if (!userId || !action) {
      return NextResponse.json({ success: false, error: "User ID and action are required." }, { status: 400 });
    }

    mockUsers = mockUsers.map(u => {
      if (u.id === userId) {
        if (action === "SUSPEND") return { ...u, status: "SUSPENDED" };
        if (action === "ACTIVATE") return { ...u, status: "ACTIVE" };
        if (action === "ASSIGN_ROLE" && role) return { ...u, role };
      }
      return u;
    });

    return NextResponse.json({ success: true, message: `Successfully performed action: ${action}` });
  } catch (err) {
    return NextResponse.json({ success: false, error: "Failed to perform user update." }, { status: 500 });
  }
}
