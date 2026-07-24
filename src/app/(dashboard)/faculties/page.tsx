"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, Filter, Eye, Edit2, Trash2, Archive, Download, FileText, 
  ChevronDown, ChevronUp, Columns, Check, UserPlus, Users, MoreHorizontal,
  FileSpreadsheet, Printer, ArrowUpDown, Trash, AlertTriangle, RefreshCw,
  Plus
} from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Modal } from "@/components/ui/modal";
import { cn } from "@/lib/utils";

interface FacultyMember {
  id: string;
  employeeId: string;
  name: string;
  photo: string;
  department: string;
  designation: string;
  email: string;
  phone: string;
  status: string;
  attendanceRate: number;
  performanceScore: number;
  employmentType: string;
}

export default function AllFacultyPage() {
  const router = useRouter();
  const { toast } = useToast();

  // Data fetching states
  const [faculty, setFaculty] = useState<FacultyMember[]>([]);
  const [filteredFaculty, setFilteredFaculty] = useState<FacultyMember[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Sorting, Filtering & Search states
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDept, setSelectedDept] = useState("ALL");
  const [selectedType, setSelectedType] = useState("ALL");
  const [selectedStatus, setSelectedStatus] = useState("ALL");
  const [sortField, setSortField] = useState<keyof FacultyMember>("name");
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
    employeeId: true,
    name: true,
    department: true,
    designation: true,
    email: true,
    phone: true,
    status: true,
    attendanceRate: true,
    performanceScore: true,
  });

  // Action modals states
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [facultyToDelete, setFacultyToDelete] = useState<FacultyMember | null>(null);

  // Fetch faculty dataset
  const fetchFaculty = async (isRef = false) => {
    if (isRef) setIsRefreshing(true);
    else setIsLoading(true);

    try {
      const res = await fetch("/api/faculty");
      const data = await res.json();
      if (data.success) {
        setFaculty(data.faculty);
        setFilteredFaculty(data.faculty);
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
    fetchFaculty();
  }, []);

  // Sync filters & search queries
  useEffect(() => {
    let result = [...faculty];

    // Search query match (name, employeeId, phone, email)
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (f) =>
          f.name.toLowerCase().includes(query) ||
          f.employeeId.toLowerCase().includes(query) ||
          f.phone.includes(query) ||
          f.email.toLowerCase().includes(query)
      );
    }

    // Department match
    if (selectedDept !== "ALL") {
      result = result.filter((f) => f.department === selectedDept);
    }

    // Employment type match
    if (selectedType !== "ALL") {
      result = result.filter((f) => f.employmentType === selectedType);
    }

    // Active status match
    if (selectedStatus !== "ALL") {
      result = result.filter((f) => f.status === selectedStatus);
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

    setFilteredFaculty(result);
    setCurrentPage(1); // Reset page on filter
  }, [faculty, searchQuery, selectedDept, selectedType, selectedStatus, sortField, sortOrder]);

  // Handle Sort triggers
  const handleSort = (field: keyof FacultyMember) => {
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
      setSelectedIds(filteredFaculty.map((f) => f.id));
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
  const totalPages = Math.ceil(filteredFaculty.length / itemsPerPage);
  const paginatedFaculty = filteredFaculty.slice(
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
  const triggerDelete = (member: FacultyMember) => {
    setFacultyToDelete(member);
    setShowDeleteModal(true);
    setActiveMenuId(null);
  };

  const handleDeleteSubmit = async () => {
    if (!facultyToDelete) return;
    try {
      const res = await fetch(`/api/faculty?id=${facultyToDelete.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        toast({ title: "Faculty Removed", description: `${facultyToDelete.name}'s records deleted.`, variant: "success" });
        fetchFaculty();
      } else {
        toast({ title: "Delete Error", description: data.error || "Failed to remove entry.", variant: "danger" });
      }
    } catch (err) {
      toast({ title: "Connection Error", description: "Internal API call failed.", variant: "danger" });
    } finally {
      setShowDeleteModal(false);
      setFacultyToDelete(null);
    }
  };

  // Bulk actions operations
  const handleBulkExport = async (format: string) => {
    try {
      const res = await fetch(`/api/faculty/export?format=${format}`);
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
          fetch(`/api/faculty?id=${id}`, {
            method: "DELETE",
          })
        )
      );
      toast({ title: "Bulk Removal Complete", description: `Archived ${selectedIds.length} profiles.`, variant: "success" });
      setSelectedIds([]);
      fetchFaculty();
    } catch (err) {
      toast({ title: "Operation Failure", description: "Failed during bulk deletion.", variant: "danger" });
    }
  };

  const handlePrint = (member: FacultyMember) => {
    toast({ title: "Print Queue", description: `Generating profile sheet for ${member.name}.`, variant: "info" });
  };

  return (
    <div className="space-y-6 text-left select-none">
      
      {/* HEADER CONTROLS */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-border-site/60 pb-5">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-text-primary">
            Faculty Directory
          </h1>
          <p className="text-xs text-text-secondary mt-1">
            Access directory list, sort, search, filters, and allocate courses.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/faculties/registration">
            <Button size="sm" className="flex items-center gap-1.5 font-bold text-xs">
              <UserPlus className="h-4.5 w-4.5" /> Staff Registration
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
            onClick={() => fetchFaculty(true)}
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
              placeholder="Search Name, Employee ID, Phone, Designation..."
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
              <option value="Mathematics">Mathematics</option>
              <option value="Physics">Physics</option>
            </select>
          </div>

          {/* Employment Type Filter */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-bold text-text-secondary select-none">Type:</span>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="flex-1 px-3 py-2 text-xs bg-background-site border border-border-site rounded-xl focus:outline-none focus:ring-2 focus:ring-accent font-semibold"
            >
              <option value="ALL">All Types</option>
              <option value="FULL_TIME">Full Time</option>
              <option value="PART_TIME">Part Time</option>
              <option value="CONTRACT">Contract</option>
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
                    <span className="capitalize">{col.replace("Rate", " %").replace("Score", " Rating").replace("Id", " ID")}</span>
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
              <Trash className="h-3.5 w-3.5" /> Archive / Remove
            </Button>
          </div>
        </motion.div>
      )}

      {/* DIRECTORY TABLE */}
      <Card className="overflow-hidden border-border-site/70">
        <div className="overflow-x-auto w-full">
          <table className="w-full border-collapse text-left text-xs text-text-primary">
            {/* HEADER */}
            <thead className="bg-background-site/75 border-b border-border-site/80 text-[10px] uppercase font-bold text-text-secondary select-none">
              <tr>
                <th className="p-4 w-12 text-center">
                  <input
                    type="checkbox"
                    checked={selectedIds.length === filteredFaculty.length && filteredFaculty.length > 0}
                    onChange={handleSelectAll}
                    className="h-4 w-4 rounded border-border-site text-primary focus:ring-accent"
                  />
                </th>
                {visibleColumns.photo && <th className="p-4 w-16">Photo</th>}
                
                {visibleColumns.employeeId && (
                  <th className="p-4 cursor-pointer hover:text-text-primary" onClick={() => handleSort("employeeId")}>
                    <div className="flex items-center gap-1">
                      Employee ID <ArrowUpDown className="h-3 w-3" />
                    </div>
                  </th>
                )}
                
                {visibleColumns.name && (
                  <th className="p-4 cursor-pointer hover:text-text-primary" onClick={() => handleSort("name")}>
                    <div className="flex items-center gap-1">
                      Faculty Name <ArrowUpDown className="h-3 w-3" />
                    </div>
                  </th>
                )}
                
                {visibleColumns.department && <th className="p-4">Department</th>}
                {visibleColumns.designation && <th className="p-4">Designation</th>}
                {visibleColumns.email && <th className="p-4">Email</th>}
                {visibleColumns.phone && <th className="p-4">Phone</th>}
                
                {visibleColumns.attendanceRate && (
                  <th className="p-4 cursor-pointer hover:text-text-primary" onClick={() => handleSort("attendanceRate")}>
                    <div className="flex items-center gap-1">
                      Attendance <ArrowUpDown className="h-3 w-3" />
                    </div>
                  </th>
                )}
                
                {visibleColumns.performanceScore && (
                  <th className="p-4 cursor-pointer hover:text-text-primary" onClick={() => handleSort("performanceScore")}>
                    <div className="flex items-center gap-1">
                      Rating <ArrowUpDown className="h-3 w-3" />
                    </div>
                  </th>
                )}

                {visibleColumns.status && <th className="p-4">Status</th>}
                <th className="p-4 w-16 text-center">Actions</th>
              </tr>
            </thead>

            {/* BODY */}
            <tbody className="divide-y divide-border-site/50 bg-surface">
              {paginatedFaculty.length > 0 ? (
                paginatedFaculty.map((member) => {
                  const isRowSelected = selectedIds.includes(member.id);
                  const isMenuOpen = activeMenuId === member.id;

                  return (
                    <tr
                      key={member.id}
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
                          onChange={(e) => handleSelectRow(member.id, e.target.checked)}
                          className="h-4 w-4 rounded border-border-site text-primary focus:ring-accent"
                        />
                      </td>

                      {/* Photo */}
                      {visibleColumns.photo && (
                        <td className="p-4">
                          <img
                            src={member.photo}
                            alt={member.name}
                            className="h-9 w-9 rounded-full object-cover border border-border-site"
                          />
                        </td>
                      )}

                      {/* Employee ID */}
                      {visibleColumns.employeeId && (
                        <td className="p-4 font-mono font-bold text-[11px] text-text-primary">
                          {member.employeeId}
                        </td>
                      )}

                      {/* Name */}
                      {visibleColumns.name && (
                        <td className="p-4">
                          <Link href={`/faculties/${member.id}`} className="font-extrabold hover:underline hover:text-primary">
                            {member.name}
                          </Link>
                          <div className="text-[10px] text-text-secondary font-semibold">{member.employmentType.replace("_", " ")}</div>
                        </td>
                      )}

                      {/* Department */}
                      {visibleColumns.department && <td className="p-4">{member.department}</td>}
                      {/* Designation */}
                      {visibleColumns.designation && <td className="p-4 truncate max-w-[120px] font-semibold text-text-secondary">{member.designation}</td>}
                      {/* Email */}
                      {visibleColumns.email && <td className="p-4 text-text-secondary truncate max-w-[130px]">{member.email}</td>}
                      {/* Phone */}
                      {visibleColumns.phone && <td className="p-4 text-text-secondary">{member.phone}</td>}

                      {/* Attendance */}
                      {visibleColumns.attendanceRate && (
                        <td className="p-4">
                          <span className={cn(
                            "font-bold",
                            member.attendanceRate >= 95 ? "text-success" : "text-warning"
                          )}>
                            {member.attendanceRate}%
                          </span>
                        </td>
                      )}

                      {/* Performance Rating */}
                      {visibleColumns.performanceScore && (
                        <td className="p-4 font-mono font-bold text-center">
                          ★ {member.performanceScore}
                        </td>
                      )}

                      {/* Status */}
                      {visibleColumns.status && (
                        <td className="p-4 select-none">
                          <span className={cn(
                            "h-2 w-2 rounded-full inline-block mr-1.5",
                            member.status === "ACTIVE" ? "bg-success" : "bg-text-secondary"
                          )} />
                          <span className="font-semibold text-text-secondary">{member.status}</span>
                        </td>
                      )}

                      {/* Actions */}
                      <td className="p-4 text-center relative select-none">
                        <button
                          onClick={() => setActiveMenuId(isMenuOpen ? null : member.id)}
                          className="p-1 rounded hover:bg-background-site text-text-secondary hover:text-text-primary cursor-pointer transition-premium"
                        >
                          <MoreHorizontal className="h-4.5 w-4.5" />
                        </button>

                        {isMenuOpen && (
                          <div className="absolute right-6 top-12 z-30 w-44 bg-surface border border-border-site shadow-premium rounded-xl p-1.5 space-y-0.5 text-left">
                            <Link href={`/faculties/${member.id}`}>
                              <button className="w-full flex items-center gap-2 px-2 py-1.5 text-[11px] font-semibold text-text-secondary hover:text-text-primary hover:bg-background-site rounded-lg cursor-pointer">
                                <Eye className="h-3.5 w-3.5" /> View Profile
                              </button>
                            </Link>
                            
                            <button
                              onClick={() => handlePrint(member)}
                              className="w-full flex items-center gap-2 px-2 py-1.5 text-[11px] font-semibold text-text-secondary hover:text-text-primary hover:bg-background-site rounded-lg cursor-pointer"
                            >
                              <Printer className="h-3.5 w-3.5" /> Print Details
                            </button>

                            <button
                              onClick={() => triggerDelete(member)}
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
                  <td colSpan={12} className="p-8 text-center text-text-secondary font-medium">
                    No faculty directory entries matching search criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        {totalPages > 1 && (
          <div className="p-4 border-t border-border-site/60 bg-background-site/10 flex items-center justify-between select-none">
            <span className="text-[10px] text-text-secondary font-semibold">
              Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filteredFaculty.length)} of {filteredFaculty.length} entries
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

      {/* DELETE MODAL */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Archive Faculty File"
        size="sm"
      >
        <div className="space-y-4 text-left">
          <div className="p-3 bg-danger/10 border border-danger/25 text-danger rounded-xl flex items-start gap-2.5">
            <AlertTriangle className="h-5 w-5 flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-[11px] font-bold">Verify record archive action</div>
              <p className="text-[10px] mt-0.5 leading-relaxed text-danger/90">
                Are you sure you want to delete and archive the record for <span className="font-bold">{facultyToDelete?.name}</span>? 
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
