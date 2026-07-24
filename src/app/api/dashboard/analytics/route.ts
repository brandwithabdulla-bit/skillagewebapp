import { NextResponse } from "next/server";

export async function GET(request: Request) {
  return NextResponse.json({
    success: true,
    data: {
      // 1. Student Growth (Over 6 months)
      studentGrowth: [
        { month: "Feb", value: 3100 },
        { month: "Mar", value: 3250 },
        { month: "Apr", value: 3400 },
        { month: "May", value: 3620 },
        { month: "Jun", value: 3750 },
        { month: "Jul", value: 3842 },
      ],
      // 2. Monthly Admissions (New registrations)
      monthlyAdmissions: [
        { month: "Feb", count: 85 },
        { month: "Mar", count: 150 },
        { month: "Apr", count: 120 },
        { month: "May", count: 220 },
        { month: "Jun", count: 130 },
        { month: "Jul", count: 92 },
      ],
      // 3. Attendance Trends
      attendanceTrends: [
        { month: "Feb", rate: 94.5 },
        { month: "Mar", rate: 95.8 },
        { month: "Apr", rate: 96.1 },
        { month: "May", rate: 95.2 },
        { month: "Jun", rate: 96.7 },
        { month: "Jul", rate: 96.2 },
      ],
      // 4. Revenue Analysis (in thousands of INR)
      revenueAnalysis: [
        { month: "Feb", collection: 1520, outstanding: 450 },
        { month: "Mar", collection: 1680, outstanding: 380 },
        { month: "Apr", collection: 1740, outstanding: 350 },
        { month: "May", collection: 1910, outstanding: 320 },
        { month: "Jun", collection: 1820, outstanding: 280 },
        { month: "Jul", collection: 1840, outstanding: 312 },
      ],
      // 5. Homework Completion
      homeworkCompletion: [
        { label: "Completed", value: 72 },
        { label: "Pending Review", value: 18 },
        { label: "Late Submissions", value: 10 },
      ],
      // 6. Assignment Completion
      assignmentCompletion: [
        { label: "Grade A", value: 45 },
        { label: "Grade B", value: 35 },
        { label: "Grade C", value: 15 },
        { label: "Failed / Incomplete", value: 5 },
      ],
      // 7. Recorded Class Engagement (Weekly watch hours)
      recordedClassEngagement: [
        { week: "Week 1", hours: 2400 },
        { week: "Week 2", hours: 2850 },
        { week: "Week 3", hours: 3200 },
        { week: "Week 4", hours: 3900 },
      ],
      // 8. Activity Hour Distribution
      activityHourDistribution: [
        { category: "Sports", hours: 450 },
        { category: "Coding Club", hours: 620 },
        { category: "Arts & Drama", hours: 150 },
        { category: "Social Work", hours: 200 },
      ],
      // 9. Course Popularity
      coursePopularity: [
        { name: "Computer Science 101", students: 480 },
        { name: "Calculus II", students: 360 },
        { name: "Advanced Physics", students: 290 },
        { name: "Chemistry Lab", students: 250 },
        { name: "Business English", students: 180 },
      ],
      // 10. Faculty Workload (Lecture hours per week)
      facultyWorkload: [
        { dept: "Computer Sci", hours: 22 },
        { dept: "Mathematics", hours: 26 },
        { dept: "Physics", hours: 18 },
        { dept: "Chemistry", hours: 20 },
        { dept: "Humanities", hours: 15 },
      ],
    },
  });
}
