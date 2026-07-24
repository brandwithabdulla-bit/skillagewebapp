import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    success: true,
    health: {
      cpuUsage: 12.4, // %
      memoryUsage: 45.8, // %
      dbStatus: "CONNECTED",
      storageUsage: 68.2, // %
      apiStatus: "HEALTHY",
      cacheStatus: "ACTIVE",
      emailService: "CONNECTED",
    }
  });
}
