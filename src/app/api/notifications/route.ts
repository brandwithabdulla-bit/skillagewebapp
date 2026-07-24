import { NextResponse } from "next/server";

let mockNotifications = [
  { id: "not_1", title: "Semester 1 Midterm Examinations", channel: "EMAIL", target: "Entire Institution", sentAt: "2026-07-24 09:00 AM" },
  { id: "not_2", title: "Heavy Rain Holiday Alert", channel: "SMS", target: "Section A", sentAt: "2026-07-24 10:15 AM" },
];

export async function GET() {
  return NextResponse.json({ success: true, notifications: mockNotifications });
}

export async function POST(request: Request) {
  try {
    const { title, channel, target, body } = await request.json();

    if (!title || !channel) {
      return NextResponse.json({ success: false, error: "Title and Channel are required." }, { status: 400 });
    }

    const alert = {
      id: `not_${Date.now()}`,
      title,
      channel,
      target: target || "Entire Institution",
      sentAt: new Date().toLocaleTimeString(),
    };

    mockNotifications.push(alert);
    return NextResponse.json({ success: true, alert });
  } catch (err) {
    return NextResponse.json({ success: false, error: "Failed to dispatch alert." }, { status: 500 });
  }
}
