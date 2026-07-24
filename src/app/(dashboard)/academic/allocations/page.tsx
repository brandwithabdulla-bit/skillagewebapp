"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Library, Search } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { Card } from "@/components/ui/card";

interface Allocation {
  id: string;
  facultyName: string;
  subjectCode: string;
  semester: string;
  batchName: string;
  section: string;
  weeklyHours: number;
  maxWeeklyHours: number;
  loadPct: number;
}

export default function CourseAllocationsPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [allocations, setAllocations] = useState<Allocation[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadAllocations() {
      try {
        const res = await fetch("/api/course-allocation");
        const json = await res.json();
        if (json.success) setAllocations(json.allocations);
      } catch (err) {
        toast({ title: "Fetch Failure", description: "Failed to load allocations.", variant: "danger" });
      } finally {
        setIsLoading(false);
      }
    }
    loadAllocations();
  }, [toast]);

  return (
    <div className="space-y-6 text-left select-none max-w-4xl mx-auto">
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
              Course Allocation
            </h1>
            <p className="text-xs text-text-secondary">
              Review allocations of teaching hours, workloads, and section teachers.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {isLoading ? (
          <div className="h-32 w-full bg-surface border rounded-xl shimmer col-span-2" />
        ) : allocations.map((al) => (
          <Card key={al.id} className="p-4 hover:shadow-soft text-left">
            <div className="flex items-center gap-3 pb-3 border-b border-border-site/55">
              <div className="p-2.5 rounded-xl bg-primary/5 text-primary border border-primary/10">
                <Library className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-black text-text-primary">{al.facultyName}</h3>
                <span className="text-[10px] text-text-secondary font-mono">Assigned load: {al.loadPct}%</span>
              </div>
            </div>
            
            <div className="mt-4 space-y-2 text-[11px] font-semibold text-text-secondary">
              <div className="flex justify-between">
                <span>Subject Allocated:</span>
                <span className="font-bold text-text-primary">{al.subjectCode}</span>
              </div>
              <div className="flex justify-between">
                <span>Section / Cohort:</span>
                <span className="font-bold text-text-primary">{al.section} ({al.batchName})</span>
              </div>
              <div className="flex justify-between">
                <span>Weekly Hours:</span>
                <span className="font-bold text-text-primary font-mono">{al.weeklyHours} / {al.maxWeeklyHours} hrs</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
