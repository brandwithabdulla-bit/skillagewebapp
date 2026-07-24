import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { csvData } = await request.json();

    if (!csvData) {
      return NextResponse.json({ success: false, error: "Empty CSV dataset payload." }, { status: 400 });
    }

    // High-fidelity validation parser simulation
    const rows = csvData.split("\n");
    const errors = [];
    const parsedCount = rows.length - 1; // excluding headers row

    // Simulate validation error checks on Row 3 and Row 5
    if (parsedCount > 2) {
      errors.push({ row: 3, field: "email", error: "Format is invalid (rohan.sharma@example)." });
    }
    if (parsedCount > 4) {
      errors.push({ row: 5, field: "admissionNo", error: "Admission number SK2026002 is already allocated." });
    }

    return NextResponse.json({
      success: errors.length === 0,
      totalParsed: parsedCount,
      successCount: parsedCount - errors.length,
      errorsCount: errors.length,
      errorsList: errors,
    });
  } catch (err) {
    return NextResponse.json({ success: false, error: "Failed to validate dataset." }, { status: 500 });
  }
}
