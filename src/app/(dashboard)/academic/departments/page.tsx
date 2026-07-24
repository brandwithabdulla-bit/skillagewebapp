"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Search } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { DepartmentCard } from "@/components/dashboard/academic-widgets";

interface Department {
  id: string;
  name: string;
  code: string;
  hod: string;
  status: string;
  facultyCount: number;
  studentCount: number;
  color: string;
}

export default function AcademicDepartmentsPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [depts, setDepts] = useState<Department[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function loadDepts() {
      try {
        const res = await fetch("/api/departments");
        const json = await res.json();
        if (json.success) setDepts(json.departments);
      } catch (err) {
        toast({ title: "Fetch Failure", description: "Failed to load departments.", variant: "danger" });
      } finally {
        setIsLoading(false);
      }
    }
    loadDepts();
  }, [toast]);

  const filteredDepts = depts.filter(d => 
    d.name.toLowerCase().includes(search.toLowerCase()) || 
    d.code.toLowerCase().includes(search.toLowerCase())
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
              Departments Config
            </h1>
            <p className="text-xs text-text-secondary">
              Configure school departments, associate heads (HODs) and track student ratios.
            </p>
          </div>
        </div>
      </div>

      <div className="flex bg-background-site border border-border-site rounded-xl p-1 text-xs font-bold max-w-md relative items-center mb-4">
        <Search className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-text-secondary" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search department by name or code..."
          className="w-full pl-10 pr-4 py-2.5 text-xs bg-background-site border-none focus:outline-none focus:ring-0"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {isLoading ? (
          <div className="h-32 w-full bg-surface border rounded-xl shimmer col-span-2" />
        ) : filteredDepts.map((d) => (
          <DepartmentCard
            key={d.id}
            name={d.name}
            code={d.code}
            hod={d.hod}
            facultyCount={d.facultyCount}
            studentCount={d.studentCount}
            color={d.color}
            onClick={() => toast({ title: d.name, description: `HOD: ${d.hod}` })}
          />
        ))}
      </div>
    </div>
  );
}
