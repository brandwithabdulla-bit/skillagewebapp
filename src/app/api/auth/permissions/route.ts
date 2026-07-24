import { NextResponse } from "next/server";

const rolePermissionsMap: Record<string, string[]> = {
  "super_admin": ["all", "manage:institutions", "read:logs"],
  "institution_admin": ["read:dashboard", "manage:departments", "manage:faculty", "manage:students", "manage:fees", "read:reports"],
  "faculty": ["read:dashboard", "read:classes", "manage:attendance", "manage:homework", "manage:assignments", "upload:videos"],
  "student": ["read:dashboard", "read:lessons", "submit:homework", "submit:assignments", "watch:videos", "read:grades"],
  "parent": ["read:dashboard", "read:child_attendance", "read:child_homework", "read:child_grades", "pay:fees"],
};

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const roleId = searchParams.get("roleId")?.toLowerCase().replace(/ /g, "_");

    if (!roleId) {
      return NextResponse.json({ error: "Role ID is required." }, { status: 400 });
    }

    const permissions = rolePermissionsMap[roleId] || [];

    return NextResponse.json({
      success: true,
      permissions,
    });
  } catch (err) {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
