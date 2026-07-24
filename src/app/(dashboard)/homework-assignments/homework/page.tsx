"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Plus, Search } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { HomeworkCard } from "@/components/dashboard/homework-widgets";

interface Homework {
  id: string;
  title: string;
  subjectCode: string;
  course: string;
  department: string;
  semester: string;
  section: string;
  facultyName: string;
  dueDate: string;
  dueTime: string;
  maxMarks: number;
  difficulty: string;
  priority: string;
  status: string;
}

export default function HomeworkManagementPage() {
  const router = useRouter();
  const { toast } = useToast();

  const [homework, setHomework] = useState<Homework[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");

  // Modal creation states
  const [showAddModal, setShowAddModal] = useState(false);
  const [title, setTitle] = useState("");
  const [subjectCode, setSubjectCode] = useState("CS101");
  const [course, setCourse] = useState("B.Tech Computer Science");
  const [dueDate, setDueDate] = useState("2026-07-29T11:59:00");
  const [maxMarks, setMaxMarks] = useState(100);
  const [description, setDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchHomework = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/homework");
      const json = await res.json();
      if (json.success) setHomework(json.homework);
    } catch (err) {
      toast({ title: "Fetch Failure", description: "Failed to load homework database.", variant: "danger" });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchHomework();
  }, []);

  const handleCreate = async () => {
    if (!title || !dueDate) {
      toast({ title: "Validation Error", description: "Title and due date are required.", variant: "warning" });
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/homework", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, subjectCode, course, dueDate, maxMarks, description }),
      });
      const data = await res.json();
      if (data.success) {
        toast({ title: "Homework Created", description: `Published task: ${title}`, variant: "success" });
        setShowAddModal(false);
        setTitle("");
        setDueDate("2026-07-29T11:59:00");
        setDescription("");
        fetchHomework();
      }
    } catch (err) {
      toast({ title: "Creation Failed", description: "Internal API call failed.", variant: "danger" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredHw = homework.filter(hw => 
    hw.title.toLowerCase().includes(search.toLowerCase()) || 
    hw.subjectCode.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 text-left select-none max-w-4xl mx-auto">
      
      {/* HEADER CONTROL BAR */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-border-site/60 pb-5">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push("/homework-assignments/dashboard")}
            className="p-2 rounded-xl border hover:bg-background-site text-text-secondary hover:text-text-primary cursor-pointer transition-premium"
          >
            <ArrowLeft className="h-4.5 w-4.5" />
          </button>
          <div>
            <h1 className="text-xl font-black tracking-tight text-text-primary">
              Homework Manager
            </h1>
            <p className="text-xs text-text-secondary">
              Post daily practice tasks, schedule due dates, and monitor completion rates.
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <Button size="sm" onClick={() => setShowAddModal(true)} className="flex items-center gap-1.5 font-bold text-xs">
            <Plus className="h-4 w-4" /> Create Homework
          </Button>
        </div>
      </div>

      <div className="flex bg-background-site border border-border-site rounded-xl p-1 text-xs font-bold max-w-md relative items-center mb-4">
        <Search className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-text-secondary" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search homework..."
          className="w-full pl-10 pr-4 py-2.5 text-xs bg-background-site border-none focus:outline-none focus:ring-0"
        />
      </div>

      {/* GRID LIST */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {isLoading ? (
          <div className="h-32 w-full bg-surface border rounded-xl shimmer col-span-2" />
        ) : filteredHw.map((hw) => (
          <HomeworkCard
            key={hw.id}
            title={hw.title}
            subject={hw.subjectCode}
            dueDate={hw.dueDate}
            maxMarks={hw.maxMarks}
            difficulty={hw.difficulty}
            priority={hw.priority}
            status={hw.status}
            onClick={() => toast({ title: hw.title, description: hw.facultyName })}
          />
        ))}
      </div>

      {/* CREATE MODAL */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Create New Homework"
        size="md"
      >
        <div className="space-y-4 text-xs text-left font-semibold">
          
          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold text-text-secondary">Homework Title *</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Calculus derivations sheet 3"
              className="w-full px-3.5 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-text-secondary">Subject Code</label>
              <select
                value={subjectCode}
                onChange={(e) => setSubjectCode(e.target.value)}
                className="w-full px-3 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none text-xs font-semibold text-text-primary"
              >
                <option value="CS101">CS101 - Programming in C</option>
                <option value="MA102">MA102 - Calculus II</option>
                <option value="PH101">PH101 - Newtonian Physics</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-text-secondary">Course Code</label>
              <input
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                placeholder="B.Tech Computer Science"
                className="w-full px-3.5 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-text-secondary">Due Date *</label>
              <input
                type="datetime-local"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full px-3 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none text-xs text-text-primary"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-text-secondary">Max Marks</label>
              <input
                type="number"
                value={maxMarks}
                onChange={(e) => setMaxMarks(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold text-text-secondary">Description Instructions</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter tasks description guidelines..."
              className="w-full px-3.5 py-2 bg-background-site border border-border-site rounded-xl focus:outline-none resize-none"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" size="sm" onClick={() => setShowAddModal(false)}>
              Cancel
            </Button>
            <Button size="sm" onClick={handleCreate} isLoading={isSubmitting}>
              Publish Homework
            </Button>
          </div>
        </div>
      </Modal>

    </div>
  );
}
