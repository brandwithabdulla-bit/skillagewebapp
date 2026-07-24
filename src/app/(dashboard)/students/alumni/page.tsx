"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { GraduationCap, Search, ArrowLeft, Award, FileSpreadsheet } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function AlumniCatalogPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");

  const mockAlumni = [
    { name: "Siddharth Sen", batch: "Class of 2025", course: "B.Tech Computer Science", cgpa: "9.62", employer: "Google India", photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&auto=format&fit=crop" },
    { name: "Divya Nair", batch: "Class of 2025", course: "B.Tech Electrical Eng", cgpa: "9.24", employer: "Microsoft Corp", photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop" },
  ];

  return (
    <div className="space-y-6 text-left select-none">
      <div className="flex items-center gap-3 border-b border-border-site/60 pb-5">
        <button
          onClick={() => router.push("/students")}
          className="p-2 rounded-xl border hover:bg-background-site text-text-secondary hover:text-text-primary cursor-pointer transition-premium"
        >
          <ArrowLeft className="h-4.5 w-4.5" />
        </button>
        <div>
          <h1 className="text-xl font-black tracking-tight text-text-primary">
            Alumni Directory
          </h1>
          <p className="text-xs text-text-secondary">
            graduated students archive list and placements log.
          </p>
        </div>
      </div>

      <div className="flex bg-background-site border border-border-site rounded-xl p-1 text-xs font-bold max-w-md relative items-center mb-4">
        <Search className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-text-secondary" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search alumni name or class..."
          className="w-full pl-10 pr-4 py-2.5 text-xs bg-background-site border-none focus:outline-none focus:ring-0"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {mockAlumni.map((alumnus, idx) => (
          <Card key={idx} hoverEffect className="text-left relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl pointer-events-none" />
            <div className="flex items-center gap-4">
              <img src={alumnus.photo} alt={alumnus.name} className="h-14 w-14 rounded-xl object-cover border" />
              <div>
                <h3 className="text-xs font-black text-text-primary">{alumnus.name}</h3>
                <span className="text-[10px] text-text-secondary font-bold block mt-0.5">{alumnus.batch} • {alumnus.course}</span>
                <div className="mt-2.5 flex items-center gap-2 text-[10px] font-semibold text-text-secondary">
                  <span className="bg-secondary/15 text-secondary border px-2 py-0.5 rounded">CGPA: {alumnus.cgpa}</span>
                  <span className="bg-primary/5 border px-2 py-0.5 rounded text-text-primary">At: {alumnus.employer}</span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
