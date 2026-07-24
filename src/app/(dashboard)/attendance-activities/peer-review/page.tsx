"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { PeerReviewCard } from "@/components/dashboard/attendance-widgets";

export default function PeerReviewPage() {
  const router = useRouter();
  const { toast } = useToast();

  const handlePeerReview = (score: number) => {
    toast({
      title: "Peer Review Submitted",
      description: `Classmate rated with score ${score}% anonymously.`,
      variant: "success",
    });
  };

  const classmates = [
    { id: "std_2", name: "Priya Patel" },
    { id: "std_3", name: "Amit Singh" },
  ];

  return (
    <div className="space-y-6 text-left select-none max-w-xl mx-auto">
      <div className="flex items-center gap-3 border-b border-border-site/60 pb-5">
        <button
          onClick={() => router.push("/attendance-activities/dashboard")}
          className="p-2 rounded-xl border hover:bg-background-site text-text-secondary hover:text-text-primary cursor-pointer transition-premium"
        >
          <ArrowLeft className="h-4.5 w-4.5" />
        </button>
        <div>
          <h1 className="text-xl font-black tracking-tight text-text-primary">
            Peer Review Ratings
          </h1>
          <p className="text-xs text-text-secondary">
            Score classmate activities teamwork, knowledge shares, and visual layouts.
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {classmates.map((student) => (
          <PeerReviewCard
            key={student.id}
            studentName={student.name}
            onReview={handlePeerReview}
          />
        ))}
      </div>
    </div>
  );
}
