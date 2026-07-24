import { NextResponse } from "next/server";

const mockAuditLogs = [
  { id: "log_1", action: "USER_LOGIN", details: "Super Admin logged in from IP 192.168.1.1", triggeredBy: "admin@skillage.in", timestamp: "2026-07-24 09:00 AM" },
  { id: "log_2", action: "ATTENDANCE_MARKED", details: "Attendance marked for Section A", triggeredBy: "sen.ananya@skillage.in", timestamp: "2026-07-24 10:00 AM" },
  { id: "log_3", action: "SECURITY_POLICY_CHANGED", details: "Two factor authentication setting toggled", triggeredBy: "admin@skillage.in", timestamp: "2026-07-24 10:15 AM" },
];

export async function GET() {
  return NextResponse.json({ success: true, logs: mockAuditLogs });
}
