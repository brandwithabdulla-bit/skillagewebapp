"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { LeaveApprovalCard } from "@/components/dashboard/attendance-widgets";

interface Leave {
  id: string;
  studentName: string;
  leaveType: string;
  reason: string;
  fromDate: string;
  toDate: string;
  status: string;
}

export default function LeaveRequestsPage() {
  const router = useRouter();
  const { toast } = useToast();

  const [leaves, setLeaves] = useState<Leave[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchLeaves = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/leaves");
      const json = await res.json();
      if (json.success) setLeaves(json.leaves);
    } catch (e) {
      toast({ title: "Fetch Failure", description: "Failed to load leave logs.", variant: "danger" });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const handleApprove = async (id: string, name: string) => {
    try {
      const res = await fetch("/api/leaves/approve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ leaveId: id, status: "APPROVED", comments: "Valid medical case" }),
      });
      const data = await res.json();
      if (data.success) {
        toast({ title: "Leave Approved", description: `Updated status for ${name}`, variant: "success" });
        setLeaves(prev => prev.map(l => l.id === id ? { ...l, status: "APPROVED" } : l));
      }
    } catch (e) {
      toast({ title: "Error", description: "Internal API approval failed.", variant: "danger" });
    }
  };

  const handleReject = async (id: string, name: string) => {
    try {
      const res = await fetch("/api/leaves/approve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ leaveId: id, status: "REJECTED", comments: "Insufficient documentation" }),
      });
      const data = await res.json();
      if (data.success) {
        toast({ title: "Leave Rejected", description: `Declined application for ${name}`, variant: "warning" });
        setLeaves(prev => prev.map(l => l.id === id ? { ...l, status: "REJECTED" } : l));
      }
    } catch (e) {
      toast({ title: "Error", description: "Internal API reject failed.", variant: "danger" });
    }
  };

  const pendingLeaves = leaves.filter(l => l.status === "PENDING");

  return (
    <div className="space-y-6 text-left select-none max-w-4xl mx-auto">
      
      {/* HEADER CONTROL BAR */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-border-site/60 pb-5">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push("/attendance-activities/dashboard")}
            className="p-2 rounded-xl border hover:bg-background-site text-text-secondary hover:text-text-primary cursor-pointer transition-premium"
          >
            <ArrowLeft className="h-4.5 w-4.5" />
          </button>
          <div>
            <h1 className="text-xl font-black tracking-tight text-text-primary">
              Leave Requests
            </h1>
            <p className="text-xs text-text-secondary">
              Review and approve medical, casual, or duty leave certificates.
            </p>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="h-32 w-full bg-surface border rounded-xl shimmer" />
      ) : pendingLeaves.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {pendingLeaves.map((lv) => (
            <LeaveApprovalCard
              key={lv.id}
              applicant={lv.studentName}
              leaveType={lv.leaveType}
              reason={lv.reason}
              duration={`${lv.fromDate} to ${lv.toDate}`}
              onApprove={() => handleApprove(lv.id, lv.studentName)}
              onReject={() => handleReject(lv.id, lv.studentName)}
            />
          ))}
        </div>
      ) : (
        <div className="p-8 border border-dashed rounded-2xl text-center text-text-secondary font-semibold">
          No pending leave requests found.
        </div>
      )}

    </div>
  );
}
