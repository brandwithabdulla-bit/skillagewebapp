"use client";

import React, { useState, useEffect } from "react";
import { 
  Check, X, Clock, AlertTriangle, Calendar, FileText, QrCode, 
  Award, ShieldCheck, UserCheck, Star, Users, MapPin, Sparkles, Download 
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { cn } from "@/lib/utils";

// 1. Attendance Summary Card
export function AttendanceSummaryCard({ 
  label, 
  value, 
  subtext, 
  icon: Icon, 
  color = "primary" 
}: { 
  label: string; 
  value: string | number; 
  subtext?: string; 
  icon: any; 
  color?: "primary" | "secondary" | "success" | "warning" | "danger";
}) {
  return (
    <Card className="hover:shadow-soft text-left relative overflow-hidden transition-premium hover:-translate-y-0.5 border-border-site/70">
      <CardContent className="p-5 flex items-center justify-between">
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-extrabold tracking-wider text-text-secondary">
            {label}
          </span>
          <h3 className="text-xl font-black text-text-primary tracking-tight">
            {value}
          </h3>
          {subtext && (
            <p className="text-[10px] text-text-secondary font-semibold">
              {subtext}
            </p>
          )}
        </div>
        <div className={cn(
          "p-3 rounded-2xl border flex-shrink-0",
          color === "primary" ? "bg-primary/5 text-primary border-primary/10" :
          color === "secondary" ? "bg-secondary/5 text-secondary border-secondary/10" :
          color === "success" ? "bg-success/5 text-success border-success/10" :
          color === "warning" ? "bg-warning/5 text-warning border-warning/10" :
          "bg-danger/5 text-danger border-danger/10"
        )}>
          <Icon className="h-5.5 w-5.5" />
        </div>
      </CardContent>
    </Card>
  );
}

// 2. Attendance Table
export function AttendanceTable({ 
  students, 
  attendance, 
  onChange 
}: { 
  students: { id: string; name: string; rollNumber: string }[]; 
  attendance: Record<string, string>; 
  onChange: (studentId: string, status: string) => void;
}) {
  return (
    <div className="overflow-x-auto w-full border rounded-xl bg-background-site/35 select-none">
      <table className="w-full text-xs text-text-primary border-collapse">
        <thead>
          <tr className="bg-background-site/70 border-b text-[9.5px] uppercase font-bold text-text-secondary text-left">
            <th className="p-3.5">Student</th>
            <th className="p-3.5">Roll Number</th>
            <th className="p-3.5 text-center">Status Action</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {students.map((student) => {
            const currentStatus = attendance[student.id] || "PRESENT";
            return (
              <tr key={student.id} className="hover:bg-background-site/30">
                <td className="p-3.5 font-bold text-text-primary">{student.name}</td>
                <td className="p-3.5 font-mono text-text-secondary">{student.rollNumber}</td>
                <td className="p-3.5 text-center flex items-center justify-center gap-1.5">
                  {[
                    { label: "Present", code: "PRESENT", style: "bg-success/10 border-success/20 text-success" },
                    { label: "Absent", code: "ABSENT", style: "bg-danger/10 border-danger/20 text-danger" },
                    { label: "Late", code: "LATE", style: "bg-warning/10 border-warning/20 text-warning" },
                    { label: "Leave", code: "LEAVE", style: "bg-primary/10 border-primary/20 text-primary" },
                  ].map((btn) => (
                    <button
                      key={btn.code}
                      onClick={() => onChange(student.id, btn.code)}
                      className={cn(
                        "px-2.5 py-1 rounded-lg text-[9px] font-extrabold uppercase border cursor-pointer transition-premium",
                        currentStatus === btn.code ? btn.style : "bg-surface border-border-site/70 text-text-secondary hover:border-border-site"
                      )}
                    >
                      {btn.label}
                    </button>
                  ))}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

// 3. Attendance Calendar
export function AttendanceCalendar({ 
  records 
}: { 
  records: Record<string, string> // maps "YYYY-MM-DD" -> "PRESENT", "ABSENT", "LATE", "LEAVE"
}) {
  const daysInMonth = 30;
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const colors: Record<string, string> = {
    PRESENT: "bg-success text-white border-success/35",
    ABSENT: "bg-danger text-white border-danger/35",
    LATE: "bg-warning text-white border-warning/35",
    LEAVE: "bg-primary text-white border-primary/35",
  };

  return (
    <div className="grid grid-cols-7 gap-2 select-none max-w-sm mx-auto">
      {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
        <span key={i} className="text-[10px] font-bold text-center text-text-secondary py-1">{d}</span>
      ))}
      {days.map((day) => {
        const dateStr = `2026-07-${day < 10 ? `0${day}` : day}`;
        const status = records[dateStr] || "PRESENT";
        return (
          <div 
            key={day} 
            className={cn(
              "h-8 w-8 rounded-lg flex items-center justify-center text-[10px] font-black border font-mono cursor-pointer transition-premium",
              colors[status] || "bg-background-site border-border-site/70 text-text-primary"
            )}
          >
            {day}
          </div>
        );
      })}
    </div>
  );
}

// 4. QR Attendance Modal
export function QRAttendanceModal({ 
  isOpen, 
  onClose, 
  token, 
  expiryTime 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  token: string; 
  expiryTime: string;
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="QR Code Attendance Desk"
      size="sm"
    >
      <div className="space-y-4 text-center text-xs font-semibold">
        <div className="p-6 bg-surface border border-border-site rounded-2xl flex flex-col items-center justify-center gap-4">
          <QrCode className="h-40 w-40 text-text-primary" />
          <div>
            <span className="text-[10px] uppercase font-bold text-text-secondary">Scan to Mark Present</span>
            <p className="text-[10.5px] mt-1 font-mono text-text-primary truncate max-w-[200px]">{token}</p>
          </div>
        </div>

        <div className="flex items-center justify-center gap-1 text-[10px] text-danger">
          <Clock className="h-3.5 w-3.5" />
          <span>Active until: {new Date(expiryTime).toLocaleTimeString()}</span>
        </div>

        <div className="flex justify-end pt-2">
          <Button variant="outline" size="sm" onClick={onClose}>
            Close Session
          </Button>
        </div>
      </div>
    </Modal>
  );
}

// 5. Leave Approval Card
export function LeaveApprovalCard({ 
  applicant, 
  leaveType, 
  reason, 
  duration, 
  onApprove, 
  onReject 
}: { 
  applicant: string; 
  leaveType: string; 
  reason: string; 
  duration: string; 
  onApprove: () => void; 
  onReject: () => void;
}) {
  return (
    <Card className="p-4 hover:shadow-soft text-left border-border-site/70 flex flex-col justify-between h-44">
      <div className="flex items-start gap-3">
        <div className="p-2 rounded-xl bg-primary/5 border text-primary flex-shrink-0">
          <Calendar className="h-5 w-5" />
        </div>
        <div>
          <h4 className="text-xs font-black text-text-primary leading-tight">{applicant}</h4>
          <span className="text-[8.5px] uppercase font-extrabold px-1.5 py-0.5 rounded bg-warning/5 border border-warning/15 text-warning tracking-wide mt-1.5 inline-block">
            {leaveType}
          </span>
          <p className="text-[10px] text-text-secondary mt-2 leading-relaxed truncate max-w-[220px]">
            {reason}
          </p>
        </div>
      </div>

      <div className="pt-3 border-t border-border-site/55 flex justify-between items-center select-none font-bold">
        <span className="text-[9px] text-text-secondary font-mono">{duration}</span>
        <div className="flex gap-2">
          <button onClick={onReject} className="text-danger hover:underline text-[10px] cursor-pointer">
            Reject
          </button>
          <Button size="sm" onClick={onApprove} className="h-8 text-[9px] font-bold">
            Approve Request
          </Button>
        </div>
      </div>
    </Card>
  );
}

// 6. Activity Card
export function ActivityCard({ 
  title, 
  date, 
  venue, 
  hours, 
  evalType, 
  certificate,
  onClick 
}: { 
  title: string; 
  date: string; 
  venue: string; 
  hours: number; 
  evalType: string; 
  certificate: boolean;
  onClick?: () => void;
}) {
  return (
    <Card 
      onClick={onClick}
      className={cn(
        "p-4 hover:shadow-soft text-left relative overflow-hidden transition-premium border-border-site/70 cursor-pointer",
        onClick && "hover:-translate-y-0.5"
      )}
    >
      <div className="flex items-center gap-3 pb-3 border-b border-border-site/50">
        <div className="p-2 rounded-xl bg-secondary/5 text-secondary border border-secondary/10 flex-shrink-0">
          <Sparkles className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-xs font-black text-text-primary truncate tracking-tight">{title}</h3>
          <span className="text-[9px] uppercase font-bold text-text-secondary font-mono">{date} • {venue}</span>
        </div>
      </div>
      
      <div className="mt-3.5 space-y-2 text-[10.5px] font-semibold text-text-secondary">
        <div className="flex justify-between">
          <span>Activity Hours Credit:</span>
          <span className="font-bold text-text-primary font-mono">+{hours} hours</span>
        </div>
        <div className="flex justify-between">
          <span>Evaluation weightage:</span>
          <span className="font-bold text-text-primary">{evalType}</span>
        </div>
        <div className="flex justify-between items-center pt-2 border-t border-border-site/35 text-[9.5px]">
          <span>Completion certificate:</span>
          <span className={cn(
            "font-extrabold uppercase",
            certificate ? "text-success" : "text-danger"
          )}>
            {certificate ? "Available" : "Not Provided"}
          </span>
        </div>
      </div>
    </Card>
  );
}

// 7. Leaderboard Widget
export function LeaderboardWidget({ 
  standings 
}: { 
  standings: { rank: number; studentName: string; dept: string; hours: number; score: number }[] 
}) {
  return (
    <div className="overflow-x-auto w-full border rounded-xl bg-background-site/35 select-none">
      <table className="w-full text-xs text-text-primary border-collapse">
        <thead>
          <tr className="bg-background-site/70 border-b text-[9.5px] uppercase font-bold text-text-secondary text-left">
            <th className="p-3 w-12 text-center">Rank</th>
            <th className="p-3">Student Name</th>
            <th className="p-3">Department</th>
            <th className="p-3 text-right">Activity Credits</th>
            <th className="p-3 text-right">Avg Score</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {standings.map((st) => (
            <tr key={st.rank} className="hover:bg-background-site/30 font-semibold">
              <td className="p-3 text-center">
                <span className={cn(
                  "h-5 w-5 rounded-full flex items-center justify-center text-[10px] font-black mx-auto",
                  st.rank === 1 ? "bg-warning/15 text-warning border border-warning/25" :
                  st.rank === 2 ? "bg-text-secondary/15 text-text-secondary" :
                  st.rank === 3 ? "bg-primary/10 text-primary border border-primary/20" :
                  "text-text-secondary"
                )}>
                  {st.rank}
                </span>
              </td>
              <td className="p-3 font-bold text-text-primary">{st.studentName}</td>
              <td className="p-3 font-mono text-text-secondary">{st.dept}</td>
              <td className="p-3 text-right font-mono text-text-primary">+{st.hours} hrs</td>
              <td className="p-3 text-right font-mono text-secondary font-black">{st.score}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// 8. Certificate Card
export function CertificateCard({ 
  studentName, 
  activityTitle, 
  certNumber, 
  onDownload 
}: { 
  studentName: string; 
  activityTitle: string; 
  certNumber: string; 
  onDownload?: () => void;
}) {
  return (
    <Card className="p-4 hover:shadow-soft text-left border-border-site/70 relative overflow-hidden bg-background-site/30">
      <div className="absolute top-0 right-0 p-3 text-success">
        <ShieldCheck className="h-5 w-5" />
      </div>
      
      <div className="space-y-1 pb-3 border-b border-border-site/55">
        <span className="text-[9.5px] uppercase font-bold text-text-secondary">Completion Certificate</span>
        <h4 className="text-xs font-black text-text-primary leading-tight">{activityTitle}</h4>
      </div>

      <div className="mt-4 flex justify-between items-end text-[11px] font-semibold text-text-secondary select-none font-bold">
        <div>
          <span className="text-[9px] text-text-secondary block">Issued to:</span>
          <span className="text-text-primary font-bold">{studentName}</span>
          <span className="text-[9px] text-text-secondary block font-mono mt-1">Num: {certNumber}</span>
        </div>
        {onDownload && (
          <Button size="sm" onClick={onDownload} className="h-8 text-[9px] font-bold flex items-center gap-1">
            <Download className="h-3.5 w-3.5" /> PDF
          </Button>
        )}
      </div>
    </Card>
  );
}

// 9. Presentation Viewer
export function PresentationViewer({ 
  fileName, 
  externalUrl 
}: { 
  fileName: string; 
  externalUrl?: string;
}) {
  return (
    <Card className="border border-border-site/70 bg-background-site/45 relative overflow-hidden text-left">
      <div className="p-4 bg-background-site/70 border-b border-border-site flex items-center justify-between text-xs font-bold">
        <span className="text-text-primary flex items-center gap-1.5">
          <FileText className="h-4.5 w-4.5 text-text-secondary" /> {fileName}
        </span>
        {externalUrl && (
          <button 
            onClick={() => window.open(externalUrl, "_blank")}
            className="text-secondary hover:underline cursor-pointer"
          >
            View Presentation
          </button>
        )}
      </div>
      <CardContent className="h-72 flex flex-col items-center justify-center text-center gap-3 p-6 bg-surface">
        <div className="p-4.5 rounded-full bg-primary/5 text-primary border">
          <FileText className="h-10 w-10" />
        </div>
        <div>
          <h4 className="text-sm font-black text-text-primary">Slides & URL attachments</h4>
          <p className="text-[10px] text-text-secondary mt-1 max-w-sm leading-relaxed">
            Click 'View Presentation' to preview live Canva or Google Slides decks.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

// 10. Evaluation Form
export function EvaluationForm({ 
  onSubmit, 
  isSubmitting 
}: { 
  onSubmit: (score: number, comments: string) => void; 
  isSubmitting: boolean;
}) {
  const [skill, setSkill] = useState(8);
  const [knowledge, setKnowledge] = useState(8);
  const [comm, setComm] = useState(8);
  const [comments, setComments] = useState("");

  const handleSubmit = () => {
    const avg = Math.round((skill + knowledge + comm) * 3.33); // convert to ~100
    onSubmit(avg, comments);
  };

  return (
    <div className="space-y-4 text-xs text-left font-semibold">
      <div className="grid grid-cols-3 gap-3">
        <div className="space-y-1">
          <label className="text-[9px] uppercase font-bold text-text-secondary">Skills (1-10)</label>
          <input
            type="number"
            min={1}
            max={10}
            value={skill}
            onChange={(e) => setSkill(Number(e.target.value))}
            className="w-full px-2.5 py-1.5 bg-background-site border rounded-lg"
          />
        </div>
        <div className="space-y-1">
          <label className="text-[9px] uppercase font-bold text-text-secondary">Knowledge (1-10)</label>
          <input
            type="number"
            min={1}
            max={10}
            value={knowledge}
            onChange={(e) => setKnowledge(Number(e.target.value))}
            className="w-full px-2.5 py-1.5 bg-background-site border rounded-lg"
          />
        </div>
        <div className="space-y-1">
          <label className="text-[9px] uppercase font-bold text-text-secondary">Comm (1-10)</label>
          <input
            type="number"
            min={1}
            max={10}
            value={comm}
            onChange={(e) => setComm(Number(e.target.value))}
            className="w-full px-2.5 py-1.5 bg-background-site border rounded-lg"
          />
        </div>
      </div>

      <div className="space-y-1">
        <label className="text-[9px] uppercase font-bold text-text-secondary">Evaluator Comments</label>
        <textarea
          rows={2}
          value={comments}
          onChange={(e) => setComments(e.target.value)}
          placeholder="Excellent delivery..."
          className="w-full px-3 py-2 bg-background-site border rounded-xl resize-none"
        />
      </div>

      <Button size="sm" onClick={handleSubmit} isLoading={isSubmitting} className="w-full font-bold">
        Complete Scorecard
      </Button>
    </div>
  );
}

// 11. Peer Review Card
export function PeerReviewCard({ 
  studentName, 
  onReview 
}: { 
  studentName: string; 
  onReview: (score: number) => void;
}) {
  const [rating, setRating] = useState(4); // Out of 5

  return (
    <Card className="p-4 hover:shadow-soft text-left border-border-site/70 flex justify-between items-center gap-4">
      <div>
        <h4 className="text-xs font-black text-text-primary leading-tight">{studentName}</h4>
        <span className="text-[9px] text-text-secondary">Classmate presentation feedback</span>
      </div>
      <div className="flex items-center gap-3">
        <select
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          className="px-2 py-1 bg-background-site border rounded-lg font-mono text-xs font-bold"
        >
          <option value={5}>5 stars</option>
          <option value={4}>4 stars</option>
          <option value={3}>3 stars</option>
        </select>
        <Button size="sm" onClick={() => onReview(rating * 20)} className="h-8 text-[9px] font-bold">
          Submit Review
        </Button>
      </div>
    </Card>
  );
}

// 12. Progress Chart
export function ProgressChart({ 
  data 
}: { 
  data: { label: string; value: number }[] 
}) {
  const maxValue = Math.max(...data.map(d => d.value), 1);

  return (
    <div className="space-y-3 text-left">
      <span className="text-[10px] uppercase font-bold text-text-secondary block">Attendance Progression</span>
      <div className="flex items-end justify-between gap-2 h-28 pt-4 select-none">
        {data.map((item, idx) => {
          const heightPct = (item.value / maxValue) * 100;
          return (
            <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
              <div 
                className="w-full bg-primary rounded-t-lg transition-premium hover:bg-secondary cursor-pointer"
                style={{ height: `${heightPct}%` }}
              />
              <span className="text-[9px] font-bold text-text-secondary font-mono truncate max-w-[40px]">
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
