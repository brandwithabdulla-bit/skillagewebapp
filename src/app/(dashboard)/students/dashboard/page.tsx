"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Users, UserCheck, UserX, GraduationCap, FileWarning, CreditCard, 
  Cake, Calendar, ChevronRight, Plus, Upload, UserPlus, FileText, ArrowLeft
} from "lucide-react";
import Link from "next/link";
import { useToast } from "@/components/ui/toast";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SummaryCard, LoadingSkeleton } from "@/components/dashboard/widgets";
import { ChartContainer, SVGAreaChart, SVGBarChart, SVGDonutChart } from "@/components/dashboard/charts";

export default function StudentDashboardPage() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(true);

  // Stats mock data
  const stats = [
    { label: "Total Students", value: "3,842", trend: "+12.4%", isPositive: true, comparison: "vs last term", icon: Users, key: "total" },
    { label: "Active Students", value: "3,650", trend: "+10.2%", isPositive: true, comparison: "enrolled", icon: UserCheck, key: "active" },
    { label: "Inactive Students", value: "192", trend: "+5.1%", isPositive: false, comparison: "transferred/suspended", icon: UserX, key: "inactive" },
    { label: "New Admissions", value: "92", trend: "This semester", isPositive: true, comparison: "Term 1", icon: GraduationCap, key: "new" },
    { label: "Graduated Alumni", value: "1,240", trend: "+240 last year", isPositive: true, comparison: "alumni records", icon: GraduationCap, key: "graduated" },
    { label: "Pending Documents", value: "48", trend: "Need resolution", isPositive: false, comparison: "admissions check", icon: FileWarning, key: "docs" },
    { label: "Fee Pending Students", value: "112", trend: "Overdue dues", isPositive: false, comparison: "accounting cell", icon: CreditCard, key: "fees" },
    { label: "Attendance Ratio", value: "96.2%", trend: "+1.5%", isPositive: true, comparison: "daily average", icon: Calendar, key: "attendance" },
  ];

  // Visual distribution datasets
  const studentGrowthData = [
    { month: "Feb", value: 3100 },
    { month: "Mar", value: 3250 },
    { month: "Apr", value: 3400 },
    { month: "May", value: 3620 },
    { month: "Jun", value: 3750 },
    { month: "Jul", value: 3842 },
  ];

  const admissionsTrends = [
    { month: "Feb", count: 85 },
    { month: "Mar", count: 150 },
    { month: "Apr", count: 120 },
    { month: "May", count: 220 },
    { month: "Jun", count: 130 },
    { month: "Jul", count: 92 },
  ];

  const genderDistribution = [
    { label: "Male Students", value: 2150 },
    { label: "Female Students", value: 1642 },
    { label: "Other / Undisclosed", value: 50 },
  ];

  const departmentDistribution = [
    { dept: "Computer Sci", count: 1420 },
    { dept: "Electrical Eng", count: 850 },
    { dept: "Mechanical Eng", count: 680 },
    { dept: "Civil Eng", count: 540 },
    { dept: "Sciences", count: 352 },
  ];

  const birthdayList = [
    { name: "Kabir Mehta", class: "Grade 10-A", photo: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=256&auto=format&fit=crop" },
    { name: "Sanya Roy", class: "Grade 12-C", photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop" },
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
      
      {/* HEADER WITH ADMISSION SHORTCUTS */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-border-site/60 pb-6 text-left">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-text-primary">
            Student Analytics & Overview
          </h1>
          <p className="text-xs text-text-secondary mt-1">
            Real-time enrollment, demographic splits, and admission metrics across active campuses.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/students/admissions">
            <Button size="sm" className="flex items-center gap-1.5 font-bold text-xs">
              <UserPlus className="h-4 w-4" /> Admission Desk
            </Button>
          </Link>
          <Link href="/students">
            <Button size="sm" variant="outline" className="flex items-center gap-1.5 font-bold text-xs">
              All Students Directory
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
        
        {/* Growth area curves */}
        <div className="lg:col-span-2">
          <ChartContainer
            title="Active Enrollment Growth"
            description="Overall active students registered in Skillage campuses over the last 6 months."
          >
            <SVGAreaChart data={studentGrowthData} type="growth" />
          </ChartContainer>
        </div>

        {/* Gender Donut splits */}
        <div>
          <ChartContainer
            title="Gender Diversity Ratio"
            description="Overall breakdown of student counts by gender categorization."
          >
            <SVGDonutChart data={genderDistribution} />
          </ChartContainer>
        </div>

        {/* Admissions bars */}
        <div className="lg:col-span-2">
          <ChartContainer
            title="Monthly Admissions Volume"
            description="Monthly incoming new admissions records registered."
          >
            <SVGBarChart data={admissionsTrends} dataKey="count" />
          </ChartContainer>
        </div>

        {/* Department distribution bars */}
        <div>
          <ChartContainer
            title="Department Allocations"
            description="Distribution of student directory splits by campus faculties."
          >
            <SVGBarChart data={departmentDistribution} dataKey="count" />
          </ChartContainer>
        </div>

      </div>

      {/* FOOTER SPLIT: QUICK ACTION SHORTCUTS + BIRTHDAYS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Quick action blocks */}
        <div className="lg:col-span-2">
          <Card className="text-left">
            <CardHeader className="pb-2 border-0 mb-0">
              <CardTitle className="text-xs font-extrabold uppercase tracking-wider text-text-secondary">
                ERP Desk Operations
              </CardTitle>
            </CardHeader>
            <CardContent className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: "Upload Documents", icon: Upload },
                { label: "Issue ID Cards", icon: FileText },
                { label: "Transfer Student", icon: Users },
                { label: "View Audit Reports", icon: Calendar },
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
                  <p className="text-[10px] text-text-secondary mt-0.5">{item.class}</p>
                </div>
                <span className="ml-auto text-[9px] font-bold bg-accent/10 border border-accent/20 text-accent px-2 py-0.5 rounded-full select-none">
                  Celebrate!
                </span>
              </div>
            ))}
          </CardContent>
        </Card>

      </div>

    </div>
  );
}
