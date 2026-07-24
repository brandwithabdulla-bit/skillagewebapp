"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Search } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { CourseCard } from "@/components/dashboard/academic-widgets";

interface Course {
  id: string;
  name: string;
  code: string;
  department: string;
  program: string;
  credits: number;
  semester: number;
  status: string;
  description?: string;
}

export default function AcademicCoursesPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [courses, setCourses] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function loadCourses() {
      try {
        const res = await fetch("/api/courses");
        const json = await res.json();
        if (json.success) setCourses(json.courses);
      } catch (err) {
        toast({ title: "Fetch Failure", description: "Failed to load courses.", variant: "danger" });
      } finally {
        setIsLoading(false);
      }
    }
    loadCourses();
  }, [toast]);

  const filteredCourses = courses.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) || 
    c.code.toLowerCase().includes(search.toLowerCase())
  );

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
              Courses Management
            </h1>
            <p className="text-xs text-text-secondary">
              Map and schedule courses, manage semester credits guidelines.
            </p>
          </div>
        </div>
      </div>

      <div className="flex bg-background-site border border-border-site rounded-xl p-1 text-xs font-bold max-w-md relative items-center mb-4">
        <Search className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-text-secondary" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search courses..."
          className="w-full pl-10 pr-4 py-2.5 text-xs bg-background-site border-none focus:outline-none focus:ring-0"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {isLoading ? (
          <div className="h-32 w-full bg-surface border rounded-xl shimmer col-span-2" />
        ) : filteredCourses.map((c) => (
          <CourseCard
            key={c.id}
            name={c.name}
            code={c.code}
            program={c.program}
            credits={c.credits}
            semester={c.semester}
            objectives="Learn core engineering concepts, computational problem solving limits and calculations."
          />
        ))}
      </div>
    </div>
  );
}
