"use client";

import React, { useState, useEffect } from "react";
import { 
  BookOpen, FileSpreadsheet, Clock, AlertTriangle, FileText, CheckCircle2, 
  Paperclip, ArrowRight, User, Plus, Award, BarChart3, HelpCircle, X, Shield, RefreshCw 
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { cn } from "@/lib/utils";

// 1. Status Badge
export function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    DRAFT: "bg-text-secondary/10 border-border-site text-text-secondary",
    PENDING: "bg-warning/15 border-warning/30 text-warning",
    SUBMITTED: "bg-primary/10 border-primary/20 text-primary",
    LATE: "bg-danger/15 border-danger/35 text-danger",
    REVIEWED: "bg-success/15 border-success/30 text-success",
    APPROVED: "bg-success/15 border-success/30 text-success",
    REJECTED: "bg-danger/15 border-danger/35 text-danger",
    RESUBMISSION_REQUIRED: "bg-warning/15 border-warning/30 text-warning",
    COMPLETED: "bg-success/15 border-success/30 text-success",
  };

  return (
    <span className={cn(
      "px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase border tracking-wider",
      styles[status] || "bg-text-secondary/15 border-border-site text-text-secondary"
    )}>
      {status.replace("_", " ")}
    </span>
  );
}

// 2. Deadline Countdown
export function DeadlineCountdown({ targetDateString }: { targetDateString: string }) {
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    function calculate() {
      const difference = +new Date(targetDateString) - +new Date();
      if (difference <= 0) {
        setTimeLeft("Deadline Passed");
        return;
      }
      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((difference / 1000 / 60) % 60);

      if (days > 0) {
        setTimeLeft(`${days}d ${hours}h remaining`);
      } else {
        setTimeLeft(`${hours}h ${mins}m remaining`);
      }
    }
    calculate();
    const interval = setInterval(calculate, 60000);
    return () => clearInterval(interval);
  }, [targetDateString]);

  const isWarning = timeLeft.includes("remaining") && !timeLeft.includes("d");

  return (
    <div className={cn(
      "flex items-center gap-1.5 text-[10.5px] font-bold font-mono",
      isWarning ? "text-danger" : "text-text-secondary"
    )}>
      <Clock className="h-3.5 w-3.5" />
      <span>{timeLeft}</span>
    </div>
  );
}

// 3. Attachment Gallery
export function AttachmentGallery({ 
  attachments 
}: { 
  attachments: { name: string; size?: string; url?: string; type?: string }[] 
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
      {attachments.map((file, idx) => (
        <div 
          key={idx} 
          className="p-3 bg-background-site border border-border-site rounded-xl flex items-center justify-between gap-3 text-xs font-semibold hover:border-border-site/90 transition-premium"
        >
          <div className="flex items-center gap-2.5 truncate">
            <Paperclip className="h-4 w-4 text-text-secondary flex-shrink-0" />
            <div className="truncate">
              <span className="text-text-primary block truncate font-bold text-[11px]">{file.name}</span>
              {file.size && <span className="text-[9.5px] text-text-secondary font-mono">{file.size}</span>}
            </div>
          </div>
          <button 
            onClick={() => window.open(file.url || "#")}
            className="text-[9px] font-extrabold uppercase text-secondary hover:underline flex-shrink-0"
          >
            Open File
          </button>
        </div>
      ))}
    </div>
  );
}

