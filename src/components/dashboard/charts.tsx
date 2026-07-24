"use client";

import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { BarChart3, Download, Maximize2, Minimize2, Calendar, FileDown, AreaChart, LineChart, PieChart } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

interface ChartContainerProps {
  title: string;
  description: string;
  children: React.ReactNode;
  onDateChange?: (range: string) => void;
  onDownload?: () => void;
}

export function ChartContainer({
  title,
  description,
  children,
  onDateChange,
  onDownload,
}: ChartContainerProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [dateRange, setDateRange] = useState("6M");
  const chartRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const handleDownload = () => {
    if (onDownload) {
      onDownload();
      return;
    }

    // Default download logic: Serialize the inner SVG to a file and trigger download
    try {
      const svgEl = chartRef.current?.querySelector("svg");
      if (!svgEl) throw new Error("No SVG chart found.");

      const svgString = new XMLSerializer().serializeToString(svgEl);
      const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
      const svgUrl = URL.createObjectURL(svgBlob);
      const downloadLink = document.createElement("a");
      downloadLink.href = svgUrl;
      downloadLink.download = `${title.toLowerCase().replace(/ /g, "_")}_chart.svg`;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
      URL.revokeObjectURL(svgUrl);

      toast({
        title: "Chart Exported",
        description: `Downloaded ${title} chart as vector SVG.`,
        variant: "success",
      });
    } catch (err) {
      toast({
        title: "Export Error",
        description: "Failed to download chart vector.",
        variant: "danger",
      });
    }
  };

  const handleDateSelect = (range: string) => {
    setDateRange(range);
    if (onDateChange) onDateChange(range);
    toast({
      title: "Chart Refreshed",
      description: `Analytics filter updated to: ${range === "7D" ? "Last 7 Days" : range === "30D" ? "Last 30 Days" : "Last 6 Months"}.`,
      variant: "info",
    });
  };

  return (
    <>
      <Card ref={chartRef} className="h-full flex flex-col justify-between group">
        <CardHeader className="pb-2 border-0 mb-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="text-left">
            <CardTitle className="text-xs font-extrabold uppercase tracking-wider text-text-secondary">
              {title}
            </CardTitle>
            <CardDescription>{description}</CardDescription>
          </div>

          {/* Action Toolbar */}
          <div className="flex items-center gap-2 select-none">
            {/* Date Filters */}
            <div className="flex bg-background-site border border-border-site rounded-xl p-1 text-[10px] font-bold">
              {["7D", "30D", "6M"].map((opt) => (
                <button
                  key={opt}
                  onClick={() => handleDateSelect(opt)}
                  className={cn(
                    "px-2.5 py-1 rounded-lg cursor-pointer transition-premium",
                    dateRange === opt
                      ? "bg-surface text-primary shadow-soft dark:bg-primary dark:text-white"
                      : "text-text-secondary hover:text-text-primary"
                  )}
                >
                  {opt}
                </button>
              ))}
            </div>

            {/* Downloader */}
            <button
              onClick={handleDownload}
              className="p-1.5 rounded-xl border border-border-site hover:bg-background-site text-text-secondary hover:text-text-primary cursor-pointer transition-premium"
              title="Download vector SVG"
            >
              <Download className="h-3.5 w-3.5" />
            </button>

            {/* Fullscreen Expansion */}
            <button
              onClick={() => setIsFullscreen(true)}
              className="p-1.5 rounded-xl border border-border-site hover:bg-background-site text-text-secondary hover:text-text-primary cursor-pointer transition-premium"
              title="Toggle Fullscreen"
            >
              <Maximize2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </CardHeader>

        <CardContent className="mt-4 flex-1 flex items-center justify-center min-h-[220px]">
          {children}
        </CardContent>
      </Card>

      {/* Fullscreen Expansion Modal Overlay */}
      <Modal
        isOpen={isFullscreen}
        onClose={() => setIsFullscreen(false)}
        title={title}
        size="lg"
      >
        <div className="space-y-4">
          <p className="text-xs text-text-secondary -mt-2">{description}</p>
          <div className="w-full h-[350px] bg-background-site/40 border border-border-site/70 rounded-xl p-6 flex items-center justify-center select-none">
            {children}
          </div>
          <div className="flex justify-end gap-3 pt-3 border-t border-border-site">
            <Button variant="outline" size="sm" onClick={handleDownload} className="flex items-center gap-1.5">
              <FileDown className="h-4 w-4" /> Download SVG
            </Button>
            <Button size="sm" onClick={() => setIsFullscreen(false)} className="flex items-center gap-1.5">
              <Minimize2 className="h-4 w-4" /> Close Zoom
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}

// ---------------- SVG CHART IMPLEMENTATIONS ----------------

interface DataPoint {
  month?: string;
  week?: string;
  label?: string;
  value?: number;
  count?: number;
  rate?: number;
  collection?: number;
  outstanding?: number;
  students?: number;
  hours?: number;
  dept?: string;
  name?: string;
  category?: string;
}

// A. Area Chart (Student Growth / Revenues)
export function SVGAreaChart({ data, type = "growth" }: { data: DataPoint[]; type?: "growth" | "revenue" }) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  return (
    <div className="w-full h-full flex flex-col justify-between">
      <div className="relative w-full h-[200px]">
        <svg className="w-full h-full" viewBox="0 0 500 200" preserveAspectRatio="none">
          {/* Grid lines */}
          {[0, 50, 100, 150, 180].map((y) => (
            <line
              key={y}
              x1="30"
              y1={y}
              x2="480"
              y2={y}
              stroke="currentColor"
              className="text-border-site/40"
              strokeWidth="0.8"
              strokeDasharray="4 4"
            />
          ))}

          {/* Area under curve */}
          <defs>
            <linearGradient id="areaGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1AB5A4" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#1AB5A4" stopOpacity="0.0" />
            </linearGradient>
            <linearGradient id="revGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2F80ED" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#2F80ED" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Path rendering */}
          {type === "growth" ? (
            <>
              <path
                d="M 40 160 C 120 120, 200 110, 280 80 C 360 90, 440 60, 470 40 L 470 190 L 40 190 Z"
                fill="url(#areaGlow)"
              />
              <path
                d="M 40 160 C 120 120, 200 110, 280 80 C 360 90, 440 60, 470 40"
                fill="none"
                stroke="#1AB5A4"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </>
          ) : (
            <>
              <path
                d="M 40 170 C 120 140, 200 130, 280 90 C 360 100, 440 70, 470 50 L 470 190 L 40 190 Z"
                fill="url(#revGlow)"
              />
              <path
                d="M 40 170 C 120 140, 200 130, 280 90 C 360 100, 440 70, 470 50"
                fill="none"
                stroke="#2F80ED"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </>
          )}

          {/* Interactive circles */}
          {[40, 120, 200, 280, 360, 470].map((cx, idx) => {
            const dataPoint = data[idx];
            if (!dataPoint) return null;
            const cy = type === "growth"
              ? [160, 130, 110, 80, 85, 40][idx]
              : [170, 145, 130, 90, 95, 50][idx];

            return (
              <g key={idx} onMouseEnter={() => setHoverIdx(idx)} onMouseLeave={() => setHoverIdx(null)}>
                <circle
                  cx={cx}
                  cy={cy}
                  r={hoverIdx === idx ? 7 : 4}
                  fill={type === "growth" ? "#1AB5A4" : "#2F80ED"}
                  stroke="white"
                  strokeWidth="2.5"
                  className="transition-all duration-150 cursor-pointer"
                />
              </g>
            );
          })}
        </svg>

        {/* Hover Tooltip Overlay */}
        {hoverIdx !== null && data[hoverIdx] && (
          <div
            className="absolute z-20 bg-primary text-white text-[10px] p-2 rounded shadow-premium pointer-events-none select-none"
            style={{
              left: `${[40, 120, 200, 280, 360, 470][hoverIdx] - 40}px`,
              top: `${[160, 130, 110, 80, 85, 40][hoverIdx] - 50}px`,
            }}
          >
            <div className="font-bold">{data[hoverIdx].month}</div>
            <div>
              {type === "growth"
                ? `Students: ${data[hoverIdx].value}`
                : `Revenue: ₹${data[hoverIdx].collection}K`}
            </div>
          </div>
        )}
      </div>

      {/* Axis Labels */}
      <div className="flex justify-between text-[9px] font-bold text-text-secondary px-6 select-none mt-1">
        {data.map((d, i) => (
          <span key={i}>{d.month}</span>
        ))}
      </div>
    </div>
  );
}

