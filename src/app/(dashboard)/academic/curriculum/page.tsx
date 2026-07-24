"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, BookOpen, Search } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { Card } from "@/components/ui/card";

interface CurriculumItem {
  id: string;
  programName: string;
  semester: number;
  subjectCode: string;
  credits: number;
  modules: string[];
}

export default function AcademicCurriculumPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [curriculum, setCurriculum] = useState<CurriculumItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadCurriculum() {
      try {
        const res = await fetch("/api/curriculum");
        const json = await res.json();
        if (json.success) setCurriculum(json.curriculum);
      } catch (err) {
        toast({ title: "Fetch Failure", description: "Failed to load syllabus.", variant: "danger" });
      } finally {
        setIsLoading(false);
      }
    }
    loadCurriculum();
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
              Curriculum config
            </h1>
            <p className="text-xs text-text-secondary">
              Review degree syllabus modules and PDF resources.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {isLoading ? (
          <div className="h-32 w-full bg-surface border rounded-xl shimmer col-span-2" />
        ) : curriculum.map((curr) => (
          <Card key={curr.id} className="p-4 hover:shadow-soft text-left">
            <div className="flex items-center gap-3 pb-3 border-b border-border-site/55">
              <div className="p-2.5 rounded-xl bg-primary/5 text-primary border border-primary/10">
                <BookOpen className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-black text-text-primary">{curr.programName} - Term {curr.semester}</h3>
                <span className="text-[10px] text-text-secondary font-mono">Subject: {curr.subjectCode} ({curr.credits} Credits)</span>
              </div>
            </div>
            
            <div className="mt-4 space-y-2 text-[11px] font-semibold text-text-secondary">
              <span className="text-[10px] text-text-secondary block font-bold">Syllabus Outline Modules:</span>
              <ul className="list-disc pl-4 space-y-1 mt-1 text-text-primary">
                {curr.modules.map((mod: string, idx: number) => (
                  <li key={idx}>{mod}</li>
                ))}
              </ul>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
