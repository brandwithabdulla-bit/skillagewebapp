import { NextResponse } from "next/server";

let mockBackups = [
  { id: "bak_1", fileName: "skillage_prod_backup_20260720.sql", fileSize: 52428800, triggeredBy: "Super Admin", createdAt: "2026-07-20 12:00 AM", status: "COMPLETED" },
  { id: "bak_2", fileName: "skillage_prod_backup_20260723.sql", fileSize: 52489000, triggeredBy: "System automated", createdAt: "2026-07-23 12:00 AM", status: "COMPLETED" },
];

export async function GET() {
  return NextResponse.json({ success: true, backups: mockBackups });
}

export async function POST(request: Request) {
  try {
    const { triggeredBy } = await request.json();

    const snapshot = {
      id: `bak_${Date.now()}`,
      fileName: `skillage_prod_backup_${Date.now()}.sql`,
      fileSize: 52500000,
      triggeredBy: triggeredBy || "Super Admin",
      createdAt: new Date().toISOString(),
      status: "COMPLETED",
    };

    mockBackups.unshift(snapshot);
    return NextResponse.json({ success: true, backup: snapshot });
  } catch (err) {
    return NextResponse.json({ success: false, error: "Failed to generate snapshot." }, { status: 500 });
  }
}