// B. Line Chart (Attendance Trends / Engagement)
export function SVGLineChart({ data }: { data: DataPoint[] }) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  return (
    <div className="w-full h-full flex flex-col justify-between">
      <div className="relative w-full h-[200px]">
        <svg className="w-full h-full" viewBox="0 0 500 200" preserveAspectRatio="none">
          {/* Grid lines */}
          {[0, 50, 100, 150, 180].map((y) => (
            <line
              key={y}
              x1="30"
              y1={y}
              x2="480"
              y2={y}
              stroke="currentColor"
              className="text-border-site/40"
              strokeWidth="0.8"
              strokeDasharray="4 4"
            />
          ))}

          {/* Line path */}
          <path
            d="M 40 120 C 120 70, 200 60, 280 90 C 360 50, 440 70, 470 65"
            fill="none"
            stroke="#2F80ED"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Interactive nodes */}
          {[40, 120, 200, 280, 360, 470].map((cx, idx) => {
            const dataPoint = data[idx];
            if (!dataPoint) return null;
            const cy = [120, 70, 60, 90, 50, 65][idx];

            return (
              <g key={idx} onMouseEnter={() => setHoverIdx(idx)} onMouseLeave={() => setHoverIdx(null)}>
                <circle
                  cx={cx}
                  cy={cy}
                  r={hoverIdx === idx ? 7 : 4}
                  fill="#2F80ED"
                  stroke="white"
                  strokeWidth="2.5"
                  className="transition-all duration-150 cursor-pointer"
                />
              </g>
            );
          })}
        </svg>

        {/* Tooltip */}
        {hoverIdx !== null && data[hoverIdx] && (
          <div
            className="absolute z-20 bg-primary text-white text-[10px] p-2 rounded shadow-premium pointer-events-none select-none"
            style={{
              left: `${[40, 120, 200, 280, 360, 470][hoverIdx] - 40}px`,
              top: `${[120, 70, 60, 90, 50, 65][hoverIdx] - 45}px`,
            }}
          >
            <div className="font-bold">{data[hoverIdx].month || data[hoverIdx].week}</div>
            <div>Avg: {data[hoverIdx].rate || data[hoverIdx].hours}%</div>
          </div>
        )}
      </div>

      <div className="flex justify-between text-[9px] font-bold text-text-secondary px-6 select-none mt-1">
        {data.map((d, i) => (
          <span key={i}>{d.month || d.week}</span>
        ))}
      </div>
    </div>
  );
}

