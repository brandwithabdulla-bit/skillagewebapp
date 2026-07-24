"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Users, UserCheck, GraduationCap, Clock, Award, Calendar, 
  BookOpen, Library, Building, Sparkles, BookCopy, FileText, Plus
} from "lucide-react";
import Link from "next/link";
import { useToast } from "@/components/ui/toast";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { SummaryCard, LoadingSkeleton } from "@/components/dashboard/widgets";
import { ChartContainer, SVGBarChart, SVGDonutChart } from "@/components/dashboard/charts";
import { Button } from "@/components/ui/button";

export default function AcademicDashboardPage() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetch("/api/academic");
        const json = await res.json();
        if (json.success) {
          setData(json.data);
        }
      } catch (err) {
        toast({ title: "Fetch Failure", description: "Failed to connect to Academic APIs.", variant: "danger" });
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, [toast]);

  const triggerAction = (label: string) => {
    toast({
      title: `${label} Action`,
      description: "Quick Action will execute standard router transitions in real deployment.",
      variant: "info",
    });
  };

  if (isLoading || !data) {
    return (
      <div className="space-y-6">
        <div className="h-10 w-1/4 rounded bg-border-site/60 shimmer" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[1, 2, 3, 4].map(i => <LoadingSkeleton key={i} />)}
        </div>
      </div>
    );
  }

  const stats = [
    { label: "Academic Session", value: data.currentAcademicYear, trend: "Active", isPositive: true, comparison: "Current session", icon: Library, key: "session" },
    { label: "Departments", value: `${data.departmentsCount} faculties`, trend: "Allocated", isPositive: true, comparison: "Campus branches", icon: Building, key: "depts" },
    { label: "Degree Programs", value: `${data.programsCount} paths`, trend: "Registered", isPositive: true, comparison: "BCA, B.Tech, MBA", icon: GraduationCap, key: "programs" },
    { label: "Active Courses", value: `${data.coursesCount} courses`, trend: "Allocated", isPositive: true, comparison: "Under syllabus", icon: BookCopy, key: "courses" },
    { label: "Active Subjects", value: `${data.subjectsCount} subjects`, trend: "Theory & Labs", isPositive: true, comparison: "Assigned", icon: BookOpen, key: "subjects" },
    { label: "Faculty Allocated", value: `${data.facultyAssigned} staff`, trend: "Active duties", isPositive: true, comparison: "On campus", icon: Users, key: "faculty" },
    { label: "Students Enrolled", value: `${data.studentsEnrolled} students`, trend: "+4.5%", isPositive: true, comparison: "Total headcount", icon: UserCheck, key: "students" },
    { label: "Today's Lectures", value: `${data.todayClassesCount} slots`, trend: "Ongoing", isPositive: true, comparison: "Timetable schedules", icon: Clock, key: "lectures" },
  ];

  return (
    <div className="space-y-8 select-none text-left">
      
      {/* HEADER WITH SHORTCUTS */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-border-site/60 pb-6">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-text-primary">
            Academic Operations Central
          </h1>
          <p className="text-xs text-text-secondary mt-1">
            Map configurations, academic calendars, degree curriculums, and timetable conflicts.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/academic/timetable">
            <Button size="sm" className="flex items-center gap-1.5 font-bold text-xs">
              <Clock className="h-4.5 w-4.5" /> Timetable Planner
            </Button>
          </Link>
          <Link href="/academic/years">
            <Button size="sm" variant="outline" className="flex items-center gap-1.5 font-bold text-xs">
              Academic Session Setup
            </Button>
          </Link>
        </div>
      </div>

      {/* METRICS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((item, idx) => (
          <motion.div
            key={item.key}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
          >
            <SummaryCard
              label={item.label}
              value={item.value}
              trend={item.trend}
              isPositive={item.isPositive}
              comparison={item.comparison}
              icon={item.icon}
            />
          </motion.div>
        ))}
      </div>

      {/* CHARTS GRAPH */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <div className="lg:col-span-2">
          <ChartContainer
            title="Course Allocations Split"
            description="Active syllabus course counts configured across departments."
          >
            <SVGBarChart data={data.courseDistribution} dataKey="count" />
          </ChartContainer>
        </div>

        <div>
          <ChartContainer
            title="Syllabus Credits Split"
            description="Student headcount enrolled across semesters configuration."
          >
            <SVGDonutChart data={data.semesterDistribution} />
          </ChartContainer>
        </div>

      </div>

      {/* QUICK OPERATIONS DESK */}
      <div className="grid grid-cols-1 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-extrabold uppercase tracking-wider text-text-secondary">
              Academic ERP Configurations Desk
            </CardTitle>
          </CardHeader>
          <CardContent className="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-3">
            {[
              { label: "Configure Grading", icon: Award, href: "/academic/grades" },
              { label: "Onboard Programs", icon: GraduationCap, href: "/academic/programs" },
              { label: "Map Subjects", icon: BookOpen, href: "/academic/subjects" },
              { label: "Classrooms Config", icon: Building, href: "/academic/classrooms" },
              { label: "Curriculum Syllabus", icon: FileText, href: "/academic/curriculum" },
            ].map((act) => {
              const Icon = act.icon;
              return (
                <Link key={act.label} href={act.href}>
                  <button className="w-full p-4 bg-background-site/45 border border-border-site/60 rounded-xl text-center flex flex-col items-center justify-center gap-2 cursor-pointer transition-premium group hover:bg-background-site hover:-translate-y-0.5">
                    <div className="p-2 rounded-xl bg-surface border border-border-site/80 text-text-secondary group-hover:bg-primary group-hover:text-white transition-premium">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <span className="text-[10px] font-bold text-text-primary group-hover:text-primary dark:group-hover:text-white">
                      {act.label}
                    </span>
                  </button>
                </Link>
              );
            })}
          </CardContent>
        </Card>
      </div>

    </div>
  );
}
