import { NextResponse } from "next/server";

let mockYears = [
  { id: "ay_1", name: "2025-2026", startDate: "2025-06-01", endDate: "2026-05-30", status: "ARCHIVED", description: "Prior academic session" },
  { id: "ay_2", name: "2026-2027", startDate: "2026-06-01", endDate: "2027-05-30", status: "ACTIVE", description: "Current active academic session" },
  { id: "ay_3", name: "2027-2028", startDate: "2027-06-01", endDate: "2028-05-30", status: "INACTIVE", description: "Next scheduled session" },
];

export async function GET() {
  return NextResponse.json({ success: true, years: mockYears });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.name || !body.startDate || !body.endDate) {
      return NextResponse.json({ success: false, error: "Missing required fields name, startDate, endDate." }, { status: 400 });
    }

    const newYear = {
      id: `ay_${Date.now()}`,
      name: body.name,
      startDate: body.startDate,
      endDate: body.endDate,
      status: body.status || "INACTIVE",
      description: body.description || "",
    };

    if (newYear.status === "ACTIVE") {
      mockYears = mockYears.map(y => ({ ...y, status: "INACTIVE" }));
    }

    mockYears.push(newYear);
    return NextResponse.json({ success: true, year: newYear });
  } catch (err) {
    return NextResponse.json({ success: false, error: "Failed to create academic year." }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    if (!body.id) {
      return NextResponse.json({ success: false, error: "Academic Year ID is required." }, { status: 400 });
    }

    const idx = mockYears.findIndex(y => y.id === body.id);
    if (idx === -1) {
      return NextResponse.json({ success: false, error: "Academic Year not found." }, { status: 404 });
    }

    // If activating this year, deactivate all others
    if (body.status === "ACTIVE") {
      mockYears = mockYears.map(y => ({ ...y, status: "INACTIVE" }));
    }

    mockYears[idx] = { ...mockYears[idx], ...body };
    return NextResponse.json({ success: true, year: mockYears[idx] });
  } catch (err) {
    return NextResponse.json({ success: false, error: "Failed to update academic year." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json({ success: false, error: "Academic Year ID is required." }, { status: 400 });
  }

  mockYears = mockYears.filter(y => y.id !== id);
  return NextResponse.json({ success: true, message: "Academic Year archived." });
}