// C. Bar Chart (Monthly Admissions / Popular Courses / workloads)
export function SVGBarChart({ data, dataKey = "count" }: { data: DataPoint[]; dataKey?: "count" | "students" | "hours" }) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  // Maximum value for scaling heights
  const maxVal = Math.max(...data.map(d => Number(d[dataKey] || 0)), 1);

  return (
    <div className="w-full h-full flex flex-col justify-between">
      <div className="relative w-full h-[200px] flex items-end justify-between px-4">
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 500 200" preserveAspectRatio="none">
          {/* Grid lines */}
          {[0, 50, 100, 150, 180].map((y) => (
            <line
              key={y}
              x1="0"
              y1={y}
              x2="500"
              y2={y}
              stroke="currentColor"
              className="text-border-site/40"
              strokeWidth="0.8"
              strokeDasharray="4 4"
            />
          ))}
        </svg>

        {/* Rendering Bars */}
        <div className="relative z-10 w-full h-[180px] flex items-end justify-around">
          {data.map((item, idx) => {
            const value = Number(item[dataKey] || 0);
            const heightPercent = (value / maxVal) * 90; // scale to max 90% height
            const isHovered = hoverIdx === idx;

            return (
              <div
                key={idx}
                onMouseEnter={() => setHoverIdx(idx)}
                onMouseLeave={() => setHoverIdx(null)}
                className="flex flex-col items-center group relative w-full"
              >
                {/* Bar */}
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${heightPercent}%` }}
                  className={cn(
                    "w-6 sm:w-8 rounded-t-lg transition-premium cursor-pointer",
                    isHovered 
                      ? "bg-secondary shadow-soft" 
                      : "bg-primary"
                  )}
                />
                
                {/* Hover value tooltip */}
                {isHovered && (
                  <div className="absolute -top-12 z-20 bg-primary text-white text-[9px] font-bold p-1.5 rounded shadow-premium pointer-events-none select-none">
                    Value: {value}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Axis Labels */}
      <div className="flex justify-around text-[9px] font-bold text-text-secondary select-none mt-1.5">
        {data.map((d, i) => (
          <span key={i} className="truncate max-w-[60px]">{d.month || d.dept || d.name?.split(" ")[0]}</span>
        ))}
      </div>
    </div>
  );
}

// D. Pie / Donut Chart (Homework / Assignment Completion)
export function SVGDonutChart({ data }: { data: DataPoint[] }) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const colors = ["#1AB5A4", "#2F80ED", "#F59E0B", "#EF4444"];
  const total = data.reduce((sum, item) => sum + (item.value || 0), 0);

  let accumulatedAngle = 0;

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full">
      {/* Donut graphic */}
      <div className="relative h-36 w-36 flex-shrink-0">
        <svg className="h-full w-full rotate-[-90deg]" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" fill="transparent" />
          
          {data.map((item, idx) => {
            const percentage = ((item.value || 0) / total) * 100;
            const strokeDash = (percentage * 251.2) / 100; // circumference is 2 * PI * r = 251.2
            const strokeOffset = 251.2 - (accumulatedAngle * 251.2) / 100;
            accumulatedAngle += percentage;
            const isHovered = hoverIdx === idx;

            return (
              <circle
                key={idx}
                cx="50"
                cy="50"
                r="32"
                fill="transparent"
                stroke={colors[idx % colors.length]}
                strokeWidth={isHovered ? 12 : 9}
                strokeDasharray={`${strokeDash} 251.2`}
                strokeDashoffset={strokeOffset}
                className="transition-all duration-200 cursor-pointer"
                onMouseEnter={() => setHoverIdx(idx)}
                onMouseLeave={() => setHoverIdx(null)}
              />
            );
          })}
          
          {/* Inner circle to make it a donut */}
          <circle cx="50" cy="50" r="23" className="fill-surface transition-colors duration-300" />
        </svg>

        {/* Center label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none select-none">
          <span className="text-[9px] text-text-secondary uppercase font-bold">Total Ratio</span>
          <span className="text-sm font-black text-text-primary">100%</span>
        </div>
      </div>

      {/* Legend */}
      <div className="text-left space-y-2 select-none">
        {data.map((item, idx) => {
          const percentage = Math.round(((item.value || 0) / total) * 100);
          const isHovered = hoverIdx === idx;
          return (
            <div
              key={idx}
              className={cn(
                "flex items-center gap-2 text-xs transition-premium",
                isHovered ? "scale-105 font-bold" : "text-text-secondary"
              )}
              onMouseEnter={() => setHoverIdx(idx)}
              onMouseLeave={() => setHoverIdx(null)}
            >
              <span className="h-3 w-3 rounded" style={{ backgroundColor: colors[idx % colors.length] }} />
              <span className="text-text-primary font-semibold">{item.label || item.category}</span>
              <span>({percentage}%)</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
