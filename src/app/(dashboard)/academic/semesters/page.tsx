"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Search } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { SemesterTimeline } from "@/components/dashboard/academic-widgets";

interface Semester {
  id: string;
  programName: string;
  semesterNumber: number;
  startDate: string;
  endDate: string;
  status: string;
  creditsCount: number;
}

export default function AcademicSemestersPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [semesters, setSemesters] = useState<Semester[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function loadSemesters() {
      try {
        const res = await fetch("/api/semesters");
        const json = await res.json();
        if (json.success) setSemesters(json.semesters);
      } catch (err) {
        toast({ title: "Fetch Failure", description: "Failed to load semesters.", variant: "danger" });
      } finally {
        setIsLoading(false);
      }
    }
    loadSemesters();
  }, [toast]);

  const filteredSems = semesters.filter(s => 
    s.programName.toLowerCase().includes(search.toLowerCase())
  );

  // Map to semester timeline expected formats
  const timelineData = filteredSems.map(s => ({
    number: s.semesterNumber,
    start: s.startDate,
    end: s.endDate,
    status: s.status,
    credits: s.creditsCount
  }));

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
              Semesters Calendar
            </h1>
            <p className="text-xs text-text-secondary">
              Set active study terms, credit weights, and timeline goals.
            </p>
          </div>
        </div>
      </div>

      <div className="flex bg-background-site border border-border-site rounded-xl p-1 text-xs font-bold max-w-md relative items-center mb-4">
        <Search className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-text-secondary" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search semester program name..."
          className="w-full pl-10 pr-4 py-2.5 text-xs bg-background-site border-none focus:outline-none focus:ring-0"
        />
      </div>

      <Card className="p-6">
        <CardHeader className="pb-4 border-0 mb-0 px-0">
          <CardTitle className="text-xs font-extrabold uppercase tracking-wider text-text-secondary">
            Semester Chronological Milestones
          </CardTitle>
        </CardHeader>
        <CardContent className="px-0 pt-4">
          {isLoading ? (
            <div className="h-32 w-full bg-surface border rounded-xl shimmer" />
          ) : timelineData.length > 0 ? (
            <SemesterTimeline semesters={timelineData} />
          ) : (
            <div className="text-center py-6 text-text-secondary font-semibold">No semesters matching search filters.</div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
