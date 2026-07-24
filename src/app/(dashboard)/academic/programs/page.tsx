"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, GraduationCap, Search } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { Card } from "@/components/ui/card";

interface Program {
  id: string;
  name: string;
  duration: string;
  semesters: number;
  department: string;
  credits: number;
  status: string;
}

export default function AcademicProgramsPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [programs, setPrograms] = useState<Program[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function loadPrograms() {
      try {
        const res = await fetch("/api/programs");
        const json = await res.json();
        if (json.success) setPrograms(json.programs);
      } catch (err) {
        toast({ title: "Fetch Failure", description: "Failed to load programs.", variant: "danger" });
      } finally {
        setIsLoading(false);
      }
    }
    loadPrograms();
  }, [toast]);

  const filteredPrgs = programs.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.department.toLowerCase().includes(search.toLowerCase())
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
              Academic Programs
            </h1>
            <p className="text-xs text-text-secondary">
              Configure degree programs duration, semesters count, and required credit splits.
            </p>
          </div>
        </div>
      </div>

      <div className="flex bg-background-site border border-border-site rounded-xl p-1 text-xs font-bold max-w-md relative items-center mb-4">
        <Search className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-text-secondary" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search programs..."
          className="w-full pl-10 pr-4 py-2.5 text-xs bg-background-site border-none focus:outline-none focus:ring-0"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {isLoading ? (
          <div className="h-32 w-full bg-surface border rounded-xl shimmer col-span-2" />
        ) : filteredPrgs.map((p) => (
          <Card key={p.id} className="p-5 hover:shadow-soft text-left">
            <div className="flex items-center gap-3 pb-3 border-b border-border-site/55">
              <div className="p-2.5 rounded-xl bg-primary/5 text-primary border border-primary/10">
                <GraduationCap className="h-5.5 w-5.5" />
              </div>
              <div>
                <h3 className="text-sm font-black text-text-primary">{p.name}</h3>
                <span className="text-[10px] text-text-secondary font-semibold">Duration: <span className="font-bold text-text-primary">{p.duration}</span></span>
              </div>
            </div>
            
            <div className="mt-4 space-y-2 text-[11px] font-semibold text-text-secondary">
              <div className="flex justify-between">
                <span>Total Semesters:</span>
                <span className="font-bold text-text-primary">{p.semesters} semesters</span>
              </div>
              <div className="flex justify-between">
                <span>Required Credit limits:</span>
                <span className="font-bold text-text-primary">{p.credits} credits</span>
              </div>
              <div className="flex justify-between pt-1 border-t border-border-site/35">
                <span>Status:</span>
                <span className="font-extrabold text-secondary">{p.status}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
