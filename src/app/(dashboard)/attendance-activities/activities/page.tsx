"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Sparkles, Plus, Search } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { ActivityCard } from "@/components/dashboard/attendance-widgets";

interface Activity {
  id: string;
  title: string;
  description: string;
  department: string;
  course: string;
  semester: string;
  section: string;
  date: string;
  venue: string;
  maxMarks: number;
  evaluationType: string;
  activityHours: number;
  certificateAvailable: boolean;
}

export default function StudentActivitiesPage() {
  const router = useRouter();
  const { toast } = useToast();

  const [activities, setActivities] = useState<Activity[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");

  // Modal creation states
  const [showAddModal, setShowAddModal] = useState(false);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [venue, setVenue] = useState("");
  const [hours, setHours] = useState(2);
  const [evalType, setEvalType] = useState("HYBRID");
  const [cert, setCert] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchActivities = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/activity");
      const json = await res.json();
      if (json.success) setActivities(json.activities);
    } catch (e) {
      toast({ title: "Fetch Failure", description: "Failed to load activities list.", variant: "danger" });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchActivities();
  }, []);

  const handleCreate = async () => {
    if (!title || !date) {
      toast({ title: "Validation Error", description: "Title and date are required.", variant: "warning" });
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/activity", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, date, venue, maxMarks: 100, evaluationType: evalType, activityHours: hours, certificateAvailable: cert }),
      });
      const data = await res.json();
      if (data.success) {
        toast({ title: "Activity Onboarded", description: `Added: ${title}`, variant: "success" });
        setShowAddModal(false);
        setTitle("");
        setDate("");
        setVenue("");
        fetchActivities();
      }
    } catch (err) {
      toast({ title: "Creation Failed", description: "Internal API call failed.", variant: "danger" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredActs = activities.filter(act => 
    act.title.toLowerCase().includes(search.toLowerCase()) || 
    act.venue.toLowerCase().includes(search.toLowerCase())
  );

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
              Student Activities
            </h1>
            <p className="text-xs text-text-secondary">
              Configure presentations, seminars, and volunteer tasks to credit student activity hours.
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <Button size="sm" onClick={() => setShowAddModal(true)} className="flex items-center gap-1.5 font-bold text-xs">
            <Plus className="h-4 w-4" /> Create Activity
          </Button>
        </div>
      </div>

      <div className="flex bg-background-site border border-border-site rounded-xl p-1 text-xs font-bold max-w-md relative items-center mb-4">
        <Search className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-text-secondary" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search activity title..."
          className="w-full pl-10 pr-4 py-2.5 text-xs bg-background-site border-none focus:outline-none focus:ring-0"
        />
      </div>

      {/* GRID LIST */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {isLoading ? (
          <div className="h-32 w-full bg-surface border rounded-xl shimmer col-span-2" />
        ) : filteredActs.map((act) => (
          <ActivityCard
            key={act.id}
            title={act.title}
            date={act.date}
            venue={act.venue}
            hours={act.activityHours}
            evalType={act.evaluationType}
            certificate={act.certificateAvailable}
            onClick={() => toast({ title: act.title, description: act.description })}
          />
        ))}
      </div>

      {/* CREATE MODAL */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Create Student Activity"
        size="md"
      >
        <div className="space-y-4 text-xs text-left font-semibold">
          
          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold text-text-secondary">Activity Title *</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. AI Presentation Summit"
              className="w-full px-3.5 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-text-secondary">Date *</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-text-secondary">Venue</label>
              <input
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                placeholder="Seminar Room 4A"
                className="w-full px-3.5 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-text-secondary">Hours Credit</label>
              <input
                type="number"
                value={hours}
                onChange={(e) => setHours(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none"
              />
            </div>

            <div className="space-y-1 col-span-2">
              <label className="text-[10px] uppercase font-bold text-text-secondary">Evaluation Type</label>
              <select
                value={evalType}
                onChange={(e) => setEvalType(e.target.value)}
                className="w-full px-3 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none text-xs font-semibold text-text-primary"
              >
                <option value="FACULTY_ONLY">Faculty Only (70%)</option>
                <option value="PEER_REVIEW">Peer Review (30%)</option>
                <option value="HYBRID">Hybrid (70% Faculty / 30% Peer)</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between py-2 border-b">
            <div>
              <span className="text-text-primary font-bold block">Issue Certificate</span>
              <span className="text-[10px] text-text-secondary font-medium">Auto-generate PDF certificate upon completion.</span>
            </div>
            <input
              type="checkbox"
              checked={cert}
              onChange={(e) => setCert(e.target.checked)}
              className="h-4 w-4 rounded border-gray-300 text-primary"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" size="sm" onClick={() => setShowAddModal(false)}>
              Cancel
            </Button>
            <Button size="sm" onClick={handleCreate} isLoading={isSubmitting}>
              Create Activity
            </Button>
          </div>
        </div>
      </Modal>

    </div>
  );
}
