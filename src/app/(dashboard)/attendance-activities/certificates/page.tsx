"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Plus } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { CertificateCard } from "@/components/dashboard/attendance-widgets";

export default function CertificatesPage() {
  const router = useRouter();
  const { toast } = useToast();

  const [certificates, setCertificates] = useState([
    { id: "cert_1", name: "Rahul Sharma", activity: "AI Development Hackathon", certNumber: "CERT-ERP-10254" },
    { id: "cert_2", name: "Rahul Sharma", activity: "Advanced React 19 Workshop", certNumber: "CERT-ERP-10258" },
  ]);

  const handleDownload = async (activity: string) => {
    toast({ title: "Downloading Certificate", description: `Preparing PDF credential for "${activity}"...`, variant: "success" });
    try {
      const res = await fetch("/api/activity/certificate");
      const json = await res.json();
      if (json.success) {
        toast({ title: "PDF Ready", description: `Certificate number: ${json.certificateNum}`, variant: "success" });
      }
    } catch (e) {
      toast({ title: "Download Failed", description: "Internal API call failed.", variant: "danger" });
    }
  };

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
              Issue Certificates
            </h1>
            <p className="text-xs text-text-secondary">
              Review and print completion certificates, verified by secure QR links.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {certificates.map((c) => (
          <CertificateCard
            key={c.id}
            studentName={c.name}
            activityTitle={c.activity}
            certNumber={c.certNumber}
            onDownload={() => handleDownload(c.activity)}
          />
        ))}
      </div>

    </div>
  );
}
