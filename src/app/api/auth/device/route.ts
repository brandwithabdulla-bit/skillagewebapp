import { NextResponse } from "next/server";

const store = globalThis as unknown as {
  activeSessions: Array<{
    id: string;
    userId: string;
    email: string;
    role: string;
    sessionToken: string;
    userAgent: string;
    ipAddress: string;
    loginTime: string;
    deviceName: string;
  }>;
};

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json({ error: "User ID is required." }, { status: 400 });
    }

    const sessions = (store.activeSessions || []).filter((s) => s.userId === userId);

    return NextResponse.json({
      success: true,
      devices: sessions.map((s) => ({
        id: s.id,
        deviceName: s.deviceName,
        ipAddress: s.ipAddress,
        loginTime: s.loginTime,
        isCurrent: request.headers.get("user-agent") === s.userAgent,
      })),
    });
  } catch (err) {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
