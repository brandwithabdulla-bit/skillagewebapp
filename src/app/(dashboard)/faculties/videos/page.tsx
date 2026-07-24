"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Video, Search, Plus } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

export default function RecordedClassesPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [search, setSearch] = useState("");

  const mockVideos = [
    { title: "Introduction to Artificial Intelligence", subject: "CS101", course: "B.Tech Computer Science", duration: "45 mins", ytId: "aIp8n1xZg7A", date: "Jul 12, 2026", status: "PUBLISHED" },
    { title: "Calculus Limits & Continuity Part 2", subject: "MA102", course: "B.Tech Electrical Eng", duration: "55 mins", ytId: "bYp8n2xZg8B", date: "Jul 15, 2026", status: "PUBLISHED" },
  ];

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
            Recorded Classes
          </h1>
          <p className="text-xs text-text-secondary">
            Manage course video lecture uploads on LMS.
          </p>
        </div>
      </div>

      <div className="flex bg-background-site border border-border-site rounded-xl p-1 text-xs font-bold max-w-md relative items-center mb-4">
        <Search className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-text-secondary" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search videos by title..."
          className="w-full pl-10 pr-4 py-2.5 text-xs bg-background-site border-none focus:outline-none focus:ring-0"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {mockVideos.map((video, idx) => (
          <Card key={idx} className="p-4 hover:shadow-soft text-left relative overflow-hidden">
            <div className="flex items-center gap-3 pb-3 border-b border-border-site/55">
              <div className="p-2 rounded-xl bg-primary/5 text-primary border border-primary/10">
                <Video className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs font-black text-text-primary truncate max-w-[200px]">{video.title}</h4>
                <span className="text-[10px] text-text-secondary font-semibold">{video.course}</span>
              </div>
            </div>
            
            <div className="mt-4 space-y-2 text-[11px] font-semibold text-text-secondary">
              <div className="flex justify-between">
                <span>Duration:</span>
                <span className="font-bold text-text-primary">{video.duration}</span>
              </div>
              <div className="flex justify-between">
                <span>Subject Mapping:</span>
                <span className="font-bold text-text-primary">{video.subject}</span>
              </div>
              <div className="flex justify-between pt-1 border-t border-border-site/35">
                <span>YouTube ID:</span>
                <span className="font-mono text-secondary font-bold">{video.ytId}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
