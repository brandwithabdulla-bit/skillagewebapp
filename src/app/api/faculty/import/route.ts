import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { csvData } = await request.json();

    if (!csvData) {
      return NextResponse.json({ success: false, error: "Empty CSV dataset payload." }, { status: 400 });
    }

    const rows = csvData.split("\n");
    const errors = [];
    const parsedCount = rows.length - 1; // excluding headers row

    // Simulate validation error checks
    if (parsedCount > 1) {
      errors.push({ row: 2, field: "employeeId", error: "Format is invalid (EMP2026001 already allocated)." });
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
