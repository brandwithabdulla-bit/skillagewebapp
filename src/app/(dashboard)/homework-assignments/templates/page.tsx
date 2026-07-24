"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, BookOpen, Copy } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

export default function TemplatesPage() {
  const router = useRouter();
  const { toast } = useToast();

  const mockTemplates = [
    { title: "React State Management template", subject: "CS101", desc: "Basic boilerplate tasks using React useState & inputs validations." },
    { title: "Double Integral Calculus layout", subject: "MA102", desc: "Blank template representing polar coordinates derivations." },
  ];

  const handleDuplicate = (title: string) => {
    toast({ title: "Template Cloned", description: `Duplicated "${title}" as a new draft.`, variant: "success" });
  };

  return (
    <div className="space-y-6 text-left select-none max-w-4xl mx-auto">
      <div className="flex items-center gap-3 border-b border-border-site/60 pb-5">
        <button
          onClick={() => router.push("/homework-assignments/dashboard")}
          className="p-2 rounded-xl border hover:bg-background-site text-text-secondary hover:text-text-primary cursor-pointer transition-premium"
        >
          <ArrowLeft className="h-4.5 w-4.5" />
        </button>
        <div>
          <h1 className="text-xl font-black tracking-tight text-text-primary">
            Homework Templates
          </h1>
          <p className="text-xs text-text-secondary">
            Reuse pre-formatted worksheets and assignments templates to save time.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {mockTemplates.map((item, idx) => (
          <Card key={idx} className="p-4 hover:shadow-soft text-left flex flex-col justify-between h-44">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-primary/5 border text-primary">
                <BookOpen className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs font-black text-text-primary leading-snug">{item.title}</h4>
                <p className="text-[9.5px] text-text-secondary mt-1 uppercase font-bold tracking-wide">Subject: {item.subject}</p>
                <p className="text-[10px] text-text-secondary mt-1 leading-relaxed">{item.desc}</p>
              </div>
            </div>
            <div className="pt-3 border-t border-border-site/55 flex justify-end">
              <Button size="sm" onClick={() => handleDuplicate(item.title)} className="text-[10px] h-8.5 font-bold flex items-center gap-1.5">
                <Copy className="h-3.5 w-3.5" /> Use Template
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
