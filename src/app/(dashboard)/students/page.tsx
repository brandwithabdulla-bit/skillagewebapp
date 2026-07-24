"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, Filter, Eye, Edit2, Trash2, Archive, Download, FileText, 
  ChevronDown, ChevronUp, Columns, Check, UserPlus, Users, MoreHorizontal,
  FileSpreadsheet, Printer, ArrowUpDown, Trash, AlertTriangle, RefreshCw
} from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Modal } from "@/components/ui/modal";
import { cn } from "@/lib/utils";

interface Student {
  id: string;
  admissionNo: string;
  rollNumber: string;
  name: string;
  photo: string;
  course: string;
  department: string;
  batch: string;
  phone: string;
  email: string;
  guardian: string;
  attendanceRate: number;
  feeStatus: string;
  activityScore: number;
  status: string;
}

export default function AllStudentsPage() {
  const router = useRouter();
  const { toast } = useToast();

  // Data fetching states
  const [students, setStudents] = useState<Student[]>([]);
  const [filteredStudents, setFilteredStudents] = useState<Student[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Sorting, Filtering & Search states
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDept, setSelectedDept] = useState("ALL");
  const [selectedFeeStatus, setSelectedFeeStatus] = useState("ALL");
  const [selectedStatus, setSelectedStatus] = useState("ALL");
  const [sortField, setSortField] = useState<keyof Student>("name");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Selection states
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [showBulkActions, setShowBulkActions] = useState(false);

  // Column Visibility states
  const [showColumnsPopover, setShowColumnsPopover] = useState(false);
  const [visibleColumns, setVisibleColumns] = useState<Record<string, boolean>>({
    photo: true,
    admissionNo: true,
    name: true,
    course: true,
    department: true,
    batch: true,
    phone: true,
    guardian: true,
    attendanceRate: true,
    feeStatus: true,
    activityScore: true,
    status: true,
  });

  // Action modals states
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [studentToDelete, setStudentToDelete] = useState<Student | null>(null);

  // Fetch students dataset
  const fetchStudents = async (isRef = false) => {
    if (isRef) setIsRefreshing(true);
    else setIsLoading(true);

    try {
      const res = await fetch("/api/students");
      const data = await res.json();
      if (data.success) {
        setStudents(data.students);
        setFilteredStudents(data.students);
      } else {
        toast({ title: "Fetch Error", description: data.error || "Failed to load database.", variant: "danger" });
      }
    } catch (err) {
      toast({ title: "Connection Error", description: "Failed to connect to ERP API.", variant: "danger" });
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Sync filters & search queries
  useEffect(() => {
    let result = [...students];

    // Search query match (name, admissionNo, phone, guardian)
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (s) =>
          s.name.toLowerCase().includes(query) ||
          s.admissionNo.toLowerCase().includes(query) ||
          s.phone.includes(query) ||
          s.guardian.toLowerCase().includes(query)
      );
    }

    // Department match
    if (selectedDept !== "ALL") {
      result = result.filter((s) => s.department === selectedDept);
    }

    // Fee status match
    if (selectedFeeStatus !== "ALL") {
      result = result.filter((s) => s.feeStatus === selectedFeeStatus);
    }

    // Active status match
    if (selectedStatus !== "ALL") {
      result = result.filter((s) => s.status === selectedStatus);
    }

    // Sort outputs
    result.sort((a, b) => {
      const valA = a[sortField];
      const valB = b[sortField];

      if (typeof valA === "number" && typeof valB === "number") {
        return sortOrder === "asc" ? valA - valB : valB - valA;
      }
      return sortOrder === "asc"
        ? String(valA).localeCompare(String(valB))
        : String(valB).localeCompare(String(valA));
    });

    setFilteredStudents(result);
    setCurrentPage(1); // Reset page on filter
  }, [students, searchQuery, selectedDept, selectedFeeStatus, selectedStatus, sortField, sortOrder]);

  // Handle Sort triggers
  const handleSort = (field: keyof Student) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  // Selection handlers
  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedIds(filteredStudents.map((s) => s.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectRow = (id: string, checked: boolean) => {
    if (checked) {
      setSelectedIds((prev) => [...prev, id]);
    } else {
      setSelectedIds((prev) => prev.filter((item) => item !== id));
    }
  };

  // Pagination calculation
  const totalPages = Math.ceil(filteredStudents.length / itemsPerPage);
  const paginatedStudents = filteredStudents.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Column Visibility toggle helper
  const toggleColumn = (col: string) => {
    setVisibleColumns((prev) => ({
      ...prev,
      [col]: !prev[col],
    }));
  };

  // Row Delete Confirm Trigger
  const triggerDelete = (student: Student) => {
    setStudentToDelete(student);
    setShowDeleteModal(true);
    setActiveMenuId(null);
  };

  const handleDeleteSubmit = async () => {
    if (!studentToDelete) return;
    try {
      const res = await fetch(`/api/students?id=${studentToDelete.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        toast({ title: "Student Removed", description: `${studentToDelete.name}'s records deleted.`, variant: "success" });
        fetchStudents();
      } else {
        toast({ title: "Delete Error", description: data.error || "Failed to remove entry.", variant: "danger" });
      }
    } catch (err) {
      toast({ title: "Connection Error", description: "Internal API call failed.", variant: "danger" });
    } finally {
      setShowDeleteModal(false);
      setStudentToDelete(null);
    }
  };

  // Bulk actions operations
  const handleBulkExport = async (format: string) => {
    try {
      const res = await fetch(`/api/students/export?format=${format}`);
      const data = await res.json();
      if (data.success) {
        toast({ title: `Bulk Export Started`, description: `Downloading spreadsheet ${data.fileName}`, variant: "success" });
      }
    } catch (err) {
      toast({ title: "Export Failed", description: "Failed to compile dataset.", variant: "danger" });
    }
  };

  const handleBulkDelete = async () => {
    try {
      await Promise.all(
        selectedIds.map((id) =>
          fetch(`/api/students?id=${id}`, {
            method: "DELETE",
          })
        )
      );
      toast({ title: "Bulk Removal Complete", description: `Archived and cleared ${selectedIds.length} profiles.`, variant: "success" });
      setSelectedIds([]);
      fetchStudents();
    } catch (err) {
      toast({ title: "Operation Failure", description: "Failed during bulk deletion.", variant: "danger" });
    }
  };

  // Individual Document Print Profile trigger
  const handlePrint = (student: Student) => {
    toast({ title: "Print Queue", description: `Generating print preview sheet for ${student.name}.`, variant: "info" });
  };

  return (
    <div className="space-y-6 text-left select-none">
      
      {/* HEADER CONTROLS */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-border-site/60 pb-5">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-text-primary">
            Students Directory
          </h1>
          <p className="text-xs text-text-secondary mt-1">
            Access directory list, sort, search, filters, and batch modify records.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/students/admissions">
            <Button size="sm" className="flex items-center gap-1.5 font-bold text-xs">
              <UserPlus className="h-4.5 w-4.5" /> Direct Admission
            </Button>
          </Link>

          <Button
            size="sm"
            variant="outline"
            onClick={() => handleBulkExport("csv")}
            className="flex items-center gap-1.5 font-bold text-xs"
          >
            <Download className="h-4 w-4" /> Export CSV
          </Button>

          <Button
            size="sm"
            variant="outline"
            onClick={() => fetchStudents(true)}
            isLoading={isRefreshing}
            className="h-9 px-3"
          >
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* SEARCH & FILTER CONTROLS BAR */}
      <Card className="p-4 shadow-soft">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3.5 items-center">
          
          {/* Search bar */}
          <div className="md:col-span-2 relative">
            <Search className="absolute left-3 top-3 h-4.5 w-4.5 text-text-secondary" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Name, Admission No, Phone, Guardian..."
              className="w-full pl-9.5 pr-4 py-2 text-xs bg-background-site border border-border-site rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>

          {/* Department Filter */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-bold text-text-secondary select-none">Dept:</span>
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="flex-1 px-3 py-2 text-xs bg-background-site border border-border-site rounded-xl focus:outline-none focus:ring-2 focus:ring-accent font-semibold"
            >
              <option value="ALL">All Departments</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Electrical Engineering">Electrical Eng</option>
              <option value="Mechanical Engineering">Mechanical Eng</option>
            </select>
          </div>

          {/* Fee Status Filter */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-bold text-text-secondary select-none">Fees:</span>
            <select
              value={selectedFeeStatus}
              onChange={(e) => setSelectedFeeStatus(e.target.value)}
              className="flex-1 px-3 py-2 text-xs bg-background-site border border-border-site rounded-xl focus:outline-none focus:ring-2 focus:ring-accent font-semibold"
            >
              <option value="ALL">All Status</option>
              <option value="PAID">Paid</option>
              <option value="PENDING">Pending</option>
              <option value="OVERDUE">Overdue</option>
            </select>
          </div>

          {/* Columns Config Trigger */}
          <div className="relative">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowColumnsPopover(!showColumnsPopover)}
              className="w-full text-xs font-bold py-2 flex items-center justify-center gap-1.5"
            >
              <Columns className="h-4 w-4" /> Toggle Columns
            </Button>

            {/* Column Switcher Popover */}
            {showColumnsPopover && (
              <div className="absolute right-0 top-11 z-30 w-48 bg-surface border border-border-site shadow-premium rounded-xl p-2 space-y-1">
                <div className="text-[9px] uppercase font-extrabold text-text-secondary px-2 py-1 select-none">Visible Fields</div>
                {Object.keys(visibleColumns).map((col) => (
                  <button
                    key={col}
                    onClick={() => toggleColumn(col)}
                    className="w-full flex items-center justify-between px-2 py-1.5 text-[11px] font-semibold hover:bg-background-site rounded-lg text-left cursor-pointer"
                  >
                    <span className="capitalize">{col.replace("Rate", " %").replace("No", " No.")}</span>
                    {visibleColumns[col] && <Check className="h-3.5 w-3.5 text-success stroke-[3]" />}
                  </button>
                ))}
              </div>
            )}
          </div>

        </div>
      </Card>

      {/* BULK ACTIONS BANNER */}
      {selectedIds.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-3 bg-primary/5 dark:bg-primary/20 border border-primary/20 rounded-xl flex items-center justify-between select-none"
        >
          <div className="text-xs font-bold text-text-primary">
            <span>{selectedIds.length} rows selected</span>
          </div>
          
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleBulkExport("xlsx")}
              className="text-[10px] h-8.5 font-bold flex items-center gap-1"
            >
              <FileSpreadsheet className="h-3.5 w-3.5" /> Export Selected
            </Button>
            
            <Button
              size="sm"
              variant="danger"
              onClick={handleBulkDelete}
              className="text-[10px] h-8.5 font-bold flex items-center gap-1"
            >
              <Trash className="h-3.5 w-3.5" /> Archive / Delete
            </Button>
          </div>
        </motion.div>
      )}

      {/* STUDENTS DIRECTORY DATA TABLE */}
      <Card className="overflow-hidden border-border-site/70">
        <div className="overflow-x-auto w-full">
          <table className="w-full border-collapse text-left text-xs text-text-primary">
            {/* STICKY HEADER */}
            <thead className="bg-background-site/75 border-b border-border-site/80 text-[10px] uppercase font-bold text-text-secondary select-none">
              <tr>
                <th className="p-4 w-12 text-center">
                  <input
                    type="checkbox"
                    checked={selectedIds.length === filteredStudents.length && filteredStudents.length > 0}
                    onChange={handleSelectAll}
                    className="h-4 w-4 rounded border-border-site text-primary focus:ring-accent"
                  />
                </th>
                {visibleColumns.photo && <th className="p-4 w-16">Photo</th>}
                
                {visibleColumns.admissionNo && (
                  <th className="p-4 cursor-pointer hover:text-text-primary" onClick={() => handleSort("admissionNo")}>
                    <div className="flex items-center gap-1">
                      Admission No. <ArrowUpDown className="h-3 w-3" />
                    </div>
                  </th>
                )}
                
                {visibleColumns.name && (
                  <th className="p-4 cursor-pointer hover:text-text-primary" onClick={() => handleSort("name")}>
                    <div className="flex items-center gap-1">
                      Student Name <ArrowUpDown className="h-3 w-3" />
                    </div>
                  </th>
                )}
                
                {visibleColumns.course && <th className="p-4">Course</th>}
                {visibleColumns.department && <th className="p-4">Department</th>}
                {visibleColumns.batch && <th className="p-4">Batch</th>}
                {visibleColumns.phone && <th className="p-4">Phone</th>}
                {visibleColumns.guardian && <th className="p-4">Guardian</th>}
                
                {visibleColumns.attendanceRate && (
                  <th className="p-4 cursor-pointer hover:text-text-primary" onClick={() => handleSort("attendanceRate")}>
                    <div className="flex items-center gap-1">
                      Attendance <ArrowUpDown className="h-3 w-3" />
                    </div>
                  </th>
                )}
                
                {visibleColumns.feeStatus && <th className="p-4">Fees</th>}
                
                {visibleColumns.activityScore && (
                  <th className="p-4 cursor-pointer hover:text-text-primary" onClick={() => handleSort("activityScore")}>
                    <div className="flex items-center gap-1">
                      Activity <ArrowUpDown className="h-3 w-3" />
                    </div>
                  </th>
                )}

                {visibleColumns.status && <th className="p-4">Status</th>}
                <th className="p-4 w-16 text-center">Actions</th>
              </tr>
            </thead>

            {/* BODY ROWS */}
            <tbody className="divide-y divide-border-site/50 bg-surface">
              {paginatedStudents.length > 0 ? (
                paginatedStudents.map((student) => {
                  const isRowSelected = selectedIds.includes(student.id);
                  const isMenuOpen = activeMenuId === student.id;

                  return (
                    <tr
                      key={student.id}
                      className={cn(
                        "hover:bg-background-site/45 transition-premium group",
                        isRowSelected && "bg-primary/5 dark:bg-primary/25"
                      )}
                    >
                      {/* Checkbox selector */}
                      <td className="p-4 text-center select-none">
                        <input
                          type="checkbox"
                          checked={isRowSelected}
                          onChange={(e) => handleSelectRow(student.id, e.target.checked)}
                          className="h-4 w-4 rounded border-border-site text-primary focus:ring-accent"
                        />
                      </td>

                      {/* Photo */}
                      {visibleColumns.photo && (
                        <td className="p-4">
                          <img
                            src={student.photo}
                            alt={student.name}
                            className="h-9 w-9 rounded-full object-cover border border-border-site"
                          />
                        </td>
                      )}

                      {/* Admission Number */}
                      {visibleColumns.admissionNo && (
                        <td className="p-4 font-mono font-bold text-[11px] text-text-primary">
                          {student.admissionNo}
                        </td>
                      )}

                      {/* Student Name */}
                      {visibleColumns.name && (
                        <td className="p-4">
                          <Link href={`/students/${student.id}`} className="font-extrabold hover:underline hover:text-primary">
                            {student.name}
                          </Link>
                          <div className="text-[10px] text-text-secondary font-medium">{student.rollNumber}</div>
                        </td>
                      )}

                      {/* Course */}
                      {visibleColumns.course && <td className="p-4 truncate max-w-[120px]">{student.course}</td>}
                      {/* Department */}
                      {visibleColumns.department && <td className="p-4 truncate max-w-[120px]">{student.department}</td>}
                      {/* Batch */}
                      {visibleColumns.batch && <td className="p-4 font-medium text-text-secondary">{student.batch}</td>}
                      {/* Phone */}
                      {visibleColumns.phone && <td className="p-4 text-text-secondary">{student.phone}</td>}
                      {/* Guardian */}
                      {visibleColumns.guardian && <td className="p-4 text-text-secondary">{student.guardian}</td>}

                      {/* Attendance */}
                      {visibleColumns.attendanceRate && (
                        <td className="p-4">
                          <span className={cn(
                            "font-bold",
                            student.attendanceRate >= 95 ? "text-success" :
                            student.attendanceRate >= 85 ? "text-accent" :
                            "text-danger"
                          )}>
                            {student.attendanceRate}%
                          </span>
                        </td>
                      )}

                      {/* Fee Status Badge */}
                      {visibleColumns.feeStatus && (
                        <td className="p-4 select-none">
                          <span className={cn(
                            "px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase border",
                            student.feeStatus === "PAID" ? "bg-success/10 border-success/20 text-success" :
                            student.feeStatus === "PENDING" ? "bg-warning/10 border-warning/20 text-warning" :
                            "bg-danger/10 border-danger/20 text-danger"
                          )}>
                            {student.feeStatus}
                          </span>
                        </td>
                      )}

                      {/* Activity Score */}
                      {visibleColumns.activityScore && (
                        <td className="p-4 font-mono font-bold text-center">
                          {student.activityScore}
                        </td>
                      )}

                      {/* Status */}
                      {visibleColumns.status && (
                        <td className="p-4 select-none">
                          <span className={cn(
                            "h-2 w-2 rounded-full inline-block mr-1.5",
                            student.status === "ACTIVE" ? "bg-success" : "bg-text-secondary"
                          )} />
                          <span className="font-semibold text-text-secondary">{student.status}</span>
                        </td>
                      )}

                      {/* Actions Menu */}
                      <td className="p-4 text-center relative select-none">
                        <button
                          onClick={() => setActiveMenuId(isMenuOpen ? null : student.id)}
                          className="p-1 rounded hover:bg-background-site text-text-secondary hover:text-text-primary cursor-pointer transition-premium"
                        >
                          <MoreHorizontal className="h-4.5 w-4.5" />
                        </button>

                        {isMenuOpen && (
                          <div className="absolute right-6 top-12 z-30 w-44 bg-surface border border-border-site shadow-premium rounded-xl p-1.5 space-y-0.5 text-left">
                            <Link href={`/students/${student.id}`}>
                              <button className="w-full flex items-center gap-2 px-2 py-1.5 text-[11px] font-semibold text-text-secondary hover:text-text-primary hover:bg-background-site rounded-lg cursor-pointer">
                                <Eye className="h-3.5 w-3.5" /> View Profile
                              </button>
                            </Link>
                            
                            <button
                              onClick={() => handlePrint(student)}
                              className="w-full flex items-center gap-2 px-2 py-1.5 text-[11px] font-semibold text-text-secondary hover:text-text-primary hover:bg-background-site rounded-lg cursor-pointer"
                            >
                              <Printer className="h-3.5 w-3.5" /> Print Details
                            </button>

                            <button
                              onClick={() => triggerDelete(student)}
                              className="w-full flex items-center gap-2 px-2.5 py-1.5 text-[11px] font-semibold text-danger hover:bg-danger/10 rounded-lg cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" /> Archive / Remove
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={15} className="p-8 text-center text-text-secondary font-medium">
                    No student directory entries matching search criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION WRAPPER */}
        {totalPages > 1 && (
          <div className="p-4 border-t border-border-site/60 bg-background-site/10 flex items-center justify-between select-none">
            <span className="text-[10px] text-text-secondary font-semibold">
              Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filteredStudents.length)} of {filteredStudents.length} entries
            </span>
            
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                className="text-[10px] h-8.5 font-bold"
              >
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                className="text-[10px] h-8.5 font-bold"
              >
                Next
              </Button>
            </div>
          </div>
        )}
      </Card>

      {/* CONFIRM DELETE MODAL */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Archive Student File"
        size="sm"
      >
        <div className="space-y-4 text-left">
          <div className="p-3 bg-danger/10 border border-danger/25 text-danger rounded-xl flex items-start gap-2.5">
            <AlertTriangle className="h-5 w-5 flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-[11px] font-bold">Verify record archive action</div>
              <p className="text-[10px] mt-0.5 leading-relaxed text-danger/90">
                Are you sure you want to delete and archive the record for <span className="font-bold">{studentToDelete?.name}</span>? 
              </p>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" size="sm" onClick={() => setShowDeleteModal(false)}>
              Cancel
            </Button>
            <Button variant="danger" size="sm" onClick={handleDeleteSubmit}>
              Archive File
            </Button>
          </div>
        </div>
      </Modal>

    </div>
  );
}
