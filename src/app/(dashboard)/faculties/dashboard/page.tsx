"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Users, UserCheck, UserPlus, GraduationCap, Clock, Award, 
  Calendar, CreditCard, Cake, Video, Radio, FileText, Upload, Plus
} from "lucide-react";
import Link from "next/link";
import { useToast } from "@/components/ui/toast";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { SummaryCard, LoadingSkeleton } from "@/components/dashboard/widgets";
import { ChartContainer, SVGBarChart, SVGDonutChart } from "@/components/dashboard/charts";
import { Button } from "@/components/ui/button";

export default function FacultyDashboardPage() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(true);

  // Stats mock data
  const stats = [
    { label: "Total Faculty", value: "248", trend: "+3.2%", isPositive: true, comparison: "vs last term", icon: Users, key: "total" },
    { label: "Active Faculty", value: "242", trend: "+2.5%", isPositive: true, comparison: "on campus", icon: UserCheck, key: "active" },
    { label: "Teaching Staff", value: "185", trend: "+1.2%", isPositive: true, comparison: "academic crew", icon: GraduationCap, key: "teaching" },
    { label: "Non-Teaching Staff", value: "63", trend: "+8.4%", isPositive: true, comparison: "support crew", icon: Users, key: "support" },
    { label: "Today's Attendance", value: "98.2%", trend: "1.2% late", isPositive: true, comparison: "average presence", icon: Calendar, key: "attendance" },
    { label: "Classes Today", value: "42 sessions", trend: "Scheduled", isPositive: true, comparison: "in timetables", icon: Clock, key: "classes" },
    { label: "Leave Requests", value: "3 pending", trend: "Awaiting approval", isPositive: false, comparison: "leave portal", icon: FileText, key: "leaves" },
    { label: "Avg Performance Score", value: "4.85 / 5.0", trend: "+1.5%", isPositive: true, comparison: "student feedback", icon: Award, key: "performance" },
  ];

  // Visual distribution datasets
  const departmentDistribution = [
    { dept: "Computer Sci", count: 48 },
    { dept: "Mathematics", count: 32 },
    { dept: "Physics", count: 28 },
    { dept: "Chemistry", count: 24 },
    { dept: "Humanities", count: 18 },
  ];

  const workloadDistribution = [
    { dept: "Computer Sci", hours: 22 },
    { dept: "Mathematics", hours: 26 },
    { dept: "Physics", hours: 18 },
    { dept: "Chemistry", hours: 20 },
    { dept: "Humanities", hours: 15 },
  ];

  const subjectDistribution = [
    { label: "Core Lectures", value: 120 },
    { label: "Lab Sessions", value: 65 },
    { label: "Research/Projects", value: 30 },
  ];

  const birthdayList = [
    { name: "Dr. Ananya Sen", dept: "Computer Science", photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=256&auto=format&fit=crop" },
    { name: "Prof. Rajesh Kumar", dept: "Mathematics", photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&auto=format&fit=crop" },
  ];

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const triggerActionMessage = (title: string) => {
    toast({
      title,
      description: "Quick Action will execute standard router transitions in real deployment.",
      variant: "info",
    });
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-10 w-1/4 rounded bg-border-site/60 shimmer" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[1, 2, 3, 4].map(i => <LoadingSkeleton key={i} />)}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 select-none">
      
      {/* HEADER WITH REGISTRATION SHORTCUTS */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-border-site/60 pb-6 text-left">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-text-primary">
            Faculty Directory Central
          </h1>
          <p className="text-xs text-text-secondary mt-1">
            Real-time teaching workload metrics, department ratios, and performance rankings.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/faculties/registration">
            <Button size="sm" className="flex items-center gap-1.5 font-bold text-xs">
              <UserPlus className="h-4.5 w-4.5" /> Staff Registration
            </Button>
          </Link>
          <Link href="/faculties">
            <Button size="sm" variant="outline" className="flex items-center gap-1.5 font-bold text-xs">
              All Faculty Directory
            </Button>
          </Link>
        </div>
      </div>

      {/* METRIC CARD DECKS */}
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

      {/* CHARTS CONTAINER GRIDS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Department counts bars */}
        <div className="lg:col-span-2">
          <ChartContainer
            title="Department Allocation Distribution"
            description="Faculty headcount distribution by specific campus departments."
          >
            <SVGBarChart data={departmentDistribution} dataKey="count" />
          </ChartContainer>
        </div>

        {/* Subject distribution donuts */}
        <div>
          <ChartContainer
            title="Teaching Duty Ratios"
            description="Overall split of core lectures, lab orchestrations, and research activities."
          >
            <SVGDonutChart data={subjectDistribution} />
          </ChartContainer>
        </div>

        {/* Workload lecture hours bars */}
        <div className="lg:col-span-2">
          <ChartContainer
            title="Faculty Weekly Workloads"
            description="Average scheduled teaching hours per week across branches."
          >
            <SVGBarChart data={workloadDistribution} dataKey="hours" />
          </ChartContainer>
        </div>

        {/* Birthday alert cards */}
        <Card className="text-left">
          <CardHeader className="pb-2 border-0 mb-0">
            <CardTitle className="text-xs font-extrabold uppercase tracking-wider text-text-secondary flex items-center gap-2">
              <Cake className="h-4.5 w-4.5 text-accent" /> Birthdays Today
            </CardTitle>
          </CardHeader>
          <CardContent className="mt-4 space-y-3">
            {birthdayList.map((item, idx) => (
              <div key={idx} className="flex items-center gap-3 p-2 bg-background-site/40 border border-border-site/60 rounded-xl">
                <img src={item.photo} alt={item.name} className="h-9 w-9 rounded-full object-cover border" />
                <div>
                  <h4 className="text-xs font-bold text-text-primary">{item.name}</h4>
                  <p className="text-[10px] text-text-secondary mt-0.5">{item.dept}</p>
                </div>
                <span className="ml-auto text-[9px] font-bold bg-accent/10 border border-accent/20 text-accent px-2 py-0.5 rounded-full select-none">
                  Celebrate!
                </span>
              </div>
            ))}
          </CardContent>
        </Card>

      </div>

      {/* QUICK OPERATIONS DESK */}
      <div className="grid grid-cols-1 gap-6 text-left">
        <Card>
          <CardHeader className="pb-2 border-0 mb-0">
            <CardTitle className="text-xs font-extrabold uppercase tracking-wider text-text-secondary">
              Faculty ERP Desk Operations
            </CardTitle>
          </CardHeader>
          <CardContent className="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-3">
            {[
              { label: "Assign Subject", icon: Plus },
              { label: "Assign Class", icon: Plus },
              { label: "Timetable Allocation", icon: Clock },
              { label: "Approve Leaves", icon: Calendar },
              { label: "Manage Salaries", icon: CreditCard },
            ].map((act) => {
              const Icon = act.icon;
              return (
                <button
                  key={act.label}
                  onClick={() => triggerActionMessage(act.label)}
                  className="p-4 bg-background-site/45 border border-border-site/60 rounded-xl text-center flex flex-col items-center justify-center gap-2 cursor-pointer transition-premium group hover:bg-background-site hover:-translate-y-0.5"
                >
                  <div className="p-2 rounded-xl bg-surface border border-border-site/80 text-text-secondary group-hover:bg-primary group-hover:text-white transition-premium">
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <span className="text-[10px] font-bold text-text-primary group-hover:text-primary dark:group-hover:text-white">
                    {act.label}
                  </span>
                </button>
              );
            })}
          </CardContent>
        </Card>
      </div>

    </div>
  );
}