// 4. Homework Card
export function HomeworkCard({ 
  title, 
  subject, 
  dueDate, 
  maxMarks, 
  difficulty, 
  priority, 
  status, 
  attachments = [],
  onClick 
}: { 
  title: string; 
  subject: string; 
  dueDate: string; 
  maxMarks: number; 
  difficulty: string; 
  priority: string; 
  status: string; 
  attachments?: any[];
  onClick?: () => void;
}) {
  return (
    <Card 
      onClick={onClick}
      className={cn(
        "p-5 hover:shadow-soft text-left relative overflow-hidden transition-premium border-border-site/70 cursor-pointer",
        onClick && "hover:-translate-y-0.5"
      )}
    >
      <div className="flex items-center justify-between pb-3 border-b border-border-site/50 gap-4">
        <div className="flex items-center gap-3 truncate">
          <div className="p-2.5 rounded-xl bg-primary/5 text-primary border border-primary/10 flex-shrink-0">
            <BookOpen className="h-5.5 w-5.5" />
          </div>
          <div className="truncate">
            <h3 className="text-sm font-black text-text-primary truncate tracking-tight">{title}</h3>
            <span className="text-[10px] uppercase font-bold text-text-secondary font-mono">{subject}</span>
          </div>
        </div>
        <StatusBadge status={status} />
      </div>
      
      <div className="mt-4 space-y-2.5 text-[11px] font-semibold text-text-secondary">
        <div className="flex justify-between items-center">
          <span>Deadline:</span>
          <DeadlineCountdown targetDateString={dueDate} />
        </div>
        <div className="flex justify-between">
          <span>Max Marks:</span>
          <span className="font-bold text-text-primary font-mono">{maxMarks} Marks</span>
        </div>
        <div className="flex justify-between items-center pt-1.5 border-t border-border-site/35">
          <div className="flex gap-1.5">
            <span className={cn(
              "px-1.5 py-0.5 rounded text-[8px] font-extrabold uppercase border",
              difficulty === "Hard" ? "bg-danger/5 border-danger/15 text-danger" :
              difficulty === "Medium" ? "bg-warning/5 border-warning/15 text-warning" :
              "bg-success/5 border-success/15 text-success"
            )}>
              {difficulty}
            </span>
            <span className="px-1.5 py-0.5 rounded text-[8px] font-extrabold uppercase border bg-background-site text-text-secondary">
              {priority}
            </span>
          </div>
          {attachments.length > 0 && (
            <span className="text-[10px] font-bold text-secondary">
              {attachments.length} attachment(s)
            </span>
          )}
        </div>
      </div>
    </Card>
  );
}

// 5. Assignment Card
export function AssignmentCard({ 
  title, 
  subject, 
  dueDate, 
  maxMarks, 
  passingMarks, 
  type, 
  lateAllowed,
  onClick 
}: { 
  title: string; 
  subject: string; 
  dueDate: string; 
  maxMarks: number; 
  passingMarks: number; 
  type: string; 
  lateAllowed: boolean;
  onClick?: () => void;
}) {
  return (
    <Card 
      onClick={onClick}
      className={cn(
        "p-5 hover:shadow-soft text-left relative overflow-hidden transition-premium border-border-site/70 cursor-pointer",
        onClick && "hover:-translate-y-0.5"
      )}
    >
      <div className="flex items-center justify-between pb-3 border-b border-border-site/55 gap-4">
        <div className="flex items-center gap-3 truncate">
          <div className="p-2.5 rounded-xl bg-secondary/5 text-secondary border border-secondary/10 flex-shrink-0">
            <FileSpreadsheet className="h-5.5 w-5.5" />
          </div>
          <div className="truncate">
            <h3 className="text-sm font-black text-text-primary truncate tracking-tight">{title}</h3>
            <span className="text-[10px] uppercase font-bold text-text-secondary font-mono">{subject} • {type}</span>
          </div>
        </div>
      </div>
      
      <div className="mt-4 space-y-2.5 text-[11px] font-semibold text-text-secondary">
        <div className="flex justify-between items-center">
          <span>Schedules:</span>
          <DeadlineCountdown targetDateString={dueDate} />
        </div>
        <div className="flex justify-between font-mono">
          <span>Max / Passing score:</span>
          <span className="text-text-primary font-bold">{maxMarks} / <span className="text-danger">{passingMarks} marks</span></span>
        </div>
        <div className="flex justify-between items-center pt-1.5 border-t border-border-site/35 text-[9.5px]">
          <span>Late submissions policy:</span>
          <span className={cn(
            "font-extrabold uppercase",
            lateAllowed ? "text-success" : "text-danger"
          )}>
            {lateAllowed ? "Allowed" : "Blocked"}
          </span>
        </div>
      </div>
    </Card>
  );
}

