"use client";

import React, { useState } from "react";
import { 
  Building, BookCopy, BookOpen, Clock, Users, Calendar, AlertTriangle, 
  MapPin, User, Check, ArrowRight, Star
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Modal } from "@/components/ui/modal";

// 1. Academic KPI Card
export function AcademicKPICard({ 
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
  color?: "primary" | "secondary" | "success" | "warning";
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
          "bg-warning/5 text-warning border-warning/10"
        )}>
          <Icon className="h-5.5 w-5.5" />
        </div>
      </CardContent>
    </Card>
  );
}

// 2. Department Card
export function DepartmentCard({ 
  name, 
  code, 
  hod, 
  facultyCount, 
  studentCount, 
  color, 
  onClick 
}: { 
  name: string; 
  code: string; 
  hod: string; 
  facultyCount: number; 
  studentCount: number; 
  color: string; 
  onClick?: () => void;
}) {
  return (
    <Card 
      onClick={onClick}
      className={cn(
        "p-5 hover:shadow-soft text-left relative overflow-hidden transition-premium border-border-site/70 cursor-pointer",
        onClick && "hover:-translate-y-0.5"
      )}
    >
      <div className="absolute top-0 left-0 w-2.5 h-full" style={{ backgroundColor: color }} />
      <div className="flex items-center gap-3 pb-3 border-b border-border-site/50">
        <div className="p-2.5 rounded-xl bg-background-site border text-text-secondary">
          <Building className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-sm font-black text-text-primary tracking-tight">{name}</h3>
          <span className="text-[9.5px] uppercase font-bold text-text-secondary font-mono">{code} Department</span>
        </div>
      </div>
      
      <div className="mt-4 space-y-2 text-[11px] font-semibold text-text-secondary">
        <div className="flex justify-between">
          <span>Head of Dept (HOD):</span>
          <span className="font-bold text-text-primary">{hod}</span>
        </div>
        <div className="flex justify-between">
          <span>Faculty Staff:</span>
          <span className="font-bold text-text-primary">{facultyCount} members</span>
        </div>
        <div className="flex justify-between">
          <span>Enrolled Students:</span>
          <span className="font-bold text-text-primary">{studentCount} active</span>
        </div>
      </div>
    </Card>
  );
}

// 3. Course Card
export function CourseCard({ 
  name, 
  code, 
  program, 
  credits, 
  semester, 
  objectives 
}: { 
  name: string; 
  code: string; 
  program: string; 
  credits: number; 
  semester: number; 
  objectives?: string;
}) {
  return (
    <Card className="p-5 hover:shadow-soft text-left border-border-site/70 transition-premium hover:-translate-y-0.5">
      <div className="flex items-center gap-3 pb-3 border-b border-border-site/50">
        <div className="p-2.5 rounded-xl bg-secondary/5 text-secondary border border-secondary/10">
          <BookCopy className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-sm font-black text-text-primary tracking-tight">{name}</h3>
          <span className="text-[9.5px] uppercase font-bold text-text-secondary font-mono">{code} • {program}</span>
        </div>
      </div>
      
      <div className="mt-4 space-y-2 text-[11px] font-semibold text-text-secondary">
        <div className="flex justify-between">
          <span>Semester:</span>
          <span className="font-bold text-text-primary">Term {semester}</span>
        </div>
        <div className="flex justify-between">
          <span>Course Credits:</span>
          <span className="font-bold text-secondary">{credits} Credits</span>
        </div>
        {objectives && (
          <div className="pt-2 border-t border-border-site/35 text-[10.5px]">
            <span className="text-[9px] uppercase font-bold text-text-secondary block mb-1">Objectives:</span>
            <p className="text-text-primary leading-relaxed font-medium truncate">{objectives}</p>
          </div>
        )}
      </div>
    </Card>
  );
}

// 4. Subject Card
export function SubjectCard({ 
  name, 
  code, 
  credits, 
  weeklyHours, 
  type, 
  faculty 
}: { 
  name: string; 
  code: string; 
  credits: number; 
  weeklyHours: number; 
  type: string; 
  faculty?: string;
}) {
  return (
    <Card className="p-4 hover:shadow-soft text-left border-border-site/70 transition-premium hover:-translate-y-0.5">
      <div className="flex items-center gap-3 pb-3 border-b border-border-site/50">
        <div className="p-2 rounded-xl bg-primary/5 text-primary border border-primary/10">
          <BookOpen className="h-4.5 w-4.5" />
        </div>
        <div>
          <h4 className="text-xs font-black text-text-primary leading-tight">{name}</h4>
          <span className="text-[9px] text-text-secondary font-mono">{code} • {type}</span>
        </div>
      </div>
      
      <div className="mt-3.5 space-y-1.5 text-[11px] font-semibold text-text-secondary">
        <div className="flex justify-between">
          <span>Credits:</span>
          <span className="font-bold text-text-primary">{credits} cr</span>
        </div>
        <div className="flex justify-between">
          <span>Weekly Load:</span>
          <span className="font-bold text-text-primary">{weeklyHours} hours</span>
        </div>
        {faculty && (
          <div className="flex justify-between pt-1 border-t border-border-site/35">
            <span>Faculty Assigned:</span>
            <span className="font-bold text-secondary">{faculty}</span>
          </div>
        )}
      </div>
    </Card>
  );
}

