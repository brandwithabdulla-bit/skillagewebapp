"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Calendar, Plus, RefreshCw, CheckCircle2, ShieldAlert } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Modal } from "@/components/ui/modal";

interface AcademicYear {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  status: string;
  description: string;
}

export default function AcademicYearPage() {
  const router = useRouter();
  const { toast } = useToast();

  const [years, setYears] = useState<AcademicYear[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Modal creation states
  const [showAddModal, setShowAddModal] = useState(false);
  const [newName, setNewName] = useState("");
  const [newStart, setNewStart] = useState("");
  const [newEnd, setNewEnd] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchYears = async (isRef = false) => {
    if (isRef) setIsRefreshing(true);
    else setIsLoading(true);

    try {
      const res = await fetch("/api/academic-year");
      const json = await res.json();
      if (json.success) {
        setYears(json.years);
      }
    } catch (err) {
      toast({ title: "Fetch Failure", description: "Failed to load academic sessions.", variant: "danger" });
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchYears();
  }, []);

  const handleActivate = async (id: string, name: string) => {
    try {
      const res = await fetch("/api/academic-year", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: "ACTIVE" }),
      });
      const data = await res.json();
      if (data.success) {
        toast({ title: "Session Activated", description: `${name} is now the primary Active academic year.`, variant: "success" });
        fetchYears();
      }
    } catch (err) {
      toast({ title: "Activation Failed", description: "Failed to update year status.", variant: "danger" });
    }
  };

  const handleCreate = async () => {
    if (!newName || !newStart || !newEnd) {
      toast({ title: "Missing Fields", description: "Name, start date, and end date are required.", variant: "warning" });
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/academic-year", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newName, startDate: newStart, endDate: newEnd, description: newDesc }),
      });
      const data = await res.json();
      if (data.success) {
        toast({ title: "Session Created", description: `Added academic year ${newName} successfully.`, variant: "success" });
        setShowAddModal(false);
        setNewName("");
        setNewStart("");
        setNewEnd("");
        setNewDesc("");
        fetchYears();
      }
    } catch (err) {
      toast({ title: "Creation Failed", description: "Internal API call failed.", variant: "danger" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 text-left select-none max-w-4xl mx-auto">
      
      {/* HEADER CONTROL BAR */}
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
              Academic Year Config
            </h1>
            <p className="text-xs text-text-secondary">
              Set calendar operational sessions. Only one year can be active at a time.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button size="sm" onClick={() => setShowAddModal(true)} className="flex items-center gap-1.5 font-bold text-xs">
            <Plus className="h-4 w-4" /> Create Session
          </Button>
          <Button size="sm" variant="outline" onClick={() => fetchYears(true)} isLoading={isRefreshing} className="h-9 px-3">
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* SESSION INDEX LIST */}
      <div className="space-y-4">
        {isLoading ? (
          <div className="h-32 w-full bg-surface border rounded-xl shimmer" />
        ) : years.length > 0 ? (
          years.map((year) => (
            <Card key={year.id} className="p-5 hover:shadow-soft relative overflow-hidden">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-semibold">
                
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-primary/5 text-primary border border-primary/10 mt-1">
                    <Calendar className="h-5.5 w-5.5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-text-primary">{year.name}</h3>
                    <p className="text-[10px] text-text-secondary mt-1">
                      Duration: <span className="font-bold text-text-primary">{year.startDate}</span> to <span className="font-bold text-text-primary">{year.endDate}</span>
                    </p>
                    <p className="text-[10px] text-text-secondary mt-0.5">{year.description}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 select-none">
                  <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase border ${
                    year.status === "ACTIVE" ? "bg-success/15 border-success/30 text-success" :
                    year.status === "ARCHIVED" ? "bg-text-secondary/10 border-border-site text-text-secondary" :
                    "bg-warning/15 border-warning/30 text-warning"
                  }`}>
                    {year.status}
                  </span>

                  {year.status !== "ACTIVE" && (
                    <Button size="sm" onClick={() => handleActivate(year.id, year.name)} className="h-8 text-[9px] font-bold">
                      Activate Session
                    </Button>
                  )}
                </div>

              </div>
            </Card>
          ))
        ) : (
          <div className="p-8 text-center text-text-secondary font-medium">No sessions created yet.</div>
        )}
      </div>

      {/* CREATE SESSION MODAL */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Create Academic Session"
        size="md"
      >
        <div className="space-y-4 text-xs text-left font-semibold">
          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold text-text-secondary">Academic Session Name *</label>
            <input
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="e.g. 2026-2027"
              className="w-full px-3.5 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-text-secondary">Start Date *</label>
              <input
                type="date"
                value={newStart}
                onChange={(e) => setNewStart(e.target.value)}
                className="w-full px-3 py-2 bg-background-site border border-border-site rounded-xl focus:outline-none"
              />
            </div>
            
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-text-secondary">End Date *</label>
              <input
                type="date"
                value={newEnd}
                onChange={(e) => setNewEnd(e.target.value)}
                className="w-full px-3 py-2 bg-background-site border border-border-site rounded-xl focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold text-text-secondary">Description</label>
            <textarea
              rows={2}
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              placeholder="Session notes..."
              className="w-full px-3.5 py-2 bg-background-site border border-border-site rounded-xl focus:outline-none resize-none"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" size="sm" onClick={() => setShowAddModal(false)}>
              Cancel
            </Button>
            <Button size="sm" onClick={handleCreate} isLoading={isSubmitting}>
              Create Session
            </Button>
          </div>
        </div>
      </Modal>

    </div>
  );
}
