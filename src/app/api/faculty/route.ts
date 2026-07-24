import { NextResponse } from "next/server";

// Stateful mock storage in memory to persist sandbox additions, edits, and deletions
let mockFaculty = [
  {
    id: "fac_1",
    employeeId: "EMP2026001",
    name: "Prof. Rajesh Kumar",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&auto=format&fit=crop",
    department: "Mathematics",
    designation: "Associate Professor",
    email: "rajesh.kumar@skillage.in",
    phone: "+91 98765 11111",
    status: "ACTIVE",
    attendanceRate: 98.2,
    performanceScore: 4.92,
    employmentType: "FULL_TIME",
    joiningDate: "2020-07-15",
    experienceYears: 12,
    qualification: "Ph.D. in Applied Mathematics",
    specialization: "Numerical Methods",
    skills: JSON.stringify(["LaTeX", "MATLAB", "Statistical Modeling"]),
    gender: "MALE",
    dob: "1983-05-14",
    bloodGroup: "O+",
    nationality: "Indian",
    maritalStatus: "MARRIED",
    address: "HSR Layout, Bangalore",
    emergencyContact: "Suman Kumar (Spouse)",
    emergencyPhone: "+91 98765 22222",
  },
  {
    id: "fac_2",
    employeeId: "EMP2026002",
    name: "Dr. Ananya Sen",
    photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=256&auto=format&fit=crop",
    department: "Computer Science",
    designation: "Assistant Professor",
    email: "ananya.sen@skillage.in",
    phone: "+91 87654 22222",
    status: "ACTIVE",
    attendanceRate: 96.5,
    performanceScore: 4.88,
    employmentType: "FULL_TIME",
    joiningDate: "2021-08-20",
    experienceYears: 8,
    qualification: "Ph.D. in Computer Science",
    specialization: "Artificial Intelligence",
    skills: JSON.stringify(["Python", "PyTorch", "Data Science", "Machine Learning"]),
    gender: "FEMALE",
    dob: "1988-11-23",
    bloodGroup: "A+",
    nationality: "Indian",
    maritalStatus: "SINGLE",
    address: "Indiranagar, Bangalore",
    emergencyContact: "Dipankar Sen (Father)",
    emergencyPhone: "+91 87654 33333",
  },
  {
    id: "fac_3",
    employeeId: "EMP2026003",
    name: "Ms. Shalini Gupta",
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop",
    department: "Physics",
    designation: "Senior Lecturer",
    email: "shalini.gupta@skillage.in",
    phone: "+91 76543 33333",
    status: "ACTIVE",
    attendanceRate: 95.8,
    performanceScore: 4.75,
    employmentType: "FULL_TIME",
    joiningDate: "2019-06-10",
    experienceYears: 15,
    qualification: "M.Sc. in Physics",
    specialization: "Quantum Mechanics",
    skills: JSON.stringify(["Quantum Computing", "Python", "Lab Operations"]),
    gender: "FEMALE",
    dob: "1980-04-12",
    bloodGroup: "B+",
    nationality: "Indian",
    maritalStatus: "MARRIED",
    address: "Whitefield, Bangalore",
    emergencyContact: "Amit Gupta (Spouse)",
    emergencyPhone: "+91 76543 44444",
  },
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (id) {
    const faculty = mockFaculty.find(f => f.id === id);
    if (!faculty) {
      return NextResponse.json({ success: false, error: "Faculty not found." }, { status: 404 });
    }
    return NextResponse.json({ success: true, faculty });
  }

  return NextResponse.json({ success: true, faculty: mockFaculty });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.name || !body.employeeId) {
      return NextResponse.json({ success: false, error: "Missing required fields." }, { status: 400 });
    }

    const newFaculty = {
      id: `fac_${Date.now()}`,
      employeeId: body.employeeId,
      name: body.name,
      photo: body.photo || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=256&auto=format&fit=crop",
      department: body.department || "Computer Science",
      designation: body.designation || "Assistant Professor",
      email: body.email || `${body.name.toLowerCase().replace(/ /g, ".")}@skillage.in`,
      phone: body.phone || "+91 99999 55555",
      status: "ACTIVE",
      attendanceRate: 100.0,
      performanceScore: 5.0,
      employmentType: body.employmentType || "FULL_TIME",
      joiningDate: body.joiningDate || "2026-07-01",
      experienceYears: Number(body.experience) || 0,
      qualification: body.qualification || "Ph.D.",
      specialization: body.specialization || "General",
      skills: JSON.stringify(body.skills ? body.skills.split(",") : []),
      gender: body.gender || "MALE",
      dob: body.dob || "1990-01-01",
      bloodGroup: body.bloodGroup || "O+",
      nationality: body.nationality || "Indian",
      maritalStatus: body.maritalStatus || "SINGLE",
      address: body.address || "Bangalore Campus",
      emergencyContact: body.emergencyContact || "Not Configured",
      emergencyPhone: body.emergencyPhone || "+91 99999 44444",
    };

    mockFaculty = [newFaculty, ...mockFaculty];
    return NextResponse.json({ success: true, faculty: newFaculty });
  } catch (err) {
    return NextResponse.json({ success: false, error: "Failed to create registration." }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    if (!body.id) {
      return NextResponse.json({ success: false, error: "Faculty ID is required." }, { status: 400 });
    }

    const idx = mockFaculty.findIndex(f => f.id === body.id);
    if (idx === -1) {
      return NextResponse.json({ success: false, error: "Faculty not found." }, { status: 404 });
    }

    mockFaculty[idx] = { ...mockFaculty[idx], ...body };
    return NextResponse.json({ success: true, faculty: mockFaculty[idx] });
  } catch (err) {
    return NextResponse.json({ success: false, error: "Failed to update record." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json({ success: false, error: "Faculty ID is required." }, { status: 400 });
  }

  const exists = mockFaculty.some(f => f.id === id);
  if (!exists) {
    return NextResponse.json({ success: false, error: "Faculty not found." }, { status: 404 });
  }

  mockFaculty = mockFaculty.filter(f => f.id !== id);
  return NextResponse.json({ success: true, message: "Record deleted." });
}
