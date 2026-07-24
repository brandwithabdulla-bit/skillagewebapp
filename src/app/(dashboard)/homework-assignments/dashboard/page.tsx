"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  BookOpen, FileSpreadsheet, Clock, AlertTriangle, FileText, CheckCircle, 
  ArrowRight, Users, Plus, Award, BarChart3, HelpCircle 
} from "lucide-react";
import Link from "next/link";
import { useToast } from "@/components/ui/toast";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { SummaryCard, LoadingSkeleton } from "@/components/dashboard/widgets";
import { ChartContainer, SVGBarChart, SVGDonutChart } from "@/components/dashboard/charts";
import { Button } from "@/components/ui/button";

export default function HomeworkDashboardPage() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const stats = [
    { label: "Homework Created", value: "48 tasks", trend: "+12.4%", isPositive: true, comparison: "This semester", icon: BookOpen, key: "hw" },
    { label: "Assignments Created", value: "18 plans", trend: "+5.2%", isPositive: true, comparison: "Assigned syllabus", icon: FileSpreadsheet, key: "asg" },
    { label: "Pending Reviews", value: "12 files", trend: "Needs feedback", isPositive: false, comparison: "Await grading", icon: Clock, key: "reviews" },
    { label: "Late Submissions", value: "4 files", trend: "Late checkups", isPositive: false, comparison: "Submission window", icon: AlertTriangle, key: "late" },
    { label: "Avg Submission Rate", value: "94.2%", trend: "+1.2%", isPositive: true, comparison: "Average presence", icon: CheckCircle, key: "rate" },
    { label: "Completion Ratio", value: "88.5%", trend: "+2.5%", isPositive: true, comparison: "Graded files", icon: BarChart3, key: "completion" },
  ];

  const triggerAction = (label: string) => {
    toast({
      title: `${label} Action`,
      description: "Quick Action will execute standard router transitions in real deployment.",
      variant: "info",
    });
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-10 w-1/4 rounded bg-border-site/60 shimmer" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3].map(i => <LoadingSkeleton key={i} />)}
        </div>
      </div>
    );
  }

  const submissionDistribution = [
    { name: "Mon", count: 32 },
    { name: "Tue", count: 45 },
    { name: "Wed", count: 38 },
    { name: "Thu", count: 50 },
    { name: "Fri", count: 42 },
  ];

  const typeDistribution = [
    { label: "Theory Essays", value: 45 },
    { label: "Coding Projects", value: 35 },
    { label: "Practical Labs", value: 20 },
  ];

  return (
    <div className="space-y-8 select-none text-left">
      
      {/* HEADER CONTROLS */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-border-site/60 pb-6">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-text-primary">
            LMS Dashboard
          </h1>
          <p className="text-xs text-text-secondary mt-1">
            Track student completions rates, grade rubrics distributions, and check AI indicators.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/homework-assignments/homework">
            <Button size="sm" className="flex items-center gap-1.5 font-bold text-xs">
              <Plus className="h-4.5 w-4.5" /> Create Homework
            </Button>
          </Link>
          <Link href="/homework-assignments/assignments">
            <Button size="sm" variant="outline" className="flex items-center gap-1.5 font-bold text-xs">
              Create Assignment
            </Button>
          </Link>
        </div>
      </div>

      {/* METRICS CARD DECKS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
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
            title="Weekly Submissions Trend"
            description="Daily files uploaded by cohorts across subjects."
          >
            <SVGBarChart data={submissionDistribution} dataKey="count" />
          </ChartContainer>
        </div>

        <div>
          <ChartContainer
            title="Assignment Tasks Breakdown"
            description="Overall split of theoretical case studies and programming files."
          >
            <SVGDonutChart data={typeDistribution} />
          </ChartContainer>
        </div>

      </div>

      {/* QUICK OPERATIONS DESK */}
      <div className="grid grid-cols-1 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-extrabold uppercase tracking-wider text-text-secondary">
              Homework operations
            </CardTitle>
          </CardHeader>
          <CardContent className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: "Review Submissions", icon: Clock, href: "/homework-assignments/review" },
              { label: "Configure Rubrics", icon: Award, href: "/homework-assignments/rubrics" },
              { label: "Syllabus Resources", icon: FileText, href: "/homework-assignments/resources" },
              { label: "Generate Reports", icon: BarChart3, href: "/homework-assignments/reports" },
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
