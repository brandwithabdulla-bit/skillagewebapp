import { NextResponse } from "next/server";

// Stateful mock storage in memory to persist sandbox additions, edits, and deletions
let mockStudents = [
  {
    id: "std_1",
    admissionNo: "SK2026001",
    rollNumber: "CS-01",
    name: "Kabir Mehta",
    photo: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=256&auto=format&fit=crop",
    course: "B.Tech Computer Science",
    department: "Computer Science",
    batch: "2026-2030",
    phone: "+91 98765 43210",
    email: "kabir.mehta@skillage.in",
    guardian: "Rajesh Mehta (Father)",
    attendanceRate: 98.4,
    feeStatus: "PAID",
    activityScore: 92,
    status: "ACTIVE",
    gender: "MALE",
    dob: "2008-04-12",
    bloodGroup: "O+",
    nationality: "Indian",
    address: "HSR Layout, Bangalore",
  },
  {
    id: "std_2",
    admissionNo: "SK2026002",
    rollNumber: "CS-02",
    name: "Priya Patel",
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop",
    course: "B.Tech Computer Science",
    department: "Computer Science",
    batch: "2026-2030",
    phone: "+91 87654 32109",
    email: "priya.patel@skillage.in",
    guardian: "Amit Patel (Father)",
    attendanceRate: 96.8,
    feeStatus: "PENDING",
    activityScore: 88,
    status: "ACTIVE",
    gender: "FEMALE",
    dob: "2008-08-22",
    bloodGroup: "A+",
    nationality: "Indian",
    address: "Indiranagar, Bangalore",
  },
  {
    id: "std_3",
    admissionNo: "SK2026003",
    rollNumber: "EE-01",
    name: "Rohan Sharma",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&auto=format&fit=crop",
    course: "B.Tech Electrical Eng",
    department: "Electrical Engineering",
    batch: "2026-2030",
    phone: "+91 76543 21098",
    email: "rohan.sharma@skillage.in",
    guardian: "Sanjay Sharma (Father)",
    attendanceRate: 92.2,
    feeStatus: "PAID",
    activityScore: 78,
    status: "ACTIVE",
    gender: "MALE",
    dob: "2008-01-15",
    bloodGroup: "B+",
    nationality: "Indian",
    address: "Whitefield, Bangalore",
  },
  {
    id: "std_4",
    admissionNo: "SK2026004",
    rollNumber: "ME-01",
    name: "Anjali Gupta",
    photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=256&auto=format&fit=crop",
    course: "B.Tech Mechanical Eng",
    department: "Mechanical Engineering",
    batch: "2026-2030",
    phone: "+91 65432 10987",
    email: "anjali.gupta@skillage.in",
    guardian: "Vipul Gupta (Father)",
    attendanceRate: 94.2,
    feeStatus: "OVERDUE",
    activityScore: 84,
    status: "INACTIVE",
    gender: "FEMALE",
    dob: "2007-11-30",
    bloodGroup: "AB+",
    nationality: "Indian",
    address: "Koramangala, Bangalore",
  },
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (id) {
    const student = mockStudents.find(s => s.id === id);
    if (!student) {
      return NextResponse.json({ success: false, error: "Student not found." }, { status: 404 });
    }
    return NextResponse.json({ success: true, student });
  }

  return NextResponse.json({ success: true, students: mockStudents });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.name || !body.admissionNo) {
      return NextResponse.json({ success: false, error: "Missing required fields." }, { status: 400 });
    }

    const newStudent = {
      id: `std_${Date.now()}`,
      admissionNo: body.admissionNo,
      rollNumber: body.rollNumber || `CS-${Math.floor(Math.random() * 90) + 10}`,
      name: body.name,
      photo: body.photo || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=256&auto=format&fit=crop",
      course: body.course || "B.Tech Computer Science",
      department: body.department || "Computer Science",
      batch: body.batch || "2026-2030",
      phone: body.phone || "+91 99999 88888",
      email: body.email || `${body.name.toLowerCase().replace(/ /g, ".")}@skillage.in`,
      guardian: body.guardianName ? `${body.guardianName} (${body.guardianRelation || "Father"})` : "Not Configured",
      attendanceRate: 100.0,
      feeStatus: "PENDING",
      activityScore: 0,
      status: "ACTIVE",
      gender: body.gender || "MALE",
      dob: body.dob || "2008-01-01",
      bloodGroup: body.bloodGroup || "O+",
      nationality: body.nationality || "Indian",
      address: body.address || "Bangalore Campus",
    };

    mockStudents = [newStudent, ...mockStudents];
    return NextResponse.json({ success: true, student: newStudent });
  } catch (err) {
    return NextResponse.json({ success: false, error: "Failed to create admission entry." }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    if (!body.id) {
      return NextResponse.json({ success: false, error: "Student ID is required." }, { status: 400 });
    }

    const idx = mockStudents.findIndex(s => s.id === body.id);
    if (idx === -1) {
      return NextResponse.json({ success: false, error: "Student not found." }, { status: 404 });
    }

    mockStudents[idx] = { ...mockStudents[idx], ...body };
    return NextResponse.json({ success: true, student: mockStudents[idx] });
  } catch (err) {
    return NextResponse.json({ success: false, error: "Failed to update student entry." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json({ success: false, error: "Student ID parameter required." }, { status: 400 });
  }

  const exists = mockStudents.some(s => s.id === id);
  if (!exists) {
    return NextResponse.json({ success: false, error: "Student not found." }, { status: 404 });
  }

  mockStudents = mockStudents.filter(s => s.id !== id);
  return NextResponse.json({ success: true, message: "Record deleted." });
}