// 6. Submission Card
export function SubmissionCard({ 
  studentName, 
  fileName, 
  submittedAt, 
  status, 
  plagiarismScore, 
  version, 
  onReview 
}: { 
  studentName: string; 
  fileName: string; 
  submittedAt: string; 
  status: string; 
  plagiarismScore?: number; 
  version: number; 
  onReview?: () => void;
}) {
  return (
    <Card className="p-4 hover:shadow-soft text-left border-border-site/70">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 text-xs font-semibold">
        
        <div className="flex items-center gap-3.5 truncate">
          <div className="p-2.5 rounded-xl bg-primary/5 text-primary border border-primary/10 flex-shrink-0">
            <User className="h-5 w-5" />
          </div>
          <div className="truncate">
            <h4 className="text-xs font-black text-text-primary leading-tight truncate">{studentName}</h4>
            <p className="text-[10px] text-text-secondary mt-1 truncate">
              File: <span className="font-bold text-text-primary truncate">{fileName}</span>
            </p>
            <p className="text-[9.5px] text-text-secondary mt-0.5 font-mono">Submitted: {submittedAt} • Ver {version}</p>
          </div>
        </div>

        <div className="flex items-center gap-3.5 select-none flex-shrink-0">
          {plagiarismScore !== undefined && (
            <div className={cn(
              "px-2 py-0.5 rounded text-[9px] font-extrabold uppercase border flex items-center gap-1",
              plagiarismScore > 20 ? "bg-danger/5 border-danger/15 text-danger" : "bg-success/5 border-success/15 text-success"
            )}>
              <Shield className="h-3 w-3" /> Orig: {100 - plagiarismScore}%
            </div>
          )}
          
          <StatusBadge status={status} />

          {onReview && (
            <Button size="sm" onClick={onReview} className="h-8 text-[9px] font-bold">
              Review File
            </Button>
          )}
        </div>

      </div>
    </Card>
  );
}

// 7. Version History
export function VersionHistory({ 
  versions 
}: { 
  versions: { versionNumber: number; fileName: string; submittedAt: string; size: string }[] 
}) {
  return (
    <div className="space-y-2 text-left">
      <span className="text-[10px] uppercase font-bold text-text-secondary block">Submission Version History</span>
      {versions.map((ver, idx) => (
        <div 
          key={idx} 
          className="p-3 bg-background-site/70 border border-border-site rounded-xl flex items-center justify-between text-xs font-semibold"
        >
          <div>
            <span className="text-text-primary block font-bold">Version {ver.versionNumber} ({ver.fileName})</span>
            <span className="text-[9.5px] text-text-secondary font-mono">Submitted: {ver.submittedAt}</span>
          </div>
          <span className="text-[10px] font-mono text-text-secondary">{ver.size}</span>
        </div>
      ))}
    </div>
  );
}

