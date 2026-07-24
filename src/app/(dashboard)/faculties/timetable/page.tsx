"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function TimetableSchedulePage() {
  const router = useRouter();

  const mockSlots = [
    { day: "Monday", slots: [
      { time: "09:00 AM - 10:00 AM", sub: "CS101", room: "Room 4A", faculty: "Dr. Ananya Sen" },
      { time: "11:00 AM - 01:00 PM", sub: "CS101L", room: "CS Lab 2", faculty: "Dr. Ananya Sen" },
    ]},
    { day: "Tuesday", slots: [
      { time: "10:00 AM - 11:00 AM", sub: "MA102", room: "Room 3C", faculty: "Prof. Rajesh Kumar" },
    ]},
    { day: "Wednesday", slots: [
      { time: "09:00 AM - 10:00 AM", sub: "CS101", room: "Room 4A", faculty: "Dr. Ananya Sen" },
    ]},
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
            Timetable Schedule
          </h1>
          <p className="text-xs text-text-secondary">
            Oversee weekly lecture slots and classroom availability parameters.
          </p>
        </div>
      </div>

      <div className="space-y-5">
        {mockSlots.map((dayPlan, idx) => (
          <Card key={idx} className="p-4">
            <h3 className="text-xs font-black text-primary border-b pb-2 mb-3.5 select-none">{dayPlan.day} Schedule</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {dayPlan.slots.map((s, i) => (
                <div key={i} className="flex justify-between items-center p-3.5 bg-background-site/45 border border-border-site/60 rounded-xl text-xs">
                  <div>
                    <div className="font-bold text-text-primary flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-text-secondary" /> {s.time}
                    </div>
                    <div className="text-[10px] text-text-secondary mt-1 font-semibold">
                      Subject: <span className="font-bold text-text-primary">{s.sub}</span> • Room: <span className="font-bold text-text-primary">{s.room}</span>
                    </div>
                  </div>
                  <span className="font-extrabold text-secondary font-mono bg-secondary/5 px-2 py-0.5 rounded border border-secondary/15">
                    {s.faculty.split(" ")[1]}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
