"use client";

import React, { useState } from "react";
import Image from "next/image";
import { 
  Play, Pause, Search, Filter, Bookmark, BookOpen, Download, 
  FileText, Plus, CheckCircle, Clock, Eye, Video, Star, Sparkles,
  ChevronRight, Volume2, Maximize, Lock, Folder, UserCheck, ArrowLeft
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

interface LectureVideo {
  id: string;
  title: string;
  category: string;
  courseTitle: string;
  instructor: string;
  duration: string;
  views: number;
  progressPercent: number;
  thumbnail: string;
  chapter: string;
  videoUrl: string;
  description: string;
  notes: string[];
  downloads: { name: string; size: string; type: string }[];
  isBookmarked: boolean;
  publishedDate: string;
}

const MOCK_CATEGORIES = [
  "All Lectures",
  "AI Integrated Digital Marketing",
  "Hospital Management",
  "AI Accounting & Taxation",
  "Graphic & UI/UX Design",
  "Film Editing & Motion Graphics",
  "Full Stack Web Development",
];

const INITIAL_VIDEOS: LectureVideo[] = [
  {
    id: "vid-1",
    title: "Meta Ads Campaign Strategy & Budgeting Masterclass",
    category: "AI Integrated Digital Marketing",
    courseTitle: "AI Integrated Digital Marketing",
    instructor: "Prof. Rajesh Kumar",
    duration: "45m 20s",
    views: 342,
    progressPercent: 70,
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop",
    chapter: "Module 3: Paid Ads & Scaling",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    description: "In this session we cover audience targeting, CBO vs ABO budget allocation, pixel setup, and retargeting custom audiences on Instagram & Facebook.",
    notes: [
      "Key Takeaway: Always test 3-5 creative variations per ad set.",
      "CBO budgeting works best for monthly ad spends above ₹50,000.",
      "Custom Audiences should refresh every 14 days."
    ],
    downloads: [
      { name: "Meta_Ads_Budget_Calculator.xlsx", size: "1.2 MB", type: "XLSX" },
      { name: "Ad_Copy_Templates_PDF.pdf", size: "3.4 MB", type: "PDF" },
    ],
    isBookmarked: true,
    publishedDate: "Yesterday",
  },
  {
    id: "vid-2",
    title: "Tally Prime GST Invoicing & Return Filing Workflow",
    category: "AI Accounting & Taxation",
    courseTitle: "Professional Diploma in AI Integrated Accounting & Taxation",
    instructor: "CA Meera Nair",
    duration: "58m 10s",
    views: 512,
    progressPercent: 100,
    thumbnail: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=600&auto=format&fit=crop",
    chapter: "Module 2: Goods & Services Tax (GST)",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    description: "Step-by-step tutorial on generating e-invoices, GSTR-1 preparation, GSTR-3B reconciliation, and input tax credit verification in Tally Prime.",
    notes: [
      "Verify HSN code compliance for all taxable invoice line items.",
      "GSTR-2B auto-drafted statement must match books of accounts."
    ],
    downloads: [
      { name: "GST_Reconciliation_Sheet.xlsx", size: "2.1 MB", type: "XLSX" },
    ],
    isBookmarked: false,
    publishedDate: "3 days ago",
  },
  {
    id: "vid-3",
    title: "Figma Component Libraries & Auto Layout 5.0",
    category: "Graphic & UI/UX Design",
    courseTitle: "Graphic & UI/UX Design",
    instructor: "Anand V.",
    duration: "40m 15s",
    views: 280,
    progressPercent: 35,
    thumbnail: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?q=80&w=600&auto=format&fit=crop",
    chapter: "Module 4: Advanced UI Design Systems",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    description: "Learn component variants, auto layout properties, responsive design tokens, and developer handoff specs in Figma.",
    notes: [
      "Use auto-layout hug vs fill container settings carefully.",
      "Define color and typography variables globally."
    ],
    downloads: [
      { name: "Skillage_UI_Kit.fig", size: "8.5 MB", type: "FIGMA" },
    ],
    isBookmarked: true,
    publishedDate: "4 days ago",
  },
  {
    id: "vid-4",
    title: "Premiere Pro Multicam Editing & Lumetri Color Grading",
    category: "Film Editing & Motion Graphics",
    courseTitle: "Film Editing & Motion Graphics",
    instructor: "Sujith K.",
    duration: "52m 00s",
    views: 410,
    progressPercent: 15,
    thumbnail: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=600&auto=format&fit=crop",
    chapter: "Module 3: Color Grading & Audio Sync",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    description: "Multicamera sequence setup, audio waveform syncing, LUT application, and skin tone color wheels in Adobe Premiere Pro.",
    notes: [
      "Audio sync works best with clear clap spike markers.",
      "Apply primary correction before applying creative LUTs."
    ],
    downloads: [
      { name: "Cinematic_LUTs_Pack.zip", size: "14.2 MB", type: "ZIP" },
    ],
    isBookmarked: false,
    publishedDate: "5 days ago",
  },
];

export default function LMSVideosPage() {
  const { toast } = useToast();

  const [videos, setVideos] = useState<LectureVideo[]>(INITIAL_VIDEOS);
  const [selectedCategory, setSelectedCategory] = useState("All Lectures");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeVideo, setActiveVideo] = useState<LectureVideo | null>(null);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [userRoleView, setUserRoleView] = useState<"Student" | "Faculty">("Student");
  const [activeTab, setActiveTab] = useState<"overview" | "notes" | "downloads">("overview");

  // New Note State inside Video Modal
  const [newNoteInput, setNewNoteInput] = useState("");

  // Upload Form State (Faculty Panel)
  const [uploadTitle, setUploadTitle] = useState("");
  const [uploadCategory, setUploadCategory] = useState("AI Integrated Digital Marketing");
  const [uploadChapter, setUploadChapter] = useState("Module 1: Introduction");
  const [uploadDesc, setUploadDesc] = useState("");

  const filteredVideos = videos.filter((v) => {
    const matchesCat = selectedCategory === "All Lectures" || v.category === selectedCategory;
    const matchesSearch = v.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          v.instructor.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const continueWatchingList = videos.filter((v) => v.progressPercent > 0 && v.progressPercent < 100);

  const toggleBookmark = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setVideos((prev) =>
      prev.map((v) => {
        if (v.id === id) {
          const nextState = !v.isBookmarked;
          toast({
            title: nextState ? "Bookmarked Lecture" : "Removed Bookmark",
            description: `"${v.title}" updated.`,
            variant: "info",
          });
          return { ...v, isBookmarked: nextState };
        }
        return v;
      })
    );
  };

  const handleAddNote = () => {
    if (!newNoteInput.trim() || !activeVideo) return;
    const updatedNotes = [...activeVideo.notes, newNoteInput.trim()];
    const updatedVideo = { ...activeVideo, notes: updatedNotes };
    setActiveVideo(updatedVideo);
    setVideos((prev) => prev.map((v) => (v.id === activeVideo.id ? updatedVideo : v)));
    setNewNoteInput("");
    toast({ title: "Note Saved", description: "Personal lecture note recorded.", variant: "success" });
  };

  const handleFacultyUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadTitle.trim()) {
      toast({ title: "Validation Error", description: "Lecture title is required.", variant: "warning" });
      return;
    }

    const newVideo: LectureVideo = {
      id: `vid-${Date.now()}`,
      title: uploadTitle,
      category: uploadCategory,
      courseTitle: uploadCategory,
      instructor: "Prof. Rajesh Kumar (Faculty)",
      duration: "30m 00s",
      views: 0,
      progressPercent: 0,
      thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600&auto=format&fit=crop",
      chapter: uploadChapter,
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      description: uploadDesc || "New faculty uploaded lecture session.",
      notes: [],
      downloads: [],
      isBookmarked: false,
      publishedDate: "Just now",
    };

    setVideos([newVideo, ...videos]);
    setIsUploadModalOpen(false);
    setUploadTitle("");
    setUploadDesc("");
    toast({ title: "Lecture Published", description: `"${newVideo.title}" is now live on LMS.`, variant: "success" });
  };

  return (
    <div className="space-y-6 select-none pb-12">
      
      {/* ── HEADER & ROLE TOGGLE ── */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black tracking-tight text-text-primary">LMS Video Lectures</h1>
            <span className="px-2.5 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-extrabold uppercase">
              Skillage Academy LMS
            </span>
          </div>
          <p className="text-xs text-text-secondary mt-1 font-medium">
            Recorded class sessions, course materials, and interactive video lectures for Skillage students.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* View Toggle */}
          <div className="bg-surface border border-border-site p-1 rounded-xl flex items-center gap-1">
            <button
              onClick={() => setUserRoleView("Student")}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer",
                userRoleView === "Student" ? "bg-primary text-white shadow-soft" : "text-text-secondary hover:text-text-primary"
              )}
            >
              Student View
            </button>
            <button
              onClick={() => setUserRoleView("Faculty")}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer",
                userRoleView === "Faculty" ? "bg-primary text-white shadow-soft" : "text-text-secondary hover:text-text-primary"
              )}
            >
              Faculty View
            </button>
          </div>

          {/* Upload Button for Faculty */}
          {userRoleView === "Faculty" && (
            <Button
              onClick={() => setIsUploadModalOpen(true)}
              className="bg-primary hover:bg-primary-hover text-white text-xs font-bold flex items-center gap-1.5 shadow-premium"
            >
              <Plus className="h-4 w-4" /> Upload Lecture
            </Button>
          )}
        </div>
      </div>

      {/* ── CONTINUE WATCHING SECTION ── */}
      {continueWatchingList.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-text-secondary flex items-center gap-2">
            <Clock className="h-4 w-4 text-accent" /> Continue Watching
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {continueWatchingList.map((video) => (
              <Card
                key={video.id}
                onClick={() => setActiveVideo(video)}
                className="p-4 cursor-pointer hover:border-primary/50 transition-all border-border-site bg-surface/50 hover:bg-surface group flex gap-4 items-center"
              >
                <div className="relative h-20 w-32 rounded-xl overflow-hidden flex-shrink-0 bg-background-site">
                  <img src={video.thumbnail} alt={video.title} className="h-full w-full object-cover group-hover:scale-105 transition-transform" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <div className="h-8 w-8 rounded-full bg-primary/90 text-white flex items-center justify-center shadow-premium group-hover:scale-110 transition-transform">
                      <Play className="h-4 w-4 fill-white ml-0.5" />
                    </div>
                  </div>
                  {/* Progress bar overlay */}
                  <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-black/60">
                    <div className="h-full bg-accent transition-all" style={{ width: `${video.progressPercent}%` }} />
                  </div>
                </div>

                <div className="flex-1 min-w-0 text-left">
                  <span className="text-[9px] font-bold text-secondary uppercase tracking-wider block truncate">
                    {video.courseTitle}
                  </span>
                  <h3 className="text-xs font-extrabold text-text-primary group-hover:text-primary transition-colors truncate mt-0.5">
                    {video.title}
                  </h3>
                  <p className="text-[10px] text-text-secondary mt-1 font-medium flex items-center gap-2">
                    <span>{video.instructor}</span> • <span>{video.duration}</span>
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-[9px] font-bold text-accent bg-accent/10 px-2 py-0.5 rounded">
                      {video.progressPercent}% Completed
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* ── SEARCH & CATEGORY FILTERS ── */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
          {MOCK_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer border",
                selectedCategory === cat
                  ? "bg-primary text-white border-primary shadow-soft"
                  : "bg-surface text-text-secondary border-border-site hover:border-primary/50 hover:text-text-primary"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative min-w-[240px]">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-text-secondary" />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search lectures or instructors..."
            className="w-full pl-10 pr-4 py-2 text-xs bg-background-site border border-border-site rounded-xl text-text-primary focus:outline-none focus:ring-2 focus:ring-primary font-medium"
          />
        </div>
      </div>

      {/* ── LECTURES GRID ── */}
      <div className="space-y-3 text-left">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-text-secondary">
            {selectedCategory} ({filteredVideos.length})
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredVideos.map((video) => (
            <Card
              key={video.id}
              onClick={() => setActiveVideo(video)}
              className="group cursor-pointer overflow-hidden border-border-site/70 hover:border-primary/50 transition-all flex flex-col justify-between"
            >
              <div>
                {/* Thumbnail */}
                <div className="relative h-44 w-full bg-background-site overflow-hidden">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-center justify-center opacity-90 group-hover:opacity-100 transition-opacity">
                    <div className="h-12 w-12 rounded-full bg-primary text-white flex items-center justify-center shadow-premium group-hover:scale-110 transition-transform">
                      <Play className="h-5 w-5 fill-white ml-0.5" />
                    </div>
                  </div>

                  {/* Bookmark Badge */}
                  <button
                    onClick={(e) => toggleBookmark(video.id, e)}
                    className={cn(
                      "absolute top-3 right-3 p-2 rounded-xl backdrop-blur-md transition-all",
                      video.isBookmarked ? "bg-accent text-white" : "bg-black/40 text-white/80 hover:text-white"
                    )}
                  >
                    <Bookmark className="h-4 w-4 fill-current" />
                  </button>

                  {/* Duration Badge */}
                  <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded-md bg-black/80 text-white text-[10px] font-bold font-mono">
                    {video.duration}
                  </span>

                  {/* Category Pill */}
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md text-white text-[10px] font-extrabold uppercase tracking-wider">
                    {video.category.split(" ")[0]}
                  </span>
                </div>

                {/* Content */}
                <div className="p-4 space-y-2">
                  <p className="text-[10px] font-bold text-secondary uppercase tracking-wider">
                    {video.chapter}
                  </p>
                  <h3 className="text-xs font-black text-text-primary group-hover:text-primary transition-colors leading-snug line-clamp-2">
                    {video.title}
                  </h3>
                  <p className="text-[11px] text-text-secondary line-clamp-2 font-medium leading-relaxed">
                    {video.description}
                  </p>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-4 pt-0 border-t border-border-site/50 flex items-center justify-between text-[10px] font-semibold text-text-secondary mt-2">
                <span className="flex items-center gap-1">
                  <UserCheck className="h-3.5 w-3.5 text-accent" /> {video.instructor}
                </span>
                <span className="flex items-center gap-1">
                  <Eye className="h-3.5 w-3.5" /> {video.views} views
                </span>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* ── VIDEO PLAYER MODAL & SYLLABUS VIEWER ── */}
      <Modal
        isOpen={!!activeVideo}
        onClose={() => setActiveVideo(null)}
        title={activeVideo?.title || "Lecture Streaming"}
      >
        {activeVideo && (
          <div className="space-y-4 text-left">
            {/* HTML5 Video Player */}
            <div className="relative rounded-2xl overflow-hidden bg-black aspect-video shadow-premium border border-border-site">
              <video
                src={activeVideo.videoUrl}
                controls
                autoPlay
                className="w-full h-full object-cover"
                poster={activeVideo.thumbnail}
              />
            </div>

            {/* Video Meta Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-border-site pb-3">
              <div>
                <span className="text-[10px] font-bold text-secondary uppercase tracking-wider">
                  {activeVideo.chapter}
                </span>
                <h3 className="text-base font-black text-text-primary tracking-tight">
                  {activeVideo.title}
                </h3>
                <p className="text-xs text-text-secondary font-medium mt-0.5">
                  Instructor: <span className="font-bold text-text-primary">{activeVideo.instructor}</span> • Published: {activeVideo.publishedDate}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => toggleBookmark(activeVideo.id)}
                  className="text-xs font-bold flex items-center gap-1.5"
                >
                  <Bookmark className={cn("h-4 w-4", activeVideo.isBookmarked && "fill-accent text-accent")} />
                  {activeVideo.isBookmarked ? "Bookmarked" : "Bookmark"}
                </Button>
              </div>
            </div>

            {/* Modal Tabs */}
            <div className="flex items-center gap-2 border-b border-border-site">
              <button
                onClick={() => setActiveTab("overview")}
                className={cn(
                  "px-3 py-2 text-xs font-bold border-b-2 transition-all cursor-pointer",
                  activeTab === "overview" ? "border-primary text-primary" : "border-transparent text-text-secondary hover:text-text-primary"
                )}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab("notes")}
                className={cn(
                  "px-3 py-2 text-xs font-bold border-b-2 transition-all cursor-pointer",
                  activeTab === "notes" ? "border-primary text-primary" : "border-transparent text-text-secondary hover:text-text-primary"
                )}
              >
                Notes ({activeVideo.notes.length})
              </button>
              <button
                onClick={() => setActiveTab("downloads")}
                className={cn(
                  "px-3 py-2 text-xs font-bold border-b-2 transition-all cursor-pointer",
                  activeTab === "downloads" ? "border-primary text-primary" : "border-transparent text-text-secondary hover:text-text-primary"
                )}
              >
                Downloads ({activeVideo.downloads.length})
              </button>
            </div>

            {/* Tab 1: Overview */}
            {activeTab === "overview" && (
              <div className="space-y-3 text-xs text-text-secondary leading-relaxed font-medium">
                <p>{activeVideo.description}</p>
                <div className="p-3 rounded-xl bg-background-site border border-border-site space-y-1.5">
                  <h4 className="font-extrabold text-text-primary uppercase text-[10px] tracking-wider">
                    Syllabus Context
                  </h4>
                  <p className="text-[11px] text-text-secondary">
                    Course: <span className="font-bold text-text-primary">{activeVideo.courseTitle}</span>
                  </p>
                </div>
              </div>
            )}

            {/* Tab 2: Notes */}
            {activeTab === "notes" && (
              <div className="space-y-3">
                <div className="space-y-2">
                  {activeVideo.notes.length === 0 ? (
                    <p className="text-xs text-text-secondary italic">No personal notes created for this lecture yet.</p>
                  ) : (
                    activeVideo.notes.map((note, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-background-site border border-border-site text-xs text-text-primary font-medium flex items-start gap-2">
                        <FileText className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
                        <span>{note}</span>
                      </div>
                    ))
                  )}
                </div>

                {/* Add Note Input */}
                <div className="flex gap-2 pt-2">
                  <input
                    value={newNoteInput}
                    onChange={(e) => setNewNoteInput(e.target.value)}
                    placeholder="Type a new timestamp note..."
                    className="flex-1 px-3.5 py-2 text-xs bg-background-site border border-border-site rounded-xl text-text-primary focus:outline-none focus:ring-2 focus:ring-primary font-medium"
                  />
                  <Button onClick={handleAddNote} size="sm" className="text-xs font-bold">
                    Save Note
                  </Button>
                </div>
              </div>
            )}

            {/* Tab 3: Downloads */}
            {activeTab === "downloads" && (
              <div className="space-y-2">
                {activeVideo.downloads.length === 0 ? (
                  <p className="text-xs text-text-secondary italic">No downloadable attachments for this video.</p>
                ) : (
                  activeVideo.downloads.map((file, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-background-site border border-border-site flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-primary/10 text-primary">
                          <Download className="h-4 w-4" />
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-text-primary">{file.name}</h4>
                          <span className="text-[10px] text-text-secondary">{file.type} • {file.size}</span>
                        </div>
                      </div>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => toast({ title: "Download Started", description: `Downloading ${file.name}`, variant: "success" })}
                        className="text-xs font-bold"
                      >
                        Download
                      </Button>
                    </div>
                  ))
                )}
              </div>
            )}

          </div>
        )}
      </Modal>

      {/* ── FACULTY UPLOAD MODAL ── */}
      <Modal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        title="Upload Faculty Recorded Lecture"
      >
        <form onSubmit={handleFacultyUploadSubmit} className="space-y-4 text-left">
          <div className="space-y-1">
            <label className="text-xs font-bold text-text-primary">Lecture Title</label>
            <input
              value={uploadTitle}
              onChange={(e) => setUploadTitle(e.target.value)}
              placeholder="e.g. Masterclass on SEO Audit & Google Search Console"
              className="w-full px-3.5 py-2.5 text-xs bg-background-site border border-border-site rounded-xl text-text-primary focus:outline-none focus:ring-2 focus:ring-primary font-medium"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-bold text-text-primary">Program Category</label>
              <select
                value={uploadCategory}
                onChange={(e) => setUploadCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs bg-background-site border border-border-site rounded-xl text-text-primary focus:outline-none focus:ring-2 focus:ring-primary font-medium"
              >
                {MOCK_CATEGORIES.filter((c) => c !== "All Lectures").map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-text-primary">Chapter / Module</label>
              <input
                value={uploadChapter}
                onChange={(e) => setUploadChapter(e.target.value)}
                placeholder="e.g. Module 4: Organic Traffic"
                className="w-full px-3.5 py-2.5 text-xs bg-background-site border border-border-site rounded-xl text-text-primary focus:outline-none focus:ring-2 focus:ring-primary font-medium"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-text-primary">Description & Notes</label>
            <textarea
              value={uploadDesc}
              onChange={(e) => setUploadDesc(e.target.value)}
              rows={3}
              placeholder="Brief summary of topics covered in this video..."
              className="w-full px-3.5 py-2.5 text-xs bg-background-site border border-border-site rounded-xl text-text-primary focus:outline-none focus:ring-2 focus:ring-primary font-medium resize-none"
            />
          </div>

          <div className="p-4 border-2 border-dashed border-border-site rounded-2xl bg-background-site/50 text-center space-y-2">
            <Video className="h-8 w-8 text-primary mx-auto" />
            <div>
              <p className="text-xs font-bold text-text-primary">Drag & drop video file or click to select</p>
              <p className="text-[10px] text-text-secondary">MP4, WebM, or MOV up to 2GB</p>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <Button variant="outline" type="button" onClick={() => setIsUploadModalOpen(false)} className="flex-1 text-xs font-bold">
              Cancel
            </Button>
            <Button type="submit" className="flex-1 bg-primary text-white text-xs font-bold">
              Publish Video Lecture
            </Button>
          </div>
        </form>
      </Modal>

    </div>
  );
}
