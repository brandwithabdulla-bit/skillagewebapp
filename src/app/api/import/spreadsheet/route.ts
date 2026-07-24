import { NextResponse } from "next/server";
import { parseAndIngestSpreadsheetData, SpreadsheetStudentImportRow } from "@/lib/skillage-data-service";

/**
 * POST /api/import/spreadsheet
 * Data ingestion endpoint for uploading student management spreadsheets (Google Sheets CSV / Excel JSON)
 * Maps raw spreadsheet rows into internal database entities (Student, Admission, Course, Batch, FeePayment).
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { rows } = body as { rows: SpreadsheetStudentImportRow[] };

    if (!rows || !Array.isArray(rows) || rows.length === 0) {
      return NextResponse.json(
        { error: "No valid spreadsheet rows provided for import." },
        { status: 400 }
      );
    }

    // Ingest into internal database service
    const result = await parseAndIngestSpreadsheetData(rows);

    return NextResponse.json(
      {
        success: true,
        message: result.message,
        importedCount: result.importedCount,
        timestamp: result.timestamp,
        mappedEntities: [
          "Student",
          "Admission",
          "Course",
          "Batch",
          "FeePayment",
          "AttendanceRecord"
        ]
      },
      { status: 200 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to parse and process student management spreadsheet data." },
      { status: 500 }
    );
  }
}
