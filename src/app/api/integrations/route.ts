import { NextResponse } from "next/server";

let mockIntegrations = [
  { id: "int_1", name: "Google Workspace", provider: "Google", connected: true },
  { id: "int_2", name: "Razorpay Payments", provider: "Razorpay", connected: false },
  { id: "int_3", name: "Zoom Lectures", provider: "Zoom", connected: false },
];

export async function GET() {
  return NextResponse.json({ success: true, integrations: mockIntegrations });
}

export async function POST(request: Request) {
  try {
    const { id, connected } = await request.json();
    mockIntegrations = mockIntegrations.map(item => item.id === id ? { ...item, connected } : item);
    return NextResponse.json({ success: true, integrations: mockIntegrations });
  } catch (err) {
    return NextResponse.json({ success: false, error: "Failed to toggle integration connection." }, { status: 500 });
  }
}