// 8. Submission Timeline
export function SubmissionTimeline({ 
  milestones 
}: { 
  milestones: { status: string; details: string; timestamp: string }[] 
}) {
  return (
    <div className="relative pl-6 space-y-5 text-left select-none">
      <div className="absolute left-[9px] top-1.5 bottom-1.5 w-px bg-border-site/75" />
      
      {milestones.map((mile, idx) => (
        <div key={idx} className="relative">
          <div className="absolute -left-[22px] top-1 h-3.5 w-3.5 rounded-full border-2 border-surface bg-primary" />
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black text-text-primary">{mile.status}</span>
              <span className="text-[9px] text-text-secondary font-mono">{mile.timestamp}</span>
            </div>
            <p className="text-[10px] text-text-secondary mt-0.5 leading-relaxed font-semibold">
              {mile.details}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

// 9. Feedback Card
export function FeedbackCard({ 
  authorName, 
  authorRole, 
  text, 
  timestamp 
}: { 
  authorName: string; 
  authorRole: string; 
  text: string; 
  timestamp: string;
}) {
  return (
    <div className="p-4 bg-background-site/60 border border-border-site/70 rounded-xl space-y-2 text-left">
      <div className="flex justify-between items-center text-[10px] font-bold">
        <span className="text-text-primary">{authorName} ({authorRole})</span>
        <span className="text-text-secondary font-mono">{timestamp}</span>
      </div>
      <p className="text-[11px] leading-relaxed text-text-secondary italic">
        "{text}"
      </p>
    </div>
  );
}

// 10. Rubric Builder
export function RubricBuilder({ 
  criteria, 
  onChange 
}: { 
  criteria: { title: string; maxPoints: number; weightage: number }[]; 
  onChange: (criteria: any[]) => void;
}) {
  const [critList, setCritList] = useState(criteria);

  const addCriteria = () => {
    const updated = [...critList, { title: "New Criteria", maxPoints: 10, weightage: 0.1 }];
    setCritList(updated);
    onChange(updated);
  };

  const updateCriteria = (idx: number, field: string, val: any) => {
    const updated = critList.map((c, i) => i === idx ? { ...c, [field]: val } : c);
    setCritList(updated);
    onChange(updated);
  };

  const removeCriteria = (idx: number) => {
    const updated = critList.filter((_, i) => i !== idx);
    setCritList(updated);
    onChange(updated);
  };

  const totalPoints = critList.reduce((acc, c) => acc + Number(c.maxPoints), 0);

  return (
    <div className="space-y-4 text-left">
      <div className="flex justify-between items-center pb-2 border-b">
        <span className="text-[10px] uppercase font-bold text-text-secondary">Rubric Grading Criteria</span>
        <span className="text-[10.5px] font-bold text-primary font-mono">Total Points: {totalPoints} pts</span>
      </div>

      <div className="space-y-3">
        {critList.map((crit, idx) => (
          <div key={idx} className="p-3 bg-background-site border rounded-xl space-y-3 relative">
            <button 
              onClick={() => removeCriteria(idx)}
              className="absolute top-2.5 right-2.5 text-text-secondary hover:text-danger cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="space-y-1">
                <label className="text-[9px] uppercase font-bold text-text-secondary">Criteria Name</label>
                <input
                  value={crit.title}
                  onChange={(e) => updateCriteria(idx, "title", e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-surface border rounded-lg"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-[9px] uppercase font-bold text-text-secondary">Max Pts</label>
                  <input
                    type="number"
                    value={crit.maxPoints}
                    onChange={(e) => updateCriteria(idx, "maxPoints", Number(e.target.value))}
                    className="w-full px-2 py-1.5 bg-surface border rounded-lg text-right"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] uppercase font-bold text-text-secondary">Weight (%)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={crit.weightage}
                    onChange={(e) => updateCriteria(idx, "weightage", Number(e.target.value))}
                    className="w-full px-2 py-1.5 bg-surface border rounded-lg text-right"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Button size="sm" onClick={addCriteria} variant="outline" className="w-full text-[10px] font-bold flex items-center justify-center gap-1.5">
        <Plus className="h-3.5 w-3.5" /> Add Evaluation Criteria
      </Button>
    </div>
  );
}

// 11. Rubric Table
export function RubricTable({ 
  criteria, 
  scores, 
  onScoreChange 
}: { 
  criteria: { title: string; maxPoints: number; weightage: number }[]; 
  scores: Record<string, number>; 
  onScoreChange?: (title: string, score: number) => void;
}) {
  return (
    <div className="overflow-x-auto w-full border rounded-xl bg-background-site/35 select-none">
      <table className="w-full text-xs text-text-primary border-collapse">
        <thead>
          <tr className="bg-background-site/70 border-b text-[9.5px] uppercase font-bold text-text-secondary text-left">
            <th className="p-3 w-1/2">Criteria</th>
            <th className="p-3 text-right">Max Pts</th>
            <th className="p-3 text-right">Weight</th>
            <th className="p-3 text-right w-24">Award Score</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {criteria.map((crit, idx) => (
            <tr key={idx} className="hover:bg-background-site/30">
              <td className="p-3 font-bold text-text-primary">{crit.title}</td>
              <td className="p-3 text-right font-mono text-text-secondary">{crit.maxPoints}</td>
              <td className="p-3 text-right font-mono text-text-secondary">{crit.weightage * 100}%</td>
              <td className="p-3 text-right">
                <input
                  type="number"
                  disabled={!onScoreChange}
                  value={scores[crit.title] ?? 0}
                  onChange={(e) => onScoreChange?.(crit.title, Number(e.target.value))}
                  className="w-16 px-2 py-1 bg-surface border rounded text-right font-mono text-xs font-bold"
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// 12. Submission Viewer
export function SubmissionViewer({ 
  fileName, 
  fileSize, 
  url 
}: { 
  fileName: string; 
  fileSize: string; 
  url?: string;
}) {
  return (
    <Card className="border border-border-site/70 relative overflow-hidden bg-background-site/45">
      <div className="p-4 bg-background-site/70 border-b border-border-site flex items-center justify-between text-xs font-bold">
        <span className="text-text-primary flex items-center gap-1.5">
          <FileText className="h-4.5 w-4.5 text-text-secondary" /> {fileName} ({fileSize})
        </span>
        <button 
          onClick={() => window.open(url || "#")}
          className="text-secondary hover:underline cursor-pointer"
        >
          View Fullscreen
        </button>
      </div>
      <CardContent className="h-96 flex flex-col items-center justify-center text-center gap-3.5 p-6 bg-surface">
        <div className="p-4.5 rounded-full bg-primary/5 text-primary border">
          <FileText className="h-10 w-10" />
        </div>
        <div>
          <h4 className="text-sm font-black text-text-primary">No inline sandbox browser preview</h4>
          <p className="text-[10px] text-text-secondary mt-1 max-w-sm leading-relaxed">
            Directly download the file or connect to institutional cloud buckets (Google Drive/Teams) to view submissions.
          </p>
        </div>
        <Button size="sm" onClick={() => window.open(url || "#")} className="h-8.5 font-bold">
          Download Workbook
        </Button>
      </CardContent>
    </Card>
  );
}

// 13. Evaluation Panel
export function EvaluationPanel({ 
  maxPoints, 
  onSubmit, 
  isSubmitting 
}: { 
  maxPoints: number; 
  onSubmit: (marks: number, feedback: string) => void; 
  isSubmitting: boolean;
}) {
  const [marks, setMarks] = useState(String(maxPoints));
  const [feedback, setFeedback] = useState("");

  const handleSubmit = () => {
    onSubmit(Number(marks), feedback);
  };

  return (
    <div className="space-y-4 text-xs text-left font-semibold">
      <div className="space-y-1">
        <label className="text-[10px] uppercase font-bold text-text-secondary">Award Score *</label>
        <div className="flex items-center gap-2">
          <input
            type="number"
            value={marks}
            onChange={(e) => setMarks(e.target.value)}
            className="w-24 px-3 py-2.5 bg-background-site border rounded-xl text-right font-mono font-bold"
          />
          <span className="text-text-secondary font-bold font-mono">/ {maxPoints} Max pts</span>
        </div>
      </div>

      <div className="space-y-1">
        <label className="text-[10px] uppercase font-bold text-text-secondary">Evaluation Remarks *</label>
        <textarea
          rows={3}
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          placeholder="Excellent work, step derivations are correct..."
          className="w-full px-3.5 py-2.5 bg-background-site border rounded-xl focus:outline-none resize-none"
        />
      </div>

      <Button size="sm" onClick={handleSubmit} isLoading={isSubmitting} className="w-full font-bold">
        Complete Grading
      </Button>
    </div>
  );
}
