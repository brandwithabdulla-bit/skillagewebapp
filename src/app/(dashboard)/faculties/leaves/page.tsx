"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Calendar, Check, X, Search } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

export default function LeavesManagementPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [search, setSearch] = useState("");

  const mockLeaves = [
    { id: "lv_1", faculty: "Prof. Rajesh Kumar", type: "Casual Leave", start: "Jul 10, 2026", end: "Jul 10, 2026", reason: "Family event relocation", status: "APPROVED" },
    { id: "lv_2", faculty: "Dr. Ananya Sen", type: "Medical Leave", start: "Aug 02, 2026", end: "Aug 03, 2026", reason: "Routine physical evaluation", status: "PENDING" },
  ];

  const handleAction = (id: string, action: string) => {
    toast({
      title: `Leave ${action}`,
      description: `Leave request ${id} status updated.`,
      variant: "success",
    });
  };

  return (
    <div className="space-y-6 text-left select-none">
      <div className="flex items-center gap-3 border-b border-border-site/60 pb-5">
        <button
          onClick={() => router.push("/faculties")}
          className="p-2 rounded-xl border hover:bg-background-site text-text-secondary hover:text-text-primary cursor-pointer transition-premium"
        >
          <ArrowLeft className="h-4.5 w-4.5" />
        </button>
        <div>
          <h1 className="text-xl font-black tracking-tight text-text-primary">
            Leave Management
          </h1>
          <p className="text-xs text-text-secondary">
            Process, approve, or reject faculty leave applications.
          </p>
        </div>
      </div>

      <div className="flex bg-background-site border border-border-site rounded-xl p-1 text-xs font-bold max-w-md relative items-center mb-4">
        <Search className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-text-secondary" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search leave requests..."
          className="w-full pl-10 pr-4 py-2.5 text-xs bg-background-site border-none focus:outline-none focus:ring-0"
        />
      </div>

      <div className="space-y-3.5">
        {mockLeaves.map((item) => (
          <Card key={item.id} className="p-4 hover:shadow-soft">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 text-xs font-semibold text-left">
              <div className="flex items-center gap-3.5">
                <div className="p-2 rounded-xl bg-primary/5 border text-primary">
                  <Calendar className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-text-primary leading-tight">{item.faculty}</h4>
                  <p className="text-[10px] text-text-secondary mt-1">
                    Type: <span className="text-primary font-bold">{item.type}</span> • Dates: <span className="font-bold text-text-primary">{item.start} - {item.end}</span>
                  </p>
                  <p className="text-[9.5px] text-text-secondary mt-0.5">{item.reason}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 select-none text-xs font-bold">
                {item.status === "PENDING" ? (
                  <div className="flex gap-2">
                    <Button size="sm" onClick={() => handleAction(item.id, "Approved")} className="h-8 text-[9px] font-bold bg-success hover:bg-success/95 border-none flex items-center gap-1">
                      <Check className="h-3 w-3 stroke-[3]" /> Approve
                    </Button>
                    <Button size="sm" onClick={() => handleAction(item.id, "Rejected")} className="h-8 text-[9px] font-bold bg-danger hover:bg-danger/95 border-none flex items-center gap-1">
                      <X className="h-3 w-3 stroke-[3]" /> Reject
                    </Button>
                  </div>
                ) : (
                  <span className="text-[9px] bg-success/15 text-success border px-2.5 py-0.5 rounded-full uppercase tracking-wider">{item.status}</span>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
