import { NextResponse } from "next/server";

const store = globalThis as unknown as {
  activeSessions: Array<{
    id: string;
    userId: string;
    userAgent: string;
  }>;
};

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userId } = body;

    if (!userId) {
      return NextResponse.json(
        { error: "User ID is required to terminate sessions." },
        { status: 400 }
      );
    }

    if (store.activeSessions) {
      const userAgent = request.headers.get("user-agent") || "";
      // Keep only sessions from the current user agent, deleting other devices
      store.activeSessions = store.activeSessions.filter(
        (s) => s.userId !== userId || s.userAgent === userAgent
      );
    }

    return NextResponse.json({ success: true, message: "Previous device sessions terminated." });
  } catch (err) {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
