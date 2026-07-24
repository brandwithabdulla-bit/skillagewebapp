"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Clock, ShieldAlert } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Modal } from "@/components/ui/modal";
import { 
  FacultySelector, SubjectSelector, RoomSelector, ConflictWarningDialog 
} from "@/components/dashboard/academic-widgets";

interface TimetableSlot {
  id: string;
  facultyId: string;
  facultyName: string;
  subjectCode: string;
  classroom: string;
  section: string;
  dayOfWeek: number;
  timeSlot: string;
  type: string;
}

export default function TimetableGridPlannerPage() {
  const router = useRouter();
  const { toast } = useToast();

  const [slots, setSlots] = useState<TimetableSlot[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // New slot inputs
  const [showAddModal, setShowAddModal] = useState(false);
  const [facultyId, setFacultyId] = useState("fac_2");
  const [subjectCode, setSubjectCode] = useState("CS101");
  const [classroom, setClassroom] = useState("Room 4A");
  const [dayOfWeek, setDayOfWeek] = useState(1);
  const [timeSlot, setTimeSlot] = useState("09:00 AM - 10:00 AM");

  const [conflictWarning, setConflictWarning] = useState<any>(null);
  const [showConflictDialog, setShowConflictDialog] = useState(false);
  const [isValidating, setIsValidating] = useState(false);

  const fetchTimetable = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/timetable");
      const json = await res.json();
      if (json.success) setSlots(json.timetable);
    } catch (err) {
      toast({ title: "Fetch Failure", description: "Failed to load schedules.", variant: "danger" });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTimetable();
  }, []);

  const handleVerifyConflict = async () => {
    setIsValidating(true);
    try {
      const res = await fetch("/api/timetable", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ facultyId, classroom, dayOfWeek, timeSlot }),
      });
      const data = await res.json();
      if (data.success) {
        toast({ title: "Verified Clean", description: "No conflict detected. Slot is open for booking.", variant: "success" });
        setConflictWarning(null);
        setShowAddModal(false);
      } else {
        setConflictWarning(data.conflict);
        setShowConflictDialog(true);
      }
    } catch (err) {
      toast({ title: "Validation Failed", description: "Internal validation API call failed.", variant: "danger" });
    } finally {
      setIsValidating(false);
    }
  };

  const days = ["", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

  return (
    <div className="space-y-6 text-left select-none max-w-4xl mx-auto">
      
      {/* HEADER BAR */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-border-site/60 pb-5">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push("/academic/dashboard")}
            className="p-2 rounded-xl border hover:bg-background-site text-text-secondary hover:text-text-primary cursor-pointer transition-premium"
          >
            <ArrowLeft className="h-4.5 w-4.5" />
          </button>
          <div>
            <h1 className="text-xl font-black tracking-tight text-text-primary">
              Timetable Planner
            </h1>
            <p className="text-xs text-text-secondary">
              Review weekly lecture slot calendars and trigger automated conflict validation.
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <Button size="sm" onClick={() => setShowAddModal(true)} className="flex items-center gap-1.5 font-bold text-xs">
            Test Conflict Detector
          </Button>
        </div>
      </div>

      {/* SCHEDULE WEEK GRID CARD */}
      <Card className="p-6">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-text-secondary mb-4 flex items-center gap-2">
          <Clock className="h-4.5 w-4.5 text-secondary" /> Active Weekly Schedules
        </h3>
        
        <div className="overflow-x-auto w-full">
          <table className="w-full text-xs text-text-primary border-collapse">
            <thead>
              <tr className="border-b text-[10px] uppercase font-bold text-text-secondary text-left pb-2">
                <th className="pb-2 w-28">Day</th>
                <th className="pb-2">Time Slot</th>
                <th className="pb-2">Classroom</th>
                <th className="pb-2">Section</th>
                <th className="pb-2">Assigned Instructor</th>
                <th className="pb-2 text-right">Lecture Type</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {isLoading ? (
                <tr>
                  <td colSpan={6} className="py-4 text-center shimmer rounded h-10 bg-border-site/10">Loading entries...</td>
                </tr>
              ) : slots.map((s) => (
                <tr key={s.id} className="hover:bg-background-site/45">
                  <td className="py-3.5 font-black text-text-primary">{days[s.dayOfWeek]}</td>
                  <td className="py-3.5 font-medium">{s.timeSlot}</td>
                  <td className="py-3.5 font-semibold text-text-secondary">{s.classroom}</td>
                  <td className="py-3.5">{s.section}</td>
                  <td className="py-3.5 font-bold text-primary">{s.facultyName}</td>
                  <td className="py-3.5 text-right">
                    <span className="px-2 py-0.5 rounded text-[8px] font-extrabold uppercase bg-primary/5 text-primary border border-primary/10">
                      {s.type}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* DRAG-AND-DROP MOCKUP ALERT PANEL */}
      <div className="p-4 bg-background-site/70 border border-border-site/70 rounded-xl space-y-2 select-none">
        <h4 className="text-xs font-extrabold uppercase tracking-wider text-text-secondary">Drag & Drop visual interface</h4>
        <p className="text-[10px] text-text-secondary leading-relaxed">
          Hover over cells to drag subjects into target timetable grid blocks. Conflict warnings trigger dynamically.
        </p>
      </div>

      {/* ADD / CONFLICT TESTER MODAL */}
      <Modal
        isOpen={showAddModal}
        onClose={() => {
          setShowAddModal(false);
          setConflictWarning(null);
        }}
        title="Check Timetable Slot Conflict"
        size="md"
      >
        <div className="space-y-4 text-xs text-left font-semibold">
          
          <FacultySelector selectedId={facultyId} onChange={setFacultyId} />
          
          <SubjectSelector selectedCode={subjectCode} onChange={setSubjectCode} />

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-text-secondary">Day of Week</label>
              <select
                value={dayOfWeek}
                onChange={(e) => setDayOfWeek(Number(e.target.value))}
                className="w-full px-3 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none text-xs font-semibold text-text-primary"
              >
                <option value={1}>Monday</option>
                <option value={2}>Tuesday</option>
                <option value={3}>Wednesday</option>
              </select>
            </div>
            
            <RoomSelector selectedRoom={classroom} onChange={setClassroom} />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold text-text-secondary">Time Slot</label>
            <select
              value={timeSlot}
              onChange={(e) => setTimeSlot(e.target.value)}
              className="w-full px-3 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none text-xs font-semibold text-text-primary"
            >
              <option value="09:00 AM - 10:00 AM">09:00 AM - 10:00 AM (Mon Conflict Zone)</option>
              <option value="11:00 AM - 12:00 PM">11:00 AM - 12:00 PM</option>
              <option value="02:00 PM - 03:00 PM">02:00 PM - 03:00 PM</option>
            </select>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setShowAddModal(false);
                setConflictWarning(null);
              }}
            >
              Cancel
            </Button>
            <Button size="sm" onClick={handleVerifyConflict} isLoading={isValidating}>
              Verify Allocation
            </Button>
          </div>
        </div>
      </Modal>

      {/* REUSABLE CONFLICT WARNING DIALOG */}
      {conflictWarning && (
        <ConflictWarningDialog
          isOpen={showConflictDialog}
          onClose={() => setShowConflictDialog(false)}
          type={conflictWarning.type}
          message={conflictWarning.message}
        />
      )}

    </div>
  );
}
