"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, Edit, Printer, FileText, Mail, GraduationCap, Calendar, 
  BookOpen, FileSpreadsheet, CreditCard, Award, Shield, User, Clock,
  Upload, Trash2, Download, AlertCircle, Sparkles, CheckCircle2, ChevronRight,
  Video, CalendarCheck, ShieldAlert
} from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Modal } from "@/components/ui/modal";
import { cn } from "@/lib/utils";

type FacultyTab = 
  | "overview" | "professional" | "subjects" | "timetable" 
  | "attendance" | "homework" | "leaves" | "performance" 
  | "documents" | "timeline" | "idcard";

export default function FacultyProfilePage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const facultyId = params.id as string;

  // Active tab state
  const [activeTab, setActiveTab] = useState<FacultyTab>("overview");
  
  // Data loading states
  const [member, setMember] = useState<any>(null);
  const [schedule, setSchedule] = useState<any[]>([]);
  const [perf, setPerf] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Flip card
  const [idCardFlipped, setIdCardFlipped] = useState(false);

  // Fetch individual details
  useEffect(() => {
    async function loadProfile() {
      try {
        setIsLoading(true);
        const [facRes, scheduleRes, perfRes] = await Promise.all([
          fetch(`/api/faculty?id=${facultyId}`),
          fetch(`/api/faculty/timetable?facultyId=${facultyId}`),
          fetch(`/api/faculty/performance?facultyId=${facultyId}`),
        ]);

        const facD = await facRes.json();
        const scheduleD = await scheduleRes.json();
        const perfD = await perfRes.json();

        if (facD.success) {
          setMember(facD.faculty);
        } else {
          toast({ title: "Profile Error", description: "Record not found in system databases.", variant: "danger" });
          router.push("/faculties");
        }
        if (scheduleD.success) setSchedule(scheduleD.data);
        if (perfD.success) setPerf(perfD.data);
      } catch (err) {
        toast({ title: "Fetch Failure", description: "Failed to sync faculty data.", variant: "danger" });
      } finally {
        setIsLoading(false);
      }
    }

    if (facultyId) {
      loadProfile();
    }
  }, [facultyId, router, toast]);

  const handleActionClick = (label: string) => {
    toast({
      title: `${label} Action`,
      description: `Initiated ${label} routine for ${member?.name}.`,
      variant: "info",
    });
  };

  if (isLoading || !member) {
    return (
      <div className="space-y-6">
        <div className="h-10 w-1/4 rounded bg-border-site/60 shimmer" />
        <div className="h-[200px] w-full bg-surface rounded-card border shimmer" />
      </div>
    );
  }

  // Pre-configured tab labels
  const tabOptions: { id: FacultyTab; label: string; icon: any }[] = [
    { id: "overview", label: "Overview", icon: User },
    { id: "professional", label: "Professional", icon: Shield },
    { id: "subjects", label: "Subjects & Classes", icon: GraduationCap },
    { id: "timetable", label: "Weekly Schedule", icon: Clock },
    { id: "attendance", label: "Attendance", icon: CalendarCheck },
    { id: "homework", label: "Homework/LMS", icon: BookOpen },
    { id: "leaves", label: "Leaves Management", icon: Calendar },
    { id: "performance", label: "Performance", icon: Award },
    { id: "documents", label: "Documents Store", icon: FileText },
    { id: "timeline", label: " timeline logs", icon: Clock },
    { id: "idcard", label: "ID Card", icon: FileText },
  ];

  return (
    <div className="space-y-6 text-left select-none">
      
      {/* HEADER CARD WITH PHOTO & SUMMARY */}
      <div className="flex items-center gap-3 border-b border-border-site/60 pb-5 select-none">
        <button
          onClick={() => router.push("/faculties")}
          className="p-2 rounded-xl border hover:bg-background-site text-text-secondary hover:text-text-primary cursor-pointer transition-premium"
        >
          <ArrowLeft className="h-4.5 w-4.5" />
        </button>
        <div>
          <h1 className="text-xl font-black tracking-tight text-text-primary">
            Faculty Profile Details
          </h1>
          <p className="text-xs text-text-secondary">
            Employee ID: <span className="font-semibold text-text-primary">{member.employeeId}</span>
          </p>
        </div>
      </div>

      {/* FACULTY PROFILE HERO HEADER */}
      <Card className="p-6 border-border-site/70 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-44 h-44 rounded-full bg-secondary/5 blur-3xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <img src={member.photo} alt={member.name} className="h-20 w-20 rounded-2xl object-cover border-2 border-border-site/80 bg-white" />
            <div className="text-left">
              <div className="flex items-center gap-2.5">
                <h2 className="text-xl font-black text-text-primary tracking-tight">{member.name}</h2>
                <span className={cn(
                  "px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase border",
                  member.status === "ACTIVE" ? "bg-success/10 border-success/20 text-success" : "bg-text-secondary/10 border-border-site text-text-secondary"
                )}>
                  {member.status}
                </span>
              </div>
              <p className="text-xs text-text-secondary mt-1">
                Designation: <span className="font-semibold text-text-primary">{member.designation}</span> • Dept: <span className="font-semibold text-text-primary">{member.department}</span>
              </p>
              <p className="text-[11px] text-text-secondary mt-0.5">
                Joined: <span className="font-semibold text-text-primary">{member.joiningDate}</span> • Employment: <span className="font-semibold text-text-primary">{member.employmentType.replace("_", " ")}</span>
              </p>
            </div>
          </div>

          {/* Action Toolbar */}
          <div className="flex items-center gap-2 flex-wrap">
            <Button size="sm" variant="outline" onClick={() => handleActionClick("Edit Profile")} className="text-[11px] font-bold h-9">
              <Edit className="h-3.5 w-3.5 mr-1" /> Edit Profile
            </Button>
            <Button size="sm" variant="outline" onClick={() => handleActionClick("Print Profile")} className="text-[11px] font-bold h-9">
              <Printer className="h-3.5 w-3.5 mr-1" /> Print Details
            </Button>
            <Button size="sm" onClick={() => handleActionClick("Direct Message")} className="text-[11px] font-bold h-9 flex items-center gap-1">
              <Mail className="h-3.5 w-3.5" /> Message
            </Button>
          </div>
        </div>
      </Card>

      {/* DYNAMIC SCROLLABLE TAB OPTIONS PANEL */}
      <div className="flex bg-background-site border border-border-site rounded-xl p-1 text-[11px] font-bold overflow-x-auto max-w-full whitespace-nowrap scrollbar-none">
        {tabOptions.map((opt) => {
          const Icon = opt.icon;
          return (
            <button
              key={opt.id}
              onClick={() => setActiveTab(opt.id)}
              className={cn(
                "flex items-center gap-1.5 px-3.5 py-2 rounded-lg cursor-pointer transition-premium",
                activeTab === opt.id
                  ? "bg-surface text-primary shadow-soft dark:bg-primary dark:text-white"
                  : "text-text-secondary hover:text-text-primary"
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{opt.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB CONTENT SPACE */}
      <div className="min-h-[350px]">
        <AnimatePresence mode="wait">
          
          {/* TAB 1: OVERVIEW & PERSONAL */}
          {activeTab === "overview" && (
            <motion.div
              key="tab-overview"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <Card className="p-6 text-left">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-text-secondary border-b pb-2 mb-4">
                  Personal Details
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-xs font-semibold">
                  <div>
                    <span className="text-text-secondary text-[10px]">Employee ID</span>
                    <div className="font-bold text-text-primary mt-1">{member.employeeId}</div>
                  </div>
                  <div>
                    <span className="text-text-secondary text-[10px]">Date of Birth</span>
                    <div className="font-bold text-text-primary mt-1">{member.dob}</div>
                  </div>
                  <div>
                    <span className="text-text-secondary text-[10px]">Blood Group</span>
                    <div className="font-bold text-text-primary mt-1">{member.bloodGroup || "O+"}</div>
                  </div>
                  <div>
                    <span className="text-text-secondary text-[10px]">Nationality</span>
                    <div className="font-bold text-text-primary mt-1">{member.nationality}</div>
                  </div>
                  <div>
                    <span className="text-text-secondary text-[10px]">Email Address</span>
                    <div className="font-bold text-text-primary mt-1 truncate">{member.email}</div>
                  </div>
                  <div>
                    <span className="text-text-secondary text-[10px]">Phone Number</span>
                    <div className="font-bold text-text-primary mt-1">{member.phone}</div>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="text-text-secondary text-[10px]">Residential Address</span>
                    <div className="font-bold text-text-primary mt-1 leading-relaxed">{member.address}</div>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}

          {/* TAB 2: PROFESSIONAL DETAILS */}
          {activeTab === "professional" && (
            <motion.div
              key="tab-professional"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <Card className="p-6 text-left">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-text-secondary border-b pb-2 mb-4">
                  Professional Credentials
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-xs font-semibold">
                  <div>
                    <span className="text-text-secondary text-[10px]">Highest Qualification</span>
                    <div className="font-bold text-text-primary mt-1">{member.qualification}</div>
                  </div>
                  <div>
                    <span className="text-text-secondary text-[10px]">Specialization Field</span>
                    <div className="font-bold text-text-primary mt-1">{member.specialization || "General Instruction"}</div>
                  </div>
                  <div>
                    <span className="text-text-secondary text-[10px]">Years of Experience</span>
                    <div className="font-bold text-text-primary mt-1">{member.experienceYears} Years</div>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="text-text-secondary text-[10px]">Instructor Skills Set</span>
                    <div className="flex flex-wrap gap-1.5 mt-1.5 select-none">
                      {JSON.parse(member.skills || "[]").map((s: string) => (
                        <span key={s} className="px-2 py-0.5 rounded bg-secondary/15 text-secondary border border-secondary/15 text-[9px] font-extrabold uppercase">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}

          {/* TAB 3: SUBJECTS & CLASSES */}
          {activeTab === "subjects" && (
            <motion.div
              key="tab-subjects"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <Card>
                <CardHeader className="pb-2 text-left">
                  <CardTitle className="text-xs font-extrabold uppercase tracking-wider text-text-secondary">
                    Allocated Subjects & Classes Mappings
                  </CardTitle>
                </CardHeader>
                <CardContent className="mt-3 overflow-x-auto text-left">
                  <table className="w-full text-xs text-text-primary">
                    <thead>
                      <tr className="border-b text-[10px] uppercase font-bold text-text-secondary text-left pb-2">
                        <th className="pb-2">Subject Name</th>
                        <th className="pb-2">Code</th>
                        <th className="pb-2">Course mapping</th>
                        <th className="pb-2">Semester</th>
                        <th className="pb-2">Role</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {[
                        { name: "Computer Science 101", code: "CS101", course: "B.Tech Computer Science", semester: "Semester 1", role: "Primary Teacher" },
                        { name: "Calculus II", code: "MA102", course: "B.Tech Electrical Eng", semester: "Semester 1", role: "Primary Teacher" },
                        { name: "Newtonian Physics", code: "PH101", course: "B.Tech Mechanical Eng", semester: "Semester 1", role: "Secondary Teacher" },
                      ].map((sub, i) => (
                        <tr key={i} className="hover:bg-background-site/45">
                          <td className="py-2.5 font-bold">{sub.name}</td>
                          <td className="py-2.5 font-mono text-text-secondary">{sub.code}</td>
                          <td className="py-2.5">{sub.course}</td>
                          <td className="py-2.5">{sub.semester}</td>
                          <td className="py-2.5"><span className="font-extrabold text-secondary">{sub.role}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* TAB 4: TIMETABLE SCHEDULE */}
          {activeTab === "timetable" && (
            <motion.div
              key="tab-timetable"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <Card>
                <CardHeader className="pb-2 text-left">
                  <CardTitle className="text-xs font-extrabold uppercase tracking-wider text-text-secondary">
                    Weekly Timetable Grid
                  </CardTitle>
                </CardHeader>
                <CardContent className="mt-3 overflow-x-auto text-left">
                  <table className="w-full text-xs text-text-primary border-collapse">
                    <thead>
                      <tr className="border-b text-[10px] uppercase font-bold text-text-secondary text-left pb-2">
                        <th className="pb-2">Day</th>
                        <th className="pb-2">Time Slot</th>
                        <th className="pb-2">Classroom</th>
                        <th className="pb-2">Subject Code</th>
                        <th className="pb-2">Course Name</th>
                        <th className="pb-2">Type</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {schedule.map((slot) => {
                        const days = ["", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
                        return (
                          <tr key={slot.id} className="hover:bg-background-site/45">
                            <td className="py-2.5 font-bold">{days[slot.dayOfWeek]}</td>
                            <td className="py-2.5 font-medium">{slot.timeSlot}</td>
                            <td className="py-2.5 font-semibold text-text-secondary">{slot.classroom}</td>
                            <td className="py-2.5 font-mono">{slot.subjectCode}</td>
                            <td className="py-2.5 text-text-secondary">{slot.courseName} ({slot.section})</td>
                            <td className="py-2.5">
                              <span className={cn(
                                "px-2 py-0.5 rounded text-[8.5px] font-extrabold uppercase border",
                                slot.type === "LECTURE" ? "bg-primary/5 text-primary border-primary/10" : "bg-secondary/5 text-secondary border-secondary/10"
                              )}>
                                {slot.type}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* TAB 5: ATTENDANCE */}
          {activeTab === "attendance" && (
            <motion.div
              key="tab-attendance"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <Card className="p-4 text-left">
                  <span className="text-[10px] text-text-secondary font-bold uppercase">Attendance Rate</span>
                  <div className="text-xl font-black text-success mt-1">{member.attendanceRate}%</div>
                </Card>
                <Card className="p-4 text-left">
                  <span className="text-[10px] text-text-secondary font-bold uppercase">Late Days</span>
                  <div className="text-xl font-black text-warning mt-1">1 time</div>
                </Card>
                <Card className="p-4 text-left">
                  <span className="text-[10px] text-text-secondary font-bold uppercase">Work From Home</span>
                  <div className="text-xl font-black text-accent mt-1">2 days</div>
                </Card>
              </div>

              {/* Monthly Attendance July 2026 */}
              <Card className="p-6">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-text-secondary mb-4 text-left">Daily Presence Log: July 2026</h4>
                <div className="grid grid-cols-7 gap-1.5 text-center">
                  {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
                    <span key={d} className="text-[9px] font-extrabold text-text-secondary uppercase select-none">{d}</span>
                  ))}
                  {/* Padding cells */}
                  {Array.from({ length: 3 }).map((_, i) => <div key={i} />)}
                  {/* Monthly cells */}
                  {Array.from({ length: 28 }).map((_, idx) => {
                    const day = idx + 1;
                    const isWeekend = (day + 3) % 7 === 0 || (day + 3) % 7 === 6;
                    const isLate = day === 5;
                    const isWfh = day === 14 || day === 21;

                    return (
                      <div
                        key={idx}
                        className={cn(
                          "h-8.5 rounded-lg flex items-center justify-center text-[10px] font-bold border relative select-none",
                          isWeekend ? "bg-background-site border-border-site/60 text-text-secondary" :
                          isLate ? "bg-warning/10 border-warning/25 text-warning" :
                          isWfh ? "bg-accent/10 border-accent/25 text-accent" :
                          "bg-success/10 border-success/25 text-success"
                        )}
                      >
                        {day}
                      </div>
                    );
                  })}
                </div>
              </Card>
            </motion.div>
          )}

          {/* TAB 6: HOMEWORK & LMS TRACKERS */}
          {activeTab === "homework" && (
            <motion.div
              key="tab-homework"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <Card>
                <CardHeader className="pb-2 text-left">
                  <CardTitle className="text-xs font-extrabold uppercase tracking-wider text-text-secondary">
                    LMS homework assigned by Instructor
                  </CardTitle>
                </CardHeader>
                <CardContent className="mt-3 overflow-x-auto text-left">
                  <table className="w-full text-xs text-text-primary">
                    <thead>
                      <tr className="border-b text-[10px] uppercase font-bold text-text-secondary text-left pb-2">
                        <th className="pb-2">Homework Title</th>
                        <th className="pb-2">Class</th>
                        <th className="pb-2">Due Date</th>
                        <th className="pb-2">Submissions Ratio</th>
                        <th className="pb-2 text-right">Review Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {[
                        { title: "Algebra practice workbook III", class: "Grade 10-A", date: "Jul 20, 2026", ratio: "40 / 40", status: "COMPLETED" },
                        { title: "Newtonian acceleration exercise", class: "Grade 11-B", date: "Jul 25, 2026", ratio: "32 / 40", status: "IN_PROGRESS" },
                      ].map((item, i) => (
                        <tr key={i} className="hover:bg-background-site/45">
                          <td className="py-2.5 font-bold">{item.title}</td>
                          <td className="py-2.5 text-text-secondary">{item.class}</td>
                          <td className="py-2.5 text-text-secondary font-medium">{item.date}</td>
                          <td className="py-2.5 font-bold font-mono">{item.ratio}</td>
                          <td className="py-2.5 text-right">
                            <span className={cn(
                              "px-2 py-0.5 rounded text-[8.5px] font-extrabold uppercase border",
                              item.status === "COMPLETED" ? "bg-success/5 text-success border-success/15" : "bg-warning/5 text-warning border-warning/15"
                            )}>
                              {item.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* TAB 7: LEAVE MANAGEMENT */}
          {activeTab === "leaves" && (
            <motion.div
              key="tab-leaves"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <div className="flex justify-between items-center select-none">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-text-secondary">Applied Leaves log</h4>
                <Button size="sm" onClick={() => handleActionClick("Request leave")} className="text-[10px] font-bold h-8.5">Apply Leave</Button>
              </div>
              <Card>
                <CardContent className="pt-4 overflow-x-auto text-left">
                  <table className="w-full text-xs text-text-primary">
                    <thead>
                      <tr className="border-b text-[10px] uppercase font-bold text-text-secondary text-left pb-2">
                        <th className="pb-2">Leave Type</th>
                        <th className="pb-2">Start Date</th>
                        <th className="pb-2">End Date</th>
                        <th className="pb-2">Reason</th>
                        <th className="pb-2 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {[
                        { type: "Casual Leave", start: "Jul 10, 2026", end: "Jul 10, 2026", reason: "Family event relocation", status: "APPROVED" },
                        { type: "Medical Leave", start: "Aug 02, 2026", end: "Aug 03, 2026", reason: "Routine physical evaluation", status: "PENDING" },
                      ].map((item, i) => (
                        <tr key={i} className="hover:bg-background-site/45">
                          <td className="py-2.5 font-bold">{item.type}</td>
                          <td className="py-2.5 text-text-secondary font-medium">{item.start}</td>
                          <td className="py-2.5 text-text-secondary font-medium">{item.end}</td>
                          <td className="py-2.5 truncate max-w-[150px]">{item.reason}</td>
                          <td className="py-2.5 text-right">
                            <span className={cn(
                              "px-2 py-0.5 rounded text-[8.5px] font-extrabold uppercase border",
                              item.status === "APPROVED" ? "bg-success/5 text-success border-success/15" : "bg-warning/5 text-warning border-warning/15"
                            )}>
                              {item.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* TAB 8: PERFORMANCE INDEX */}
          {activeTab === "performance" && (
            <motion.div
              key="tab-performance"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              {perf && (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-left text-xs font-semibold">
                  <div className="p-3.5 bg-background-site/70 border border-border-site rounded-xl">
                    <span className="text-text-secondary text-[9px] uppercase font-bold">Feedback Rating</span>
                    <div className="text-sm font-black text-text-primary mt-1">★ {perf.studentFeedbackRating} / 5.0</div>
                  </div>
                  <div className="p-3.5 bg-background-site/70 border border-border-site rounded-xl">
                    <span className="text-text-secondary text-[9px] uppercase font-bold">Weekly Lectures</span>
                    <div className="text-sm font-black text-text-primary mt-1">{perf.teachingHoursScore} Hours</div>
                  </div>
                  <div className="p-3.5 bg-background-site/70 border border-border-site rounded-xl">
                    <span className="text-text-secondary text-[9px] uppercase font-bold">Recorded Classes</span>
                    <div className="text-sm font-black text-text-primary mt-1">{perf.recordedClassesUploads} uploaded</div>
                  </div>
                  <div className="p-3.5 bg-background-site/70 border border-border-site rounded-xl">
                    <span className="text-text-secondary text-[9px] uppercase font-bold">Overall Rating</span>
                    <div className="text-sm font-black text-secondary mt-1">{perf.overallPerformanceScore}% (Rank #{perf.monthlyRank})</div>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* TAB 9: DOCUMENTS STORE */}
          {activeTab === "documents" && (
            <motion.div
              key="tab-documents"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              <Card className="p-4 text-left">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-text-secondary border-b pb-2 mb-4">
                  Qualification & Experience proofs
                </h3>
                
                <div className="space-y-3">
                  {[
                    { label: "Faculty onboarding appointment letter", size: "1.2MB", file: "appointment_letter_sen.pdf" },
                    { label: "Ph.D. Computer Science Degree transcript", size: "3.5MB", file: "degree_cert_sen.pdf" },
                  ].map((doc, idx) => (
                    <div key={idx} className="flex justify-between items-center p-3.5 border border-border-site/60 bg-background-site/35 hover:bg-background-site/80 transition-premium rounded-xl">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-xl bg-surface border text-text-secondary">
                          <FileText className="h-4.5 w-4.5" />
                        </div>
                        <div className="text-left">
                          <h4 className="text-xs font-bold text-text-primary">{doc.label}</h4>
                          <span className="text-[9px] text-text-secondary font-medium font-mono">{doc.file} • {doc.size}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3.5 select-none text-xs font-bold">
                        <button onClick={() => handleActionClick("Preview Document")} className="text-secondary hover:underline cursor-pointer">Preview</button>
                        <button onClick={() => handleActionClick("Download Document")} className="text-text-secondary hover:underline cursor-pointer">Download</button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          )}

          {/* TAB 10: ACTION TIMELINE LOGS */}
          {activeTab === "timeline" && (
            <motion.div
              key="tab-timeline"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <Card className="p-6 text-left">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-text-secondary border-b pb-2 mb-6">
                  Milestone timeline logs
                </h3>

                <div className="relative pl-6 space-y-6">
                  <div className="absolute left-[9px] top-1.5 bottom-1.5 w-px bg-border-site/70" />
                  
                  {[
                    { title: "Joined Campus Directory", details: "Onboarded as Assistant Professor in Computer Science Dept", timestamp: "Aug 20, 2021" },
                    { title: "Subjects Assigned: CS101", details: "Assigned as Class Teacher for B.Tech CS Year 1 Section A", timestamp: "Aug 22, 2021" },
                    { title: "Uploaded Video Lecture: Introduction to AI", details: "Published to Course LMS lectures", timestamp: "Jul 12, 2026" },
                  ].map((log, idx) => (
                    <div key={idx} className="relative text-left">
                      <div className="absolute -left-[22px] top-1 h-3.5 w-3.5 rounded-full border-2 border-surface bg-background-site" />
                      <div>
                        <div className="text-xs font-bold text-text-primary">{log.title}</div>
                        <p className="text-[10px] text-text-secondary mt-0.5 leading-relaxed">{log.details}</p>
                        <span className="text-[9px] font-semibold text-text-secondary font-mono block mt-1">
                          {log.timestamp}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          )}

          {/* TAB 11: ID CARD VIEW */}
          {activeTab === "idcard" && (
            <motion.div
              key="tab-idcard"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center space-y-6"
            >
              <div
                className="w-[320px] h-[480px] cursor-pointer select-none [perspective:1000px]"
                onClick={() => setIdCardFlipped(!idCardFlipped)}
              >
                <motion.div
                  className="w-full h-full relative [transform-style:preserve-3d] transition-all duration-700"
                  animate={{ rotateY: idCardFlipped ? 180 : 0 }}
                >
                  
                  {/* FRONT */}
                  <div className="absolute inset-0 w-full h-full bg-[#0D2348] border-2 border-white/10 rounded-card p-6 flex flex-col justify-between text-white backface-hidden shadow-premium">
                    <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:14px_14px] rounded-card" />
                    
                    <div className="flex items-center gap-2.5 relative z-10 border-b border-white/10 pb-3">
                      <div className="h-8 w-8 rounded-lg bg-white text-primary flex items-center justify-center font-black text-base shadow-soft">
                        S
                      </div>
                      <div className="text-left leading-none">
                        <div className="text-[11px] font-black tracking-tight">Skillage ERP</div>
                        <span className="text-[8px] font-bold text-secondary uppercase tracking-widest">Faculty ID Card</span>
                      </div>
                    </div>

                    <div className="relative z-10 my-auto flex flex-col items-center text-center space-y-4">
                      <img src={member.photo} alt={member.name} className="h-28 w-28 rounded-2xl object-cover border-2 border-white/20 shadow-soft bg-white" />
                      <div>
                        <h3 className="text-sm font-extrabold tracking-tight">{member.name}</h3>
                        <p className="text-[10px] text-secondary font-bold uppercase tracking-wider mt-1">{member.designation}</p>
                        <span className="text-[9px] font-mono text-white/50 block mt-0.5">Dept: {member.department}</span>
                      </div>
                    </div>

                    <div className="relative z-10 border-t border-white/10 pt-3 flex items-center justify-between">
                      <div className="text-left font-mono">
                        <span className="text-[8px] text-white/40 block">EMPLOYEE ID</span>
                        <span className="text-[10px] font-bold tracking-wider">{member.employeeId}</span>
                      </div>
                      
                      <div className="h-10 w-10 bg-white p-1 rounded-lg">
                        <svg className="h-full w-full" viewBox="0 0 100 100">
                          <rect width="100" height="100" fill="white" />
                          <rect x="10" y="10" width="20" height="20" fill="black" />
                          <rect x="70" y="10" width="20" height="20" fill="black" />
                          <rect x="10" y="70" width="20" height="20" fill="black" />
                          <rect x="40" y="40" width="20" height="20" fill="black" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* BACK */}
                  <div className="absolute inset-0 w-full h-full bg-surface border-2 border-border-site rounded-card p-6 flex flex-col justify-between text-text-primary backface-hidden [transform:rotateY(180deg)] shadow-premium">
                    <div className="text-left space-y-4">
                      <div className="border-b border-border-site/70 pb-2">
                        <h4 className="text-[9px] uppercase font-bold text-text-secondary tracking-wider">Institution Address</h4>
                        <p className="text-[10px] font-medium leading-relaxed text-text-primary mt-1">
                          Skillage Edu Venture Campus, Varthur, Bangalore, Karnataka - 560087
                        </p>
                      </div>

                      <div className="border-b border-border-site/70 pb-2">
                        <h4 className="text-[9px] uppercase font-bold text-text-secondary tracking-wider">Emergency Phone</h4>
                        <div className="text-[10px] font-bold text-danger mt-1">
                          Phone: +91 98765 11111
                        </div>
                      </div>

                      <div>
                        <h4 className="text-[9px] uppercase font-bold text-text-secondary tracking-wider">Regulations</h4>
                        <ul className="text-[9px] text-text-secondary mt-1 space-y-1">
                          <li>1. ID Card must be worn visibly on campus.</li>
                          <li>2. Loss of card must be reported to ERP Cell immediately.</li>
                          <li>3. Non-transferable staff record.</li>
                        </ul>
                      </div>
                    </div>

                    <div className="border-t border-border-site/70 pt-4 flex flex-col items-center">
                      <svg className="w-44 h-8 select-none" viewBox="0 0 100 20">
                        <rect width="100" height="20" fill="transparent" />
                        {[5, 8, 12, 14, 18, 20, 24, 28, 30, 35, 38, 40, 44, 48, 52, 55, 60, 65, 70, 75, 80, 84, 88, 92, 95].map((x, i) => (
                          <line
                            key={i}
                            x1={x}
                            y1="2"
                            x2={x}
                            y2="18"
                            stroke="black"
                            strokeWidth={i % 3 === 0 ? "2" : "0.8"}
                          />
                        ))}
                      </svg>
                      <span className="text-[9px] font-mono text-text-secondary mt-1">*{member.id.toUpperCase()}*</span>
                    </div>
                  </div>

                </motion.div>
              </div>

              <div className="text-xs text-text-secondary flex items-center gap-1.5 select-none">
                <Sparkles className="h-4 w-4 text-warning" />
                <span>Click the ID Card to flip and preview barcode regulatory terms.</span>
              </div>
              
              <div className="flex gap-2 select-none">
                <Button size="sm" variant="outline" onClick={() => handleActionClick("ID Card Print PNG")} className="text-xs font-bold px-4">
                  Print PNG Layout
                </Button>
                <Button size="sm" onClick={() => handleActionClick("ID Card Export PDF")} className="text-xs font-bold px-4">
                  Export PDF Document
                </Button>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

    </div>
  );
}
