"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, Search } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { AttendanceTable } from "@/components/dashboard/attendance-widgets";

export default function BulkAttendancePage() {
  const router = useRouter();
  const { toast } = useToast();

  const [students, setStudents] = useState([
    { id: "std_1", name: "Rahul Sharma", rollNumber: "ADM2026001" },
    { id: "std_2", name: "Priya Patel", rollNumber: "ADM2026002" },
    { id: "std_3", name: "Amit Singh", rollNumber: "ADM2026003" },
  ]);

  const [attendance, setAttendance] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    // default all to PRESENT
    const def: Record<string, string> = {};
    students.forEach(s => {
      def[s.id] = "PRESENT";
    });
    setAttendance(def);
    setIsLoading(false);
  }, [students]);

  const handleStatusChange = (studentId: string, status: string) => {
    setAttendance(prev => ({ ...prev, [studentId]: status }));
  };

  const handleSelectAllPresent = () => {
    const updated: Record<string, string> = {};
    students.forEach(s => {
      updated[s.id] = "PRESENT";
    });
    setAttendance(updated);
    toast({ title: "Marked All Present", description: "Successfully updated all entries to PRESENT.", variant: "info" });
  };

  const handleSaveBulk = async () => {
    setIsSaving(true);
    try {
      const records = Object.entries(attendance).map(([studentId, status]) => ({ studentId, status }));
      const res = await fetch("/api/attendance/bulk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ records }),
      });
      const data = await res.json();
      if (data.success) {
        toast({ title: "Attendance Saved", description: `Updated status rolls for ${data.markedCount} students.`, variant: "success" });
      }
    } catch (e) {
      toast({ title: "Error", description: "Failed to post bulk attendance.", variant: "danger" });
    } finally {
      setIsSaving(false);
    }
  };

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) || 
    s.rollNumber.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 text-left select-none max-w-4xl mx-auto">
      
      {/* HEADER CONTROL BAR */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-border-site/60 pb-5">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push("/attendance-activities/dashboard")}
            className="p-2 rounded-xl border hover:bg-background-site text-text-secondary hover:text-text-primary cursor-pointer transition-premium"
          >
            <ArrowLeft className="h-4.5 w-4.5" />
          </button>
          <div>
            <h1 className="text-xl font-black tracking-tight text-text-primary">
              Bulk Roll Marking
            </h1>
            <p className="text-xs text-text-secondary">
              Update class presence status lists, apply overrides, and save.
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={handleSelectAllPresent} className="text-xs font-bold">
            Select All Present
          </Button>
          <Button size="sm" onClick={handleSaveBulk} isLoading={isSaving} className="flex items-center gap-1.5 text-xs font-bold">
            <Save className="h-4 w-4" /> Save Attendance
          </Button>
        </div>
      </div>

      <div className="flex bg-background-site border border-border-site rounded-xl p-1 text-xs font-bold max-w-md relative items-center mb-4">
        <Search className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-text-secondary" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search student or admission number..."
          className="w-full pl-10 pr-4 py-2.5 text-xs bg-background-site border-none focus:outline-none focus:ring-0"
        />
      </div>

      {isLoading ? (
        <div className="h-32 w-full bg-surface border rounded-xl shimmer" />
      ) : (
        <AttendanceTable
          students={filteredStudents}
          attendance={attendance}
          onChange={handleStatusChange}
        />
      )}

    </div>
  );
}
