import { NextResponse } from "next/server";

/**
 * GET /api/health
 * Liveness check used by Docker HEALTHCHECK, Nginx upstreams, and monitoring tools.
 * Returns 200 when the Node process is responsive.
 */
export async function GET() {
  return NextResponse.json(
    {
      status: "ok",
      service: "skillage-erp",
      version: process.env.NEXT_PUBLIC_APP_VERSION ?? "1.0.0",
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV,
    },
    { status: 200 }
  );
}
