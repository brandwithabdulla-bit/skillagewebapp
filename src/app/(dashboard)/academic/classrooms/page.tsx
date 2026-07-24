"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Building, Search } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { Card } from "@/components/ui/card";

interface Classroom {
  id: string;
  name: string;
  capacity: number;
  building: string;
  floor: string;
  status: string;
  facilities: string;
}

export default function AcademicClassroomsPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [rooms, setRooms] = useState<Classroom[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function loadRooms() {
      try {
        const res = await fetch("/api/classrooms");
        const json = await res.json();
        if (json.success) setRooms(json.classrooms);
      } catch (err) {
        toast({ title: "Fetch Failure", description: "Failed to load classrooms.", variant: "danger" });
      } finally {
        setIsLoading(false);
      }
    }
    loadRooms();
  }, [toast]);

  const filteredRooms = rooms.filter(r => 
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.building.toLowerCase().includes(search.toLowerCase())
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
              Classroom Management
            </h1>
            <p className="text-xs text-text-secondary">
              Manage classroom venues, lab hardware setups, and seminar hall capacities.
            </p>
          </div>
        </div>
      </div>

      <div className="flex bg-background-site border border-border-site rounded-xl p-1 text-xs font-bold max-w-md relative items-center mb-4">
        <Search className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-text-secondary" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search rooms..."
          className="w-full pl-10 pr-4 py-2.5 text-xs bg-background-site border-none focus:outline-none focus:ring-0"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {isLoading ? (
          <div className="h-32 w-full bg-surface border rounded-xl shimmer col-span-3" />
        ) : filteredRooms.map((r) => (
          <Card key={r.id} className="p-4 hover:shadow-soft text-left">
            <div className="flex items-center gap-3 pb-3 border-b border-border-site/55">
              <div className="p-2 rounded-xl bg-primary/5 text-primary border border-primary/10">
                <Building className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-xs font-black text-text-primary">{r.name}</h3>
                <span className="text-[10px] text-text-secondary font-semibold">{r.building} • {r.floor}</span>
              </div>
            </div>
            
            <div className="mt-4 space-y-2 text-[11px] font-semibold text-text-secondary">
              <div className="flex justify-between">
                <span>Capacity:</span>
                <span className="font-bold text-text-primary">{r.capacity} seats</span>
              </div>
              <div className="flex justify-between">
                <span>Status:</span>
                <span className="font-bold text-success">{r.status}</span>
              </div>
              <div className="pt-2 border-t border-border-site/35">
                <span className="text-[9px] text-text-secondary block mb-1">Facilities:</span>
                <div className="flex flex-wrap gap-1">
                  {JSON.parse(r.facilities).map((fac: string) => (
                    <span key={fac} className="px-1.5 py-0.5 rounded bg-background-site border text-[8.5px] font-bold">
                      {fac}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
