"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Search } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { SubmissionCard, SubmissionViewer, EvaluationPanel } from "@/components/dashboard/homework-widgets";

interface Submission {
  id: string;
  studentName: string;
  title: string;
  type: string;
  submittedAt: string;
  status: string;
  fileName: string;
}

export default function SubmissionReviewPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [search, setSearch] = useState("");

  const [selectedSub, setSelectedSub] = useState<Submission | null>(null);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [submissions, setSubmissions] = useState<Submission[]>([
    { id: "sub_1", studentName: "Rahul Sharma", title: "Newtonian Physics Problems", type: "Homework", submittedAt: "2026-07-24 09:15 AM", status: "PENDING", fileName: "derivations_phy.pdf" },
    { id: "sub_2", studentName: "Priya Patel", title: "Web normalization algorithms", type: "Assignment", submittedAt: "2026-07-24 10:30 AM", status: "PENDING", fileName: "normalizer_module.zip" },
  ]);

  const handleReviewTrigger = (sub: Submission) => {
    setSelectedSub(sub);
    setShowReviewModal(true);
  };

  const handleGradeSubmit = async (marks: number, feedback: string) => {
    if (!selectedSub) return;
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/homework/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ submissionId: selectedSub.id, marks, feedback }),
      });
      const data = await res.json();
      if (data.success) {
        toast({ title: "Evaluation Complete", description: `Graded ${selectedSub.studentName} with score ${marks}`, variant: "success" });
        setSubmissions(prev => prev.map(s => s.id === selectedSub.id ? { ...s, status: "REVIEWED" } : s));
        setShowReviewModal(false);
      }
    } catch (err) {
      toast({ title: "Error", description: "Failed to submit review.", variant: "danger" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRequestResubmission = () => {
    if (!selectedSub) return;
    toast({ title: "Resubmission Flagged", description: `Requested revision from ${selectedSub.studentName}.`, variant: "info" });
    setSubmissions(prev => prev.map(s => s.id === selectedSub.id ? { ...s, status: "RESUBMISSION_REQUIRED" } : s));
    setShowReviewModal(false);
  };

  const filteredSubs = submissions.filter(s => 
    s.studentName.toLowerCase().includes(search.toLowerCase()) || 
    s.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 text-left select-none max-w-4xl mx-auto">
      
      {/* HEADER BAR */}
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
              Submission Review
            </h1>
            <p className="text-xs text-text-secondary">
              Review student worksheets, compare file versions, and assign final marks.
            </p>
          </div>
        </div>
      </div>

      <div className="flex bg-background-site border border-border-site rounded-xl p-1 text-xs font-bold max-w-md relative items-center mb-4">
        <Search className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-text-secondary" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search student or task title..."
          className="w-full pl-10 pr-4 py-2.5 text-xs bg-background-site border-none focus:outline-none focus:ring-0"
        />
      </div>

      {/* SUBMISSIONS LIST */}
      <div className="space-y-3.5">
        {filteredSubs.map((sub) => (
          <SubmissionCard
            key={sub.id}
            studentName={sub.studentName}
            fileName={sub.fileName}
            submittedAt={sub.submittedAt}
            status={sub.status}
            plagiarismScore={12}
            version={1}
            onReview={() => handleReviewTrigger(sub)}
          />
        ))}
      </div>

      {/* REVIEW MODAL */}
      <Modal
        isOpen={showReviewModal}
        onClose={() => setShowReviewModal(false)}
        title="Grade Submission File"
        size="lg"
      >
        {selectedSub && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-left font-semibold">
            
            <div className="md:col-span-2 space-y-4">
              <SubmissionViewer 
                fileName={selectedSub.fileName} 
                fileSize="1.5 MB" 
              />
            </div>

            <div className="space-y-4 border-l border-border-site/60 pl-0 md:pl-4">
              <EvaluationPanel
                maxPoints={100}
                isSubmitting={isSubmitting}
                onSubmit={handleGradeSubmit}
              />

              <div className="pt-2 border-t border-border-site/60 text-right select-none font-bold">
                <button onClick={handleRequestResubmission} className="text-danger hover:underline cursor-pointer">
                  Request resubmission
                </button>
              </div>
            </div>

          </div>
        )}
      </Modal>

    </div>
  );
}
