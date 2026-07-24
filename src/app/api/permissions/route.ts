import { NextResponse } from "next/server";

const mockPermissions = [
  { id: "perm_1", action: "manage:attendance", description: "Mark and override roll attendance" },
  { id: "perm_2", action: "manage:fees", description: "Collect invoice fee payments" },
  { id: "perm_3", action: "manage:users", description: "Suspend or reset user profiles" },
];

export async function GET() {
  return NextResponse.json({ success: true, permissions: mockPermissions });
}
