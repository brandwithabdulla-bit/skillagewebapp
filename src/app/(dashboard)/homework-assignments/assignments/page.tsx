"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Plus, Search } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { AssignmentCard } from "@/components/dashboard/homework-widgets";

interface Assignment {
  id: string;
  title: string;
  subjectCode: string;
  course: string;
  department: string;
  semester: string;
  facultyName: string;
  dueDate: string;
  maxMarks: number;
  passingMarks: number;
  type: string;
  instructions: string;
}

export default function AssignmentsManagementPage() {
  const router = useRouter();
  const { toast } = useToast();

  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");

  // Modal creation states
  const [showAddModal, setShowAddModal] = useState(false);
  const [title, setTitle] = useState("");
  const [subjectCode, setSubjectCode] = useState("CS101");
  const [course, setCourse] = useState("B.Tech Computer Science");
  const [dueDate, setDueDate] = useState("2026-07-29T11:59:00");
  const [maxMarks, setMaxMarks] = useState(100);
  const [passingMarks, setPassingMarks] = useState(40);
  const [type, setType] = useState("Coding Project");
  const [instructions, setInstructions] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchAssignments = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/assignments");
      const json = await res.json();
      if (json.success) setAssignments(json.assignments);
    } catch (err) {
      toast({ title: "Fetch Failure", description: "Failed to load assignments database.", variant: "danger" });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAssignments();
  }, []);

  const handleCreate = async () => {
    if (!title || !dueDate) {
      toast({ title: "Validation Error", description: "Title and due date are required.", variant: "warning" });
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/assignments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, subjectCode, course, dueDate, maxMarks, passingMarks, type, instructions }),
      });
      const data = await res.json();
      if (data.success) {
        toast({ title: "Assignment Created", description: `Published task: ${title}`, variant: "success" });
        setShowAddModal(false);
        setTitle("");
        setDueDate("2026-07-29T11:59:00");
        setInstructions("");
        fetchAssignments();
      }
    } catch (err) {
      toast({ title: "Creation Failed", description: "Internal API call failed.", variant: "danger" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredAsgs = assignments.filter(asg => 
    asg.title.toLowerCase().includes(search.toLowerCase()) || 
    asg.subjectCode.toLowerCase().includes(search.toLowerCase())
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
              Assignments Manager
            </h1>
            <p className="text-xs text-text-secondary">
              Configure course syllabus project assignments, essays, and random group allocations.
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <Button size="sm" onClick={() => setShowAddModal(true)} className="flex items-center gap-1.5 font-bold text-xs">
            <Plus className="h-4 w-4" /> Create Assignment
          </Button>
        </div>
      </div>

      <div className="flex bg-background-site border border-border-site rounded-xl p-1 text-xs font-bold max-w-md relative items-center mb-4">
        <Search className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-text-secondary" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search assignments..."
          className="w-full pl-10 pr-4 py-2.5 text-xs bg-background-site border-none focus:outline-none focus:ring-0"
        />
      </div>

      {/* GRID LIST */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {isLoading ? (
          <div className="h-32 w-full bg-surface border rounded-xl shimmer col-span-2" />
        ) : filteredAsgs.map((asg) => (
          <AssignmentCard
            key={asg.id}
            title={asg.title}
            subject={asg.subjectCode}
            dueDate={asg.dueDate}
            maxMarks={asg.maxMarks}
            passingMarks={asg.passingMarks}
            type={asg.type}
            lateAllowed={true}
            onClick={() => toast({ title: asg.title, description: asg.facultyName })}
          />
        ))}
      </div>

      {/* CREATE MODAL */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Create New Assignment"
        size="md"
      >
        <div className="space-y-4 text-xs text-left font-semibold">
          
          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold text-text-secondary">Assignment Title *</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Web normalization project"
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
              <label className="text-[10px] uppercase font-bold text-text-secondary">Assignment Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full px-3 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none text-xs font-semibold text-text-primary"
              >
                <option value="Coding Project">Coding Project</option>
                <option value="Essay Presentation">Essay Presentation</option>
                <option value="Practical Lab session">Practical Lab session</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-1 col-span-2">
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
            <label className="text-[10px] uppercase font-bold text-text-secondary">Instructions & Guidelines</label>
            <textarea
              rows={2}
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              placeholder="Enter project directives..."
              className="w-full px-3.5 py-2 bg-background-site border border-border-site rounded-xl focus:outline-none resize-none"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" size="sm" onClick={() => setShowAddModal(false)}>
              Cancel
            </Button>
            <Button size="sm" onClick={handleCreate} isLoading={isSubmitting}>
              Publish Assignment
            </Button>
          </div>
        </div>
      </Modal>

    </div>
  );
}
