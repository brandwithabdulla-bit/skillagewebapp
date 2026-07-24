"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, Edit, Printer, FileText, Mail, GraduationCap, Calendar, 
  BookOpen, FileSpreadsheet, CreditCard, Award, Shield, User, Clock,
  Upload, Trash2, Download, AlertCircle, Sparkles, CheckCircle2, ChevronRight
} from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Modal } from "@/components/ui/modal";
import { cn } from "@/lib/utils";

type ProfileTab = 
  | "overview" | "guardian" | "academics" | "attendance" 
  | "homework" | "assignments" | "fees" | "activities" 
  | "documents" | "timeline" | "idcard";

export default function StudentProfilePage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const studentId = params.id as string;

  // Active tab state
  const [activeTab, setActiveTab] = useState<ProfileTab>("overview");
  
  // Data loading states
  const [student, setStudent] = useState<any>(null);
  const [timeline, setTimeline] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // ID Card flip state
  const [idCardFlipped, setIdCardFlipped] = useState(false);

  // Fetch individual student details and timeline
  useEffect(() => {
    async function loadProfile() {
      try {
        setIsLoading(true);
        const [studentRes, timelineRes] = await Promise.all([
          fetch(`/api/students?id=${studentId}`),
          fetch(`/api/students/timeline?studentId=${studentId}`),
        ]);

        const studentData = await studentRes.json();
        const timelineData = await timelineRes.json();

        if (studentData.success) {
          setStudent(studentData.student);
        } else {
          toast({ title: "Profile Error", description: "Record not found in system databases.", variant: "danger" });
          router.push("/students");
        }
        if (timelineData.success) {
          setTimeline(timelineData.data);
        }
      } catch (err) {
        toast({ title: "Fetch Failure", description: "Failed to sync student data.", variant: "danger" });
      } finally {
        setIsLoading(false);
      }
    }

    if (studentId) {
      loadProfile();
    }
  }, [studentId, router, toast]);

  const handleActionClick = (label: string) => {
    toast({
      title: `${label} Action`,
      description: `Initiated ${label} routine for ${student?.name}.`,
      variant: "info",
    });
  };

  if (isLoading || !student) {
    return (
      <div className="space-y-6">
        <div className="h-10 w-1/4 rounded bg-border-site/60 shimmer" />
        <div className="h-[200px] w-full bg-surface rounded-card border shimmer" />
      </div>
    );
  }

  // Pre-configured tab labels
  const tabOptions: { id: ProfileTab; label: string; icon: any }[] = [
    { id: "overview", label: "Overview", icon: User },
    { id: "guardian", label: "Guardian", icon: Shield },
    { id: "academics", label: "Academics", icon: GraduationCap },
    { id: "attendance", label: "Attendance", icon: Calendar },
    { id: "homework", label: "Homework", icon: BookOpen },
    { id: "assignments", label: "Assignments", icon: FileSpreadsheet },
    { id: "fees", label: "Fees", icon: CreditCard },
    { id: "activities", label: "Activities", icon: Award },
    { id: "documents", label: "Documents", icon: FileText },
    { id: "timeline", label: "Timeline", icon: Clock },
    { id: "idcard", label: "ID Card", icon: FileText },
  ];

  return (
    <div className="space-y-6 text-left select-none">
      
      {/* HEADER CARD WITH PHOTO & SUMMARY */}
      <div className="flex items-center gap-3 border-b border-border-site/60 pb-5 select-none">
        <button
          onClick={() => router.push("/students")}
          className="p-2 rounded-xl border hover:bg-background-site text-text-secondary hover:text-text-primary cursor-pointer transition-premium"
        >
          <ArrowLeft className="h-4.5 w-4.5" />
        </button>
        <div>
          <h1 className="text-xl font-black tracking-tight text-text-primary">
            Student Profile Details
          </h1>
          <p className="text-xs text-text-secondary">
            Admission No: <span className="font-semibold text-text-primary">{student.admissionNo}</span>
          </p>
        </div>
      </div>

      {/* STUDENT PROFILE HERO HEADER */}
      <Card className="p-6 border-border-site/70 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-44 h-44 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <img src={student.photo} alt={student.name} className="h-20 w-20 rounded-2xl object-cover border-2 border-border-site/80 bg-white" />
            <div className="text-left">
              <div className="flex items-center gap-2.5">
                <h2 className="text-xl font-black text-text-primary tracking-tight">{student.name}</h2>
                <span className={cn(
                  "px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase border",
                  student.status === "ACTIVE" ? "bg-success/10 border-success/20 text-success" : "bg-text-secondary/10 border-border-site text-text-secondary"
                )}>
                  {student.status}
                </span>
              </div>
              <p className="text-xs text-text-secondary mt-1">
                Course: <span className="font-semibold text-text-primary">{student.course}</span> • Roll No: <span className="font-semibold text-text-primary">{student.rollNumber}</span>
              </p>
              <p className="text-[11px] text-text-secondary mt-0.5">
                Dept: <span className="font-semibold text-text-primary">{student.department}</span> • Batch: <span className="font-semibold text-text-primary">{student.batch}</span>
              </p>
            </div>
          </div>

          {/* Action Toolbar */}
          <div className="flex items-center gap-2 flex-wrap">
            <Button size="sm" variant="outline" onClick={() => handleActionClick("Edit Profile")} className="text-[11px] font-bold h-9">
              <Edit className="h-3.5 w-3.5 mr-1" /> Edit Profile
            </Button>
            <Button size="sm" variant="outline" onClick={() => handleActionClick("PDF Export")} className="text-[11px] font-bold h-9">
              <FileText className="h-3.5 w-3.5 mr-1" /> Download PDF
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
          
          {/* TAB 1: OVERVIEW & PERSONAL INFO */}
          {activeTab === "overview" && (
            <motion.div
              key="tab-overview"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <Card className="p-6 text-left">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-text-secondary border-b pb-2 mb-4">
                  Student Personal Profile details
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-xs font-semibold">
                  <div>
                    <span className="text-text-secondary text-[10px]">Admission No.</span>
                    <div className="font-bold text-text-primary mt-1">{student.admissionNo}</div>
                  </div>
                  <div>
                    <span className="text-text-secondary text-[10px]">Date of Birth</span>
                    <div className="font-bold text-text-primary mt-1">{student.dob}</div>
                  </div>
                  <div>
                    <span className="text-text-secondary text-[10px]">Blood Group</span>
                    <div className="font-bold text-text-primary mt-1">{student.bloodGroup}</div>
                  </div>
                  <div>
                    <span className="text-text-secondary text-[10px]">Nationality</span>
                    <div className="font-bold text-text-primary mt-1">{student.nationality}</div>
                  </div>
                  <div>
                    <span className="text-text-secondary text-[10px]">Email Address</span>
                    <div className="font-bold text-text-primary mt-1 truncate">{student.email}</div>
                  </div>
                  <div>
                    <span className="text-text-secondary text-[10px]">Phone Number</span>
                    <div className="font-bold text-text-primary mt-1">{student.phone}</div>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="text-text-secondary text-[10px]">Residential Address</span>
                    <div className="font-bold text-text-primary mt-1 leading-relaxed">{student.address}</div>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}

          {/* TAB 2: GUARDIAN DETAILS */}
          {activeTab === "guardian" && (
            <motion.div
              key="tab-guardian"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <Card className="p-6 text-left">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-text-secondary border-b pb-2 mb-4">
                  Guardian Configuration Profile
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-xs font-semibold">
                  <div>
                    <span className="text-text-secondary text-[10px]">Guardian Name</span>
                    <div className="font-bold text-text-primary mt-1">{student.guardian.split(" (")[0]}</div>
                  </div>
                  <div>
                    <span className="text-text-secondary text-[10px]">Relation</span>
                    <div className="font-bold text-text-primary mt-1">{student.guardian.includes("Father") ? "Father" : "Guardian"}</div>
                  </div>
                  <div>
                    <span className="text-text-secondary text-[10px]">Emergency Phone</span>
                    <div className="font-bold text-text-primary mt-1">{student.phone}</div>
                  </div>
                  <div>
                    <span className="text-text-secondary text-[10px]">Communication Pref</span>
                    <div className="font-bold text-text-primary mt-1">SMS & Email</div>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}

          {/* TAB 3: ACADEMICS DETAILS */}
          {activeTab === "academics" && (
            <motion.div
              key="tab-academics"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              {/* CGPA card */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <Card className="p-4 flex items-center justify-between text-left">
                  <div>
                    <span className="text-[10px] text-text-secondary font-bold uppercase">CGPA Score</span>
                    <div className="text-xl font-black text-primary mt-1">8.82 / 10.0</div>
                  </div>
                  <div className="p-2 rounded-xl bg-primary/5 text-primary border">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                </Card>
                <Card className="p-4 flex items-center justify-between text-left">
                  <div>
                    <span className="text-[10px] text-text-secondary font-bold uppercase">Class Rank</span>
                    <div className="text-xl font-black text-secondary mt-1">Rank #5</div>
                  </div>
                  <div className="p-2 rounded-xl bg-secondary/5 text-secondary border border-secondary/20">
                    <Award className="h-5 w-5" />
                  </div>
                </Card>
              </div>

              {/* Course list */}
              <Card>
                <CardHeader className="pb-2 text-left">
                  <CardTitle className="text-xs font-extrabold uppercase tracking-wider text-text-secondary">
                    Registered Subjects List (Semester 1)
                  </CardTitle>
                </CardHeader>
                <CardContent className="mt-3 overflow-x-auto">
                  <table className="w-full text-xs text-text-primary">
                    <thead>
                      <tr className="border-b text-[10px] uppercase font-bold text-text-secondary text-left pb-2">
                        <th className="pb-2">Subject Name</th>
                        <th className="pb-2">Code</th>
                        <th className="pb-2">Faculty</th>
                        <th className="pb-2">Internals</th>
                        <th className="pb-2">Exam Marks</th>
                        <th className="pb-2">Grade</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y text-left">
                      {[
                        { name: "Computer Science 101", code: "CS101", faculty: "Dr. Ananya Sen", internal: "23/25", exam: "68/75", grade: "A+" },
                        { name: "Calculus II", code: "MA102", faculty: "Prof. Rajesh Kumar", internal: "21/25", exam: "62/75", grade: "A" },
                        { name: "Newtonian Physics", code: "PH101", faculty: "Ms. Shalini Gupta", internal: "19/25", exam: "58/75", grade: "B+" },
                      ].map((sub, i) => (
                        <tr key={i} className="hover:bg-background-site/40">
                          <td className="py-2.5 font-bold">{sub.name}</td>
                          <td className="py-2.5 font-mono text-text-secondary">{sub.code}</td>
                          <td className="py-2.5">{sub.faculty}</td>
                          <td className="py-2.5">{sub.internal}</td>
                          <td className="py-2.5">{sub.exam}</td>
                          <td className="py-2.5"><span className="font-extrabold text-secondary">{sub.grade}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* TAB 4: ATTENDANCE DETAILS */}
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
                  <span className="text-[10px] text-text-secondary font-bold uppercase">Attendance Ratio</span>
                  <div className="text-xl font-black text-success mt-1">{student.attendanceRate}%</div>
                </Card>
                <Card className="p-4 text-left">
                  <span className="text-[10px] text-text-secondary font-bold uppercase">Late Entries</span>
                  <div className="text-xl font-black text-warning mt-1">2 times</div>
                </Card>
                <Card className="p-4 text-left">
                  <span className="text-[10px] text-text-secondary font-bold uppercase">Leave Requests Approved</span>
                  <div className="text-xl font-black text-accent mt-1">1 days</div>
                </Card>
              </div>

              {/* Calendar Grid representation (July 2026) */}
              <Card className="p-6">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-text-secondary mb-4 text-left">Attendance Ledger: July 2026</h4>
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
                    const isLate = day === 12 || day === 19;
                    const isAbsent = day === 15;

                    return (
                      <div
                        key={idx}
                        className={cn(
                          "h-8.5 rounded-lg flex items-center justify-center text-[10px] font-bold border relative select-none",
                          isWeekend ? "bg-background-site border-border-site/60 text-text-secondary" :
                          isAbsent ? "bg-danger/10 border-danger/25 text-danger" :
                          isLate ? "bg-warning/10 border-warning/25 text-warning" :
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

          {/* TAB 5: HOMEWORK DETAILS */}
          {activeTab === "homework" && (
            <motion.div
              key="tab-homework"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <Card>
                <CardHeader className="pb-2 text-left">
                  <CardTitle className="text-xs font-extrabold uppercase tracking-wider text-text-secondary">
                    LMS homework files
                  </CardTitle>
                </CardHeader>
                <CardContent className="mt-3 overflow-x-auto">
                  <table className="w-full text-xs text-text-primary">
                    <thead>
                      <tr className="border-b text-[10px] uppercase font-bold text-text-secondary text-left pb-2">
                        <th className="pb-2">Homework Title</th>
                        <th className="pb-2">Due Date</th>
                        <th className="pb-2">Status</th>
                        <th className="pb-2">Evaluation Remarks</th>
                        <th className="pb-2">Score</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y text-left">
                      {[
                        { title: "Algebra practice workbook III", date: "Jul 20, 2026", status: "COMPLETED", remark: "Great work with step validations", score: "10/10" },
                        { title: "Newtonian acceleration exercise", date: "Jul 25, 2026", status: "PENDING", remark: "Submitted, awaiting grades", score: "--" },
                      ].map((item, i) => (
                        <tr key={i}>
                          <td className="py-2.5 font-bold">{item.title}</td>
                          <td className="py-2.5 text-text-secondary font-medium">{item.date}</td>
                          <td className="py-2.5">
                            <span className={cn(
                              "px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase border",
                              item.status === "COMPLETED" ? "bg-success/10 border-success/20 text-success" : "bg-warning/10 border-warning/20 text-warning"
                            )}>
                              {item.status}
                            </span>
                          </td>
                          <td className="py-2.5 text-text-secondary">{item.remark}</td>
                          <td className="py-2.5 font-bold font-mono">{item.score}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* TAB 6: ASSIGNMENT DETAILS */}
          {activeTab === "assignments" && (
            <motion.div
              key="tab-assignments"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <Card>
                <CardHeader className="pb-2 text-left">
                  <CardTitle className="text-xs font-extrabold uppercase tracking-wider text-text-secondary">
                    Course Assignments
                  </CardTitle>
                </CardHeader>
                <CardContent className="mt-3 overflow-x-auto">
                  <table className="w-full text-xs text-text-primary">
                    <thead>
                      <tr className="border-b text-[10px] uppercase font-bold text-text-secondary text-left pb-2">
                        <th className="pb-2">Assignment</th>
                        <th className="pb-2">Submission Date</th>
                        <th className="pb-2">Marks</th>
                        <th className="pb-2">Feedback</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y text-left">
                      {[
                        { title: "Cell Normalization Theory Lab", date: "Jul 22, 2026", marks: "92/100", feedback: "Excellent documentation layout." },
                      ].map((item, i) => (
                        <tr key={i}>
                          <td className="py-2.5 font-bold">{item.title}</td>
                          <td className="py-2.5 text-text-secondary font-medium">{item.date}</td>
                          <td className="py-2.5 font-mono font-bold">{item.marks}</td>
                          <td className="py-2.5 text-text-secondary">{item.feedback}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* TAB 7: FEES LEDGER */}
          {activeTab === "fees" && (
            <motion.div
              key="tab-fees"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Card className="p-4 text-left">
                  <span className="text-[10px] text-text-secondary font-bold uppercase">Balance Outstanding</span>
                  <div className="text-xl font-black text-danger mt-1">
                    {student.feeStatus === "PAID" ? "₹0.00" : "₹32,500.00"}
                  </div>
                </Card>
                <Card className="p-4 text-left">
                  <span className="text-[10px] text-text-secondary font-bold uppercase">Total Fee Paid</span>
                  <div className="text-xl font-black text-success mt-1">₹45,000.00</div>
                </Card>
              </div>

              {/* Fee Transaction Ledger */}
              <Card>
                <CardHeader className="pb-2 text-left">
                  <CardTitle className="text-xs font-extrabold uppercase tracking-wider text-text-secondary">
                    Transaction Receipts Ledger
                  </CardTitle>
                </CardHeader>
                <CardContent className="mt-3 overflow-x-auto">
                  <table className="w-full text-xs text-text-primary">
                    <thead>
                      <tr className="border-b text-[10px] uppercase font-bold text-text-secondary text-left pb-2">
                        <th className="pb-2">Invoice Code</th>
                        <th className="pb-2">Due Date</th>
                        <th className="pb-2">Amount</th>
                        <th className="pb-2">Status</th>
                        <th className="pb-2 text-right">Receipt</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y text-left">
                      {[
                        { code: "INV-2026-001", date: "Jul 10, 2026", amount: "₹45,000", status: "PAID" },
                        { code: "INV-2026-002", date: "Oct 10, 2026", amount: "₹32,500", status: "PENDING" },
                      ].map((inv, i) => (
                        <tr key={i}>
                          <td className="py-2.5 font-mono font-bold text-[11px]">{inv.code}</td>
                          <td className="py-2.5 text-text-secondary font-medium">{inv.date}</td>
                          <td className="py-2.5 font-bold">{inv.amount}</td>
                          <td className="py-2.5">
                            <span className={cn(
                              "px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase border",
                              inv.status === "PAID" ? "bg-success/10 border-success/20 text-success" : "bg-warning/10 border-warning/20 text-warning"
                            )}>
                              {inv.status}
                            </span>
                          </td>
                          <td className="py-2.5 text-right">
                            {inv.status === "PAID" && (
                              <button onClick={() => handleActionClick("Receipt Download")} className="text-[10px] font-bold text-secondary hover:underline cursor-pointer">
                                Download
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* TAB 8: ACTIVITY HOURS */}
          {activeTab === "activities" && (
            <motion.div
              key="tab-activities"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <Card className="p-6 text-left space-y-4">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-text-secondary border-b pb-2 mb-2">
                  Extra-Curricular Activity Hours Breakdown
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs font-semibold">
                  <div className="p-3.5 bg-background-site border rounded-xl">
                    <span className="text-text-secondary text-[9px] uppercase font-bold">Presentations</span>
                    <div className="text-sm font-black text-text-primary mt-1">12 hours</div>
                  </div>
                  <div className="p-3.5 bg-background-site border rounded-xl">
                    <span className="text-text-secondary text-[9px] uppercase font-bold">Workshops</span>
                    <div className="text-sm font-black text-text-primary mt-1">24 hours</div>
                  </div>
                  <div className="p-3.5 bg-background-site border rounded-xl">
                    <span className="text-text-secondary text-[9px] uppercase font-bold">Competitions</span>
                    <div className="text-sm font-black text-text-primary mt-1">16 hours</div>
                  </div>
                  <div className="p-3.5 bg-background-site border rounded-xl">
                    <span className="text-text-secondary text-[9px] uppercase font-bold">Total Score</span>
                    <div className="text-sm font-black text-secondary mt-1">52 hours (Rank #1)</div>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}

          {/* TAB 9: DOCUMENTS MANAGEMENT */}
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
                  Checklist & Documents Folder
                </h3>
                
                <div className="space-y-3">
                  {[
                    { label: "Identification Document (Aadhaar / Passport)", size: "2.4MB", file: "aadhaar_card.pdf" },
                    { label: "Consolidated Class 12 marksheet", size: "4.8MB", file: "marksheet_grade12.pdf" },
                    { label: "Institution Transfer Certificate (TC)", size: "1.1MB", file: "transfer_cert.pdf" },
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
                        <button onClick={() => handleActionClick("Preview Document")} className="text-secondary hover:underline cursor-pointer">
                          Preview
                        </button>
                        <button onClick={() => handleActionClick("File Download")} className="text-text-secondary hover:underline cursor-pointer">
                          Download
                        </button>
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
                  Milestone Audit trail log
                </h3>

                <div className="relative pl-6 space-y-6">
                  <div className="absolute left-[9px] top-1.5 bottom-1.5 w-px bg-border-site/70" />
                  
                  {timeline.map((log) => (
                    <div key={log.id} className="relative text-left">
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

          {/* TAB 11: DYNAMIC ID CARD VIEWER */}
          {activeTab === "idcard" && (
            <motion.div
              key="tab-idcard"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center space-y-6"
            >
              {/* Perspective Card Container */}
              <div
                className="w-[320px] h-[480px] cursor-pointer select-none [perspective:1000px]"
                onClick={() => setIdCardFlipped(!idCardFlipped)}
              >
                <motion.div
                  className="w-full h-full relative [transform-style:preserve-3d] transition-all duration-700"
                  animate={{ rotateY: idCardFlipped ? 180 : 0 }}
                >
                  
                  {/* FRONT SIDE */}
                  <div className="absolute inset-0 w-full h-full bg-primary border-2 border-white/10 rounded-card p-6 flex flex-col justify-between text-white backface-hidden shadow-premium">
                    <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:14px_14px] rounded-card" />
                    
                    {/* ID Card Header */}
                    <div className="flex items-center gap-2.5 relative z-10 border-b border-white/10 pb-3">
                      <div className="h-8 w-8 rounded-lg bg-white text-primary flex items-center justify-center font-black text-base shadow-soft">
                        S
                      </div>
                      <div className="text-left leading-none">
                        <div className="text-[11px] font-black tracking-tight">Skillage ERP</div>
                        <span className="text-[8px] font-bold text-secondary uppercase tracking-widest">Digital ID Card</span>
                      </div>
                    </div>

                    {/* ID Card Body */}
                    <div className="relative z-10 my-auto flex flex-col items-center text-center space-y-4">
                      <img src={student.photo} alt={student.name} className="h-28 w-28 rounded-2xl object-cover border-2 border-white/20 shadow-soft bg-white" />
                      <div>
                        <h3 className="text-sm font-extrabold tracking-tight">{student.name}</h3>
                        <p className="text-[10px] text-secondary font-bold uppercase tracking-wider mt-1">{student.course.split(" ")[1] || student.course}</p>
                        <span className="text-[9px] font-mono text-white/50 block mt-0.5">Roll No: {student.rollNumber}</span>
                      </div>
                    </div>

                    {/* ID Card Footer */}
                    <div className="relative z-10 border-t border-white/10 pt-3 flex items-center justify-between">
                      <div className="text-left font-mono">
                        <span className="text-[8px] text-white/40 block">ADMISSION NO</span>
                        <span className="text-[10px] font-bold tracking-wider">{student.admissionNo}</span>
                      </div>
                      
                      {/* Placeholder QR Code SVG */}
                      <div className="h-10 w-10 bg-white p-1 rounded-lg">
                        <svg className="h-full w-full" viewBox="0 0 100 100">
                          <rect width="100" height="100" fill="white" />
                          <rect x="10" y="10" width="20" height="20" fill="black" />
                          <rect x="70" y="10" width="20" height="20" fill="black" />
                          <rect x="10" y="70" width="20" height="20" fill="black" />
                          <rect x="40" y="40" width="20" height="20" fill="black" />
                          <rect x="70" y="70" width="10" height="10" fill="black" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* BACK SIDE */}
                  <div className="absolute inset-0 w-full h-full bg-surface border-2 border-border-site rounded-card p-6 flex flex-col justify-between text-text-primary backface-hidden [transform:rotateY(180deg)] shadow-premium">
                    <div className="text-left space-y-4">
                      <div className="border-b border-border-site/70 pb-2">
                        <h4 className="text-[9px] uppercase font-bold text-text-secondary tracking-wider">Institution Address</h4>
                        <p className="text-[10px] font-medium leading-relaxed text-text-primary mt-1">
                          Skillage Edu Venture Campus, Varthur, Bangalore, Karnataka - 560087
                        </p>
                      </div>

                      <div className="border-b border-border-site/70 pb-2">
                        <h4 className="text-[9px] uppercase font-bold text-text-secondary tracking-wider">Emergency Contact</h4>
                        <div className="text-[10px] font-bold text-danger mt-1">
                          Phone: +91 98765 43210
                        </div>
                      </div>

                      <div>
                        <h4 className="text-[9px] uppercase font-bold text-text-secondary tracking-wider">Security Regulations</h4>
                        <ul className="text-[9px] text-text-secondary mt-1 space-y-1">
                          <li>1. Always carry this ID Card on campus premises.</li>
                          <li>2. Report loss of card to the ERP Cell immediately.</li>
                          <li>3. Non-transferable identity record.</li>
                        </ul>
                      </div>
                    </div>

                    {/* Barcode SVG simulator */}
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
                      <span className="text-[9px] font-mono text-text-secondary mt-1 select-none">*{student.id.toUpperCase()}*</span>
                    </div>
                  </div>

                </motion.div>
              </div>

              <div className="text-xs text-text-secondary flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-warning" />
                <span>Click the ID Card to flip and preview barcode regulatory terms.</span>
              </div>
              
              <div className="flex gap-2">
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
