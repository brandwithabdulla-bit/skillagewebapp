"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, QrCode } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { QRAttendanceModal } from "@/components/dashboard/attendance-widgets";

export default function QRAttendanceGeneratorPage() {
  const router = useRouter();
  const { toast } = useToast();

  const [subjectCode, setSubjectCode] = useState("CS101");
  const [classroom, setClassroom] = useState("Room 4A");
  const [expiryMinutes, setExpiryMinutes] = useState(5);
  const [isInitializing, setIsInitializing] = useState(false);

  const [showQRModal, setShowQRModal] = useState(false);
  const [sessionData, setSessionData] = useState<any>(null);

  const handleStartSession = async () => {
    setIsInitializing(true);
    try {
      const res = await fetch("/api/attendance/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ facultyId: "fac_2", subjectCode, classroom, expiryMinutes }),
      });
      const data = await res.json();
      if (data.success) {
        setSessionData(data.session);
        setShowQRModal(true);
        toast({ title: "Session Active", description: "QR Code is now ready for scanning.", variant: "success" });
      }
    } catch (e) {
      toast({ title: "Failed", description: "Error starting session.", variant: "danger" });
    } finally {
      setIsInitializing(false);
    }
  };

  return (
    <div className="space-y-6 text-left select-none max-w-xl mx-auto">
      
      {/* HEADER BAR */}
      <div className="flex items-center gap-3 border-b border-border-site/60 pb-5">
        <button
          onClick={() => router.push("/attendance-activities/dashboard")}
          className="p-2 rounded-xl border hover:bg-background-site text-text-secondary hover:text-text-primary cursor-pointer transition-premium"
        >
          <ArrowLeft className="h-4.5 w-4.5" />
        </button>
        <div>
          <h1 className="text-xl font-black tracking-tight text-text-primary">
            QR Attendance Session
          </h1>
          <p className="text-xs text-text-secondary">
            Generate location-validated scanner tokens for student check-ins.
          </p>
        </div>
      </div>

      <Card className="p-6 space-y-4 text-xs font-semibold text-text-secondary">
        
        <div className="space-y-1">
          <label className="text-[10px] uppercase font-bold text-text-secondary">Subject Lesson</label>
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

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold text-text-secondary">Room Venue</label>
            <select
              value={classroom}
              onChange={(e) => setClassroom(e.target.value)}
              className="w-full px-3 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none text-xs font-semibold text-text-primary"
            >
              <option value="Room 4A">Room 4A</option>
              <option value="CS Lab 2">CS Lab 2</option>
              <option value="Main Auditorium">Main Auditorium</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold text-text-secondary">Expiry Window (Minutes)</label>
            <input
              type="number"
              value={expiryMinutes}
              onChange={(e) => setExpiryMinutes(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none text-xs text-text-primary"
            />
          </div>
        </div>

        <Button size="sm" onClick={handleStartSession} isLoading={isInitializing} className="w-full font-bold flex items-center justify-center gap-1.5 pt-1">
          <QrCode className="h-4.5 w-4.5" /> Initialize QR Session
        </Button>

      </Card>

      {/* REUSABLE QR MODAL */}
      {sessionData && (
        <QRAttendanceModal
          isOpen={showQRModal}
          onClose={() => setShowQRModal(false)}
          token={sessionData.qrCodeToken}
          expiryTime={sessionData.expiryTime}
        />
      )}

    </div>
  );
}
