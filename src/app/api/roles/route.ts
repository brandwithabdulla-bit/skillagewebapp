import { NextResponse } from "next/server";

const mockRoles = [
  { id: "rl_1", name: "Super Admin", description: "All permissions campus-wide." },
  { id: "rl_2", name: "Institution Admin", description: "Manage single institution config sheets." },
  { id: "rl_3", name: "Faculty", description: "Mark attendance and issue marks." },
  { id: "rl_4", name: "Student", description: "Submit homework and review dashboard." },
];

export async function GET() {
  return NextResponse.json({ success: true, roles: mockRoles });
}