// 5. Semester Timeline
export function SemesterTimeline({ 
  semesters 
}: { 
  semesters: { number: number; start: string; end: string; status: string; credits: number }[] 
}) {
  return (
    <div className="relative pl-6 space-y-6 text-left select-none">
      <div className="absolute left-[9px] top-1.5 bottom-1.5 w-px bg-border-site/75" />
      
      {semesters.map((sem, idx) => (
        <div key={idx} className="relative">
          <div className={cn(
            "absolute -left-[22px] top-1 h-3.5 w-3.5 rounded-full border-2 border-surface bg-background-site",
            sem.status === "ACTIVE" ? "bg-success border-success" : "bg-text-secondary"
          )} />
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black text-text-primary">Semester {sem.number}</span>
              <span className={cn(
                "px-2 py-0.5 rounded text-[8.5px] font-extrabold uppercase border leading-none",
                sem.status === "ACTIVE" ? "bg-success/5 border-success/15 text-success" : "bg-text-secondary/5 border-border-site text-text-secondary"
              )}>
                {sem.status}
              </span>
            </div>
            <p className="text-[10px] text-text-secondary mt-1">
              Duration: <span className="font-bold text-text-primary">{sem.start}</span> to <span className="font-bold text-text-primary">{sem.end}</span> • Total Credits Limit: <span className="font-bold text-secondary">{sem.credits} credits</span>
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

// 6. Faculty Selector
export function FacultySelector({ 
  selectedId, 
  onChange 
}: { 
  selectedId: string; 
  onChange: (id: string) => void;
}) {
  const mockFaculty = [
    { id: "fac_1", name: "Prof. Rajesh Kumar", dept: "Mathematics" },
    { id: "fac_2", name: "Dr. Ananya Sen", dept: "Computer Science" },
    { id: "fac_3", name: "Ms. Shalini Gupta", dept: "Physics" },
  ];

  return (
    <div className="space-y-1">
      <label className="text-[10px] uppercase font-bold text-text-secondary">Select Faculty Member</label>
      <select
        value={selectedId}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none focus:ring-2 focus:ring-accent text-xs font-semibold text-text-primary"
      >
        {mockFaculty.map((f) => (
          <option key={f.id} value={f.id}>{f.name} ({f.dept})</option>
        ))}
      </select>
    </div>
  );
}

// 7. Subject Selector
export function SubjectSelector({ 
  selectedCode, 
  onChange 
}: { 
  selectedCode: string; 
  onChange: (code: string) => void;
}) {
  const mockSubjects = [
    { code: "CS101", name: "Programming in C" },
    { code: "MA102", name: "Applied Mathematics" },
    { code: "PH102L", name: "Physics Lab" },
  ];

  return (
    <div className="space-y-1">
      <label className="text-[10px] uppercase font-bold text-text-secondary">Select Subject</label>
      <select
        value={selectedCode}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none focus:ring-2 focus:ring-accent text-xs font-semibold text-text-primary"
      >
        {mockSubjects.map((s) => (
          <option key={s.code} value={s.code}>{s.code} - {s.name}</option>
        ))}
      </select>
    </div>
  );
}

// 8. Room Selector
export function RoomSelector({ 
  selectedRoom, 
  onChange 
}: { 
  selectedRoom: string; 
  onChange: (room: string) => void;
}) {
  const mockRooms = ["Room 4A", "CS Lab 2", "Seminar Hall 1"];

  return (
    <div className="space-y-1">
      <label className="text-[10px] uppercase font-bold text-text-secondary">Select Classroom / Lab</label>
      <select
        value={selectedRoom}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none focus:ring-2 focus:ring-accent text-xs font-semibold text-text-primary"
      >
        {mockRooms.map((r) => (
          <option key={r} value={r}>{r}</option>
        ))}
      </select>
    </div>
  );
}

// 9. Conflict Warning Dialog
export function ConflictWarningDialog({ 
  isOpen, 
  onClose, 
  type, 
  message 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  type: string; 
  message: string;
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Allocation Collision Warning"
      size="sm"
    >
      <div className="space-y-4 text-xs text-left font-semibold">
        <div className="p-3 bg-danger/10 border border-danger/25 text-danger rounded-xl flex items-start gap-2.5">
          <AlertTriangle className="h-5 w-5 flex-shrink-0 mt-0.5" />
          <div>
            <div className="text-[10px] uppercase font-extrabold tracking-wider text-danger">Conflict Type: {type}</div>
            <p className="text-[10.5px] mt-0.5 leading-relaxed text-danger/90">
              {message}
            </p>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <Button variant="outline" size="sm" onClick={onClose}>
            Acknowledge & Close
          </Button>
        </div>
      </div>
    </Modal>
  );
}
