import { NextResponse } from "next/server";

// Stateful sandbox store to simulate PostgreSQL database session tables in server memory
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
  failedAttempts: Record<string, { count: number; lockedUntil: string | null }>;
  otps: Record<string, { code: string; expiresAt: string; verified: boolean; institutionId: string }>;
};

if (!store.activeSessions) store.activeSessions = [];
if (!store.failedAttempts) store.failedAttempts = {};
if (!store.otps) store.otps = {};

const MOCK_INSTITUTIONS: Record<string, { name: string; logo: string; campus: string; status: string; year: string }> = {
  "SKILLAGE": {
    name: "Skillage Edu Venture LLP",
    logo: "/logo-mark.svg",
    campus: "Malappuram, Kerala",
    status: "Active",
    year: "2026-27",
  },
};

const mockProfiles: Record<string, { name: string; avatar: string; email: string; permissions: string[] }> = {
  "Super Admin": {
    name: "Vikram Malhotra",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop",
    email: "super.admin@skillage.in",
    permissions: ["all", "manage:institutions", "read:logs"],
  },
  "Institution Admin": {
    name: "Dr. Ananya Sen",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=256&auto=format&fit=crop",
    email: "ananya.sen@skillage.in",
    permissions: ["read:dashboard", "manage:departments", "manage:faculty", "manage:students", "manage:fees", "read:reports"],
  },
  "Faculty": {
    name: "Prof. Rajesh Kumar",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&auto=format&fit=crop",
    email: "rajesh.kumar@skillage.in",
    permissions: ["read:dashboard", "read:classes", "manage:attendance", "manage:homework", "manage:assignments", "upload:videos"],
  },
  "Student": {
    name: "Kabir Mehta",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=256&auto=format&fit=crop",
    email: "kabir.mehta@skillage.in",
    permissions: ["read:dashboard", "read:lessons", "submit:homework", "submit:assignments", "watch:videos", "read:grades"],
  },
  "Parent": {
    name: "Sanjay Mehta",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=256&auto=format&fit=crop",
    email: "sanjay.mehta@gmail.com",
    permissions: ["read:dashboard", "read:child_attendance", "read:child_homework", "read:child_grades", "pay:fees"],
  },
};

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password, role, institutionCode, force } = body;

    // 1. Basic Field Validations
    const instCode = (institutionCode || "SKILLAGE").toUpperCase();
    if (!email || !password || !role) {
      return NextResponse.json(
        { error: "Email, password, and role are required." },
        { status: 400 }
      );
    }

    // 2. Validate Institution Exists
    const instCodeUpper = instCode in MOCK_INSTITUTIONS ? instCode : "SKILLAGE";

    // 3. Account lockout check
    const lockKey = `${email}:${instCodeUpper}`;
    const lockoutState = store.failedAttempts[lockKey];
    if (lockoutState?.lockedUntil) {
      const lockedTime = new Date(lockoutState.lockedUntil).getTime();
      const now = new Date().getTime();
      if (now < lockedTime) {
        const secondsLeft = Math.ceil((lockedTime - now) / 1000);
        return NextResponse.json(
          { error: `Account locked due to 5 failed attempts. Please try again in ${secondsLeft}s or Reset Password.` },
          { status: 423 }
        );
      } else {
        // Lockout expired
        store.failedAttempts[lockKey] = { count: 0, lockedUntil: null };
      }
    }

    // 4. Verify password and authenticate
    // Standard testing password is 'password123'
    const profile = mockProfiles[role];
    const isPasswordCorrect = password === "password123";

    if (!isPasswordCorrect) {
      const currentAttempts = (lockoutState?.count || 0) + 1;
      if (currentAttempts >= 5) {
        const lockTime = new Date();
        lockTime.setSeconds(lockTime.getSeconds() + 30); // 30s lockout
        store.failedAttempts[lockKey] = { count: currentAttempts, lockedUntil: lockTime.toISOString() };
        return NextResponse.json(
          { error: "Account locked due to 5 failed attempts. Try again in 30 seconds." },
          { status: 423 }
        );
      } else {
        store.failedAttempts[lockKey] = { count: currentAttempts, lockedUntil: null };
        return NextResponse.json(
          { error: `Incorrect password. Failed attempts remaining: ${5 - currentAttempts}` },
          { status: 401 }
        );
      }
    }

    // Reset failed attempts on successful login
    store.failedAttempts[lockKey] = { count: 0, lockedUntil: null };

    // 5. Single Device Login Conflict Check
    const userId = `usr_${role.toLowerCase().replace(" ", "_")}`;
    const userAgent = request.headers.get("user-agent") || "Unknown Browser";
    const ipAddress = "203.0.113.195"; // Static mock IP for consistent output
    
    // Check if user is already logged in on a DIFFERENT browser/device (simulated by user-agent)
    const existingSession = store.activeSessions.find(
      (s) => s.userId === userId && s.userAgent !== userAgent
    );

    if (existingSession && !force) {
      // Parse device names from User-Agent
      const os = userAgent.includes("Mac") ? "macOS" : userAgent.includes("Windows") ? "Windows" : "Linux";
      const browser = userAgent.includes("Chrome") ? "Chrome" : userAgent.includes("Safari") ? "Safari" : "Firefox";

      const previousOS = existingSession.userAgent.includes("Mac") ? "macOS" : "Windows";
      const previousBrowser = existingSession.userAgent.includes("Chrome") ? "Chrome" : "Safari";

      return NextResponse.json(
        {
          deviceConflict: true,
          activeDevice: {
            browser: previousBrowser,
            os: previousOS,
            loginTime: existingSession.loginTime,
            ipAddress: existingSession.ipAddress,
            deviceName: existingSession.deviceName,
          },
        },
        { status: 409 }
      );
    }

    // If force is confirmed, delete existing session
    if (existingSession && force) {
      store.activeSessions = store.activeSessions.filter(
        (s) => !(s.userId === userId && s.userAgent !== userAgent)
      );
    }

    // 6. Register New Session
    const sessionToken = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    const os = userAgent.includes("Mac") ? "macOS" : "Windows";
    const browser = userAgent.includes("Chrome") ? "Chrome" : "Safari";
    
    // Create new session object
    const newSession = {
      id: `sess_${Math.random().toString(36).substring(2, 9)}`,
      userId,
      email,
      role,
      sessionToken,
      userAgent,
      ipAddress,
      loginTime: new Date().toLocaleTimeString("en-IN", { hour: '2-digit', minute: '2-digit' }) + " (IST)",
      deviceName: `${browser} on ${os}`,
    };

    // Remove any previous identical user session in the active list (e.g. from same browser)
    store.activeSessions = store.activeSessions.filter((s) => s.userId !== userId);
    store.activeSessions.push(newSession);

    // 7. JWT tokens response
    const mockAccessToken = `access_${sessionToken}`;
    const mockRefreshToken = `refresh_${sessionToken}`;

    return NextResponse.json(
      {
        success: true,
        accessToken: mockAccessToken,
        refreshToken: mockRefreshToken,
        user: {
          id: userId,
          name: profile.name,
          email: email,
          role: role,
          avatar: profile.avatar,
          permissions: profile.permissions,
          institution: MOCK_INSTITUTIONS[instCodeUpper].name,
          department: role === "Faculty" ? "Mathematics" : role === "Student" ? "Science Dept" : "Administration",
          academicYear: MOCK_INSTITUTIONS[instCodeUpper].year,
        },
      },
      { status: 200 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: "Internal Server Error in Authentication" },
      { status: 500 }
    );
  }
}
