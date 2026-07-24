"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Award } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { LeaderboardWidget } from "@/components/dashboard/attendance-widgets";

interface Standing {
  rank: number;
  studentName: string;
  dept: string;
  hours: number;
  score: number;
}

export default function LeaderboardPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [standings, setStandings] = useState<Standing[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadStandings() {
      try {
        const res = await fetch("/api/activity/leaderboard");
        const json = await res.json();
        if (json.success) setStandings(json.leaderboard);
      } catch (err) {
        toast({ title: "Fetch Failure", description: "Failed to load leaderboard.", variant: "danger" });
      } finally {
        setIsLoading(false);
      }
    }
    loadStandings();
  }, [toast]);

  return (
    <div className="space-y-6 text-left select-none max-w-4xl mx-auto">
      
      {/* HEADER CONTROLS */}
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
              Standings Leaderboard
            </h1>
            <p className="text-xs text-text-secondary">
              Review top performing students rank, total credited seminar hours, and average grades.
            </p>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="h-32 w-full bg-surface border rounded-xl shimmer" />
      ) : (
        <LeaderboardWidget standings={standings} />
      )}

    </div>
  );
}
