"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  User, Shield, GraduationCap, FileText, CheckCircle, ArrowLeft, 
  ArrowRight, Upload, Info, HelpCircle, Edit3, Loader2, Check 
} from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function AdmissionsWizardPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Unified form states
  const [formData, setFormData] = useState({
    // Step 1: Personal
    name: "",
    admissionNo: `SK${Date.now().toString().slice(-6)}`,
    regNo: `REG${Math.floor(Math.random() * 900000) + 100000}`,
    photoUrl: "",
    gender: "MALE",
    dob: "",
    bloodGroup: "O+",
    nationality: "Indian",
    religion: "Hinduism",
    category: "GENERAL",
    language: "English",
    email: "",
    phone: "",
    address: "",

    // Step 2: Guardian
    fatherName: "",
    fatherOccupation: "",
    fatherPhone: "",
    fatherEmail: "",
    motherName: "",
    motherOccupation: "",
    motherPhone: "",
    motherEmail: "",
    guardianName: "",
    guardianRelation: "FATHER",
    guardianPhone: "",
    guardianEmail: "",
    guardianAddress: "",
    emergencyContact: "",
    emergencyPhone: "",

    // Step 3: Academics
    department: "Computer Science",
    course: "B.Tech Computer Science",
    semester: "Semester 1",
    section: "A",
    rollNumber: "",
    academicYear: "2026-2030",
    admissionDate: "",
    previousInstitution: "",
    previousQualification: "",

    // Step 4: Documents (Checklist representation)
    docsUploaded: {
      passportPhoto: false,
      aadhaar: false,
      transferCertificate: false,
      markList: false,
      birthCertificate: false,
    }
  });

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const toggleDocUpload = (docKey: string) => {
    setFormData((prev) => ({
      ...prev,
      docsUploaded: {
        ...prev.docsUploaded,
        [docKey]: !(prev.docsUploaded as any)[docKey],
      }
    }));
    toast({
      title: "Document Checked",
      description: `Simulated document file checked/attached.`,
      variant: "success",
    });
  };

  // Steps Navigation
  const handleNext = () => {
    if (currentStep === 1) {
      if (!formData.name || !formData.email || !formData.phone) {
        toast({ title: "Validation Warning", description: "Name, email, and phone are required.", variant: "warning" });
        return;
      }
    }
    if (currentStep === 2) {
      if (!formData.guardianName || !formData.guardianPhone) {
        toast({ title: "Validation Warning", description: "Guardian Name and emergency contact phone are required.", variant: "warning" });
        return;
      }
    }
    if (currentStep === 3) {
      if (!formData.admissionDate) {
        toast({ title: "Validation Warning", description: "Please specify the Admission Date.", variant: "warning" });
        return;
      }
    }

    setCurrentStep((prev) => Math.min(prev + 1, 5));
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  // Form submission to API endpoint
  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (data.success) {
        toast({
          title: "Admission Complete",
          description: `Successfully registered student record: ${formData.name}`,
          variant: "success",
        });
        router.push("/students");
      } else {
        toast({ title: "Submission Error", description: data.error || "Failed to process admission.", variant: "danger" });
      }
    } catch (err) {
      toast({ title: "Connection Failed", description: "Failed to connect to core databases.", variant: "danger" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const stepsList = [
    { num: 1, label: "Personal Details", icon: User },
    { num: 2, label: "Guardian Profile", icon: Shield },
    { num: 3, label: "Academic Details", icon: GraduationCap },
    { num: 4, label: "Verify Documents", icon: FileText },
    { num: 5, label: "Review & Submit", icon: CheckCircle },
  ];

  return (
    <div className="space-y-6 text-left select-none max-w-4xl mx-auto">
      
      {/* HEADER WITH STEP BAR */}
      <div className="flex items-center gap-3 border-b border-border-site/60 pb-5">
        <button
          onClick={() => router.push("/students")}
          className="p-2 rounded-xl border hover:bg-background-site text-text-secondary hover:text-text-primary cursor-pointer transition-premium"
        >
          <ArrowLeft className="h-4.5 w-4.5" />
        </button>
        <div>
          <h1 className="text-xl font-black tracking-tight text-text-primary">
            Student Admission Form
          </h1>
          <p className="text-xs text-text-secondary">
            Process registrations in a structured 5-step wizard.
          </p>
        </div>
      </div>

      {/* STEP GRID INDICATOR */}
      <div className="grid grid-cols-5 gap-2 border-b border-border-site/45 pb-6">
        {stepsList.map((step) => {
          const StepIcon = step.icon;
          const isActive = currentStep === step.num;
          const isDone = currentStep > step.num;

          return (
            <div key={step.num} className="flex flex-col items-center text-center space-y-2">
              <div className={`h-8.5 w-8.5 rounded-full flex items-center justify-center border transition-premium ${
                isActive ? "bg-primary border-primary text-white shadow-soft" :
                isDone ? "bg-secondary/15 border-secondary/30 text-secondary" :
                "bg-surface border-border-site text-text-secondary"
              }`}>
                {isDone ? <Check className="h-4 w-4 stroke-[3]" /> : <StepIcon className="h-4 w-4" />}
              </div>
              <span className={`text-[10px] font-bold hidden sm:inline-block ${
                isActive ? "text-text-primary font-black" : "text-text-secondary"
              }`}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* STEP PANELS WITH FRAMER MOTION TRANSITIONS */}
      <Card className="shadow-premium border-border-site/70 p-6 min-h-[420px] flex flex-col justify-between">
        <AnimatePresence mode="wait">
          
          {/* STEP 1: PERSONAL DETAILS */}
          {currentStep === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-4"
            >
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-text-secondary">Step 1: Student Personal Details</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-semibold">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-text-secondary">Full Name *</label>
                  <input
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    placeholder="e.g. Rohan Sharma"
                    className="w-full px-3.5 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-text-secondary">Admission Number *</label>
                  <input
                    value={formData.admissionNo}
                    disabled
                    className="w-full px-3.5 py-2.5 bg-background-site/70 border border-border-site rounded-xl text-text-secondary font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-text-secondary">Reg Number *</label>
                  <input
                    value={formData.regNo}
                    disabled
                    className="w-full px-3.5 py-2.5 bg-background-site/70 border border-border-site rounded-xl text-text-secondary font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-text-secondary">Gender</label>
                  <select
                    value={formData.gender}
                    onChange={(e) => handleInputChange("gender", e.target.value)}
                    className="w-full px-3 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="MALE">Male</option>
                    <option value="FEMALE">Female</option>
                    <option value="OTHER">Other</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-text-secondary">Date of Birth</label>
                  <input
                    type="date"
                    value={formData.dob}
                    onChange={(e) => handleInputChange("dob", e.target.value)}
                    className="w-full px-3.5 py-2 bg-background-site border border-border-site rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-text-secondary">Blood Group</label>
                  <select
                    value={formData.bloodGroup}
                    onChange={(e) => handleInputChange("bloodGroup", e.target.value)}
                    className="w-full px-3 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="O+">O Rh D positive (O+)</option>
                    <option value="A+">A Rh D positive (A+)</option>
                    <option value="B+">B Rh D positive (B+)</option>
                    <option value="AB+">AB Rh D positive (AB+)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-text-secondary">Email Address *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    placeholder="student@example.com"
                    className="w-full px-3.5 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-text-secondary">Phone Number *</label>
                  <input
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    placeholder="+91 99999 88888"
                    className="w-full px-3.5 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-text-secondary">Nationality</label>
                  <input
                    value={formData.nationality}
                    onChange={(e) => handleInputChange("nationality", e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div className="space-y-1 md:col-span-3">
                  <label className="text-[10px] uppercase font-bold text-text-secondary">Residential Address</label>
                  <textarea
                    rows={2}
                    value={formData.address}
                    onChange={(e) => handleInputChange("address", e.target.value)}
                    placeholder="Enter complete permanent street address details..."
                    className="w-full px-3.5 py-2 bg-background-site border border-border-site rounded-xl focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                  />
                </div>

              </div>
            </motion.div>
          )}

          {/* STEP 2: GUARDIAN DETAILS */}
          {currentStep === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-4"
            >
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-text-secondary">Step 2: Guardian Details</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-semibold">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-text-secondary">Father's Name</label>
                  <input
                    value={formData.fatherName}
                    onChange={(e) => handleInputChange("fatherName", e.target.value)}
                    placeholder="Father Name"
                    className="w-full px-3.5 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-text-secondary">Mother's Name</label>
                  <input
                    value={formData.motherName}
                    onChange={(e) => handleInputChange("motherName", e.target.value)}
                    placeholder="Mother Name"
                    className="w-full px-3.5 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-text-secondary">Guardian Name *</label>
                  <input
                    value={formData.guardianName}
                    onChange={(e) => handleInputChange("guardianName", e.target.value)}
                    placeholder="Full name of acting guardian"
                    className="w-full px-3.5 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-text-secondary">Relation</label>
                    <select
                      value={formData.guardianRelation}
                      onChange={(e) => handleInputChange("guardianRelation", e.target.value)}
                      className="w-full px-3 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                    >
                      <option value="FATHER">Father</option>
                      <option value="MOTHER">Mother</option>
                      <option value="UNCLE">Uncle</option>
                      <option value="AUNT">Aunt</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-text-secondary">Emergency Phone *</label>
                    <input
                      value={formData.guardianPhone}
                      onChange={(e) => handleInputChange("guardianPhone", e.target.value)}
                      placeholder="Contact details"
                      className="w-full px-3.5 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                </div>

                <div className="space-y-1 md:col-span-2">
                  <label className="text-[10px] uppercase font-bold text-text-secondary">Guardian Address</label>
                  <textarea
                    rows={2}
                    value={formData.guardianAddress}
                    onChange={(e) => handleInputChange("guardianAddress", e.target.value)}
                    className="w-full px-3.5 py-2 bg-background-site border border-border-site rounded-xl focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                  />
                </div>

              </div>
            </motion.div>
          )}

          {/* STEP 3: ACADEMIC DETAILS */}
          {currentStep === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-4"
            >
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-text-secondary">Step 3: Academic Details</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-semibold">
                
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-text-secondary">Department</label>
                  <select
                    value={formData.department}
                    onChange={(e) => handleInputChange("department", e.target.value)}
                    className="w-full px-3 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="Computer Science">Computer Science</option>
                    <option value="Electrical Engineering">Electrical Engineering</option>
                    <option value="Mechanical Engineering">Mechanical Engineering</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-text-secondary">Course</label>
                  <input
                    value={formData.course}
                    onChange={(e) => handleInputChange("course", e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-text-secondary">Semester</label>
                    <input
                      value={formData.semester}
                      onChange={(e) => handleInputChange("semester", e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-text-secondary">Roll Number</label>
                    <input
                      value={formData.rollNumber}
                      onChange={(e) => handleInputChange("rollNumber", e.target.value)}
                      placeholder="e.g. CS-45"
                      className="w-full px-3.5 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-text-secondary">Admission Date *</label>
                  <input
                    type="date"
                    value={formData.admissionDate}
                    onChange={(e) => handleInputChange("admissionDate", e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-text-secondary">Previous Institution</label>
                  <input
                    value={formData.previousInstitution}
                    onChange={(e) => handleInputChange("previousInstitution", e.target.value)}
                    placeholder="Name of high school"
                    className="w-full px-3.5 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-text-secondary">Qualification</label>
                  <input
                    value={formData.previousQualification}
                    onChange={(e) => handleInputChange("previousQualification", e.target.value)}
                    placeholder="e.g. Class 12 CBSE"
                    className="w-full px-3.5 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none"
                  />
                </div>

              </div>
            </motion.div>
          )}

          {/* STEP 4: VERIFY DOCUMENTS */}
          {currentStep === 4 && (
            <motion.div
              key="step-4"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-4"
            >
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-text-secondary">Step 4: Verify Documents</h3>
              
              <div className="space-y-3.5">
                {[
                  { key: "passportPhoto", label: "Passport Size Photograph" },
                  { key: "aadhaar", label: "Aadhaar Card / Identification" },
                  { key: "transferCertificate", label: "Transfer Certificate (TC)" },
                  { key: "markList", label: "Grade 12 Consolidated Marksheet" },
                  { key: "birthCertificate", label: "Birth Certificate" },
                ].map((doc) => {
                  const uploaded = (formData.docsUploaded as any)[doc.key];
                  return (
                    <div
                      key={doc.key}
                      onClick={() => toggleDocUpload(doc.key)}
                      className={`p-3.5 border rounded-xl flex items-center justify-between cursor-pointer transition-premium ${
                        uploaded ? "border-secondary/25 bg-secondary/[0.03]" : "border-border-site hover:bg-background-site/45"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-1.5 rounded-lg border ${
                          uploaded ? "bg-secondary text-white border-secondary" : "bg-surface text-text-secondary"
                        }`}>
                          <Upload className="h-4 w-4" />
                        </div>
                        <span className="text-xs font-bold text-text-primary">{doc.label}</span>
                      </div>
                      
                      <span className={`text-[10px] font-bold uppercase ${
                        uploaded ? "text-secondary" : "text-text-secondary"
                      }`}>
                        {uploaded ? "✓ Attached File" : "Click to Upload File"}
                      </span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* STEP 5: REVIEW & SUBMIT */}
          {currentStep === 5 && (
            <motion.div
              key="step-5"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-5 text-xs text-left"
            >
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-text-secondary">Step 5: Review & Submit Entry</h3>
              
              <div className="p-4 bg-background-site/70 border border-border-site rounded-xl space-y-4">
                {/* Personal grid review */}
                <div>
                  <h4 className="font-extrabold text-primary border-b pb-1 select-none">1. Personal Information</h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-2.5 gap-x-4 mt-2">
                    <div>
                      <span className="text-text-secondary text-[10px]">Name</span>
                      <div className="font-bold">{formData.name}</div>
                    </div>
                    <div>
                      <span className="text-text-secondary text-[10px]">Email</span>
                      <div className="font-bold truncate">{formData.email}</div>
                    </div>
                    <div>
                      <span className="text-text-secondary text-[10px]">Phone</span>
                      <div className="font-bold">{formData.phone}</div>
                    </div>
                    <div>
                      <span className="text-text-secondary text-[10px]">Gender</span>
                      <div className="font-bold">{formData.gender}</div>
                    </div>
                  </div>
                </div>

                {/* Guardian review */}
                <div>
                  <h4 className="font-extrabold text-primary border-b pb-1 select-none">2. Guardian Information</h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-2.5 gap-x-4 mt-2">
                    <div>
                      <span className="text-text-secondary text-[10px]">Guardian</span>
                      <div className="font-bold">{formData.guardianName}</div>
                    </div>
                    <div>
                      <span className="text-text-secondary text-[10px]">Relation</span>
                      <div className="font-bold">{formData.guardianRelation}</div>
                    </div>
                    <div>
                      <span className="text-text-secondary text-[10px]">Emergency Phone</span>
                      <div className="font-bold">{formData.guardianPhone}</div>
                    </div>
                  </div>
                </div>

                {/* Academics review */}
                <div>
                  <h4 className="font-extrabold text-primary border-b pb-1 select-none">3. Academics Placement</h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-2.5 gap-x-4 mt-2">
                    <div>
                      <span className="text-text-secondary text-[10px]">Department</span>
                      <div className="font-bold">{formData.department}</div>
                    </div>
                    <div>
                      <span className="text-text-secondary text-[10px]">Course</span>
                      <div className="font-bold">{formData.course}</div>
                    </div>
                    <div>
                      <span className="text-text-secondary text-[10px]">Roll No</span>
                      <div className="font-bold">{formData.rollNumber || "TBD"}</div>
                    </div>
                    <div>
                      <span className="text-text-secondary text-[10px]">Admission Date</span>
                      <div className="font-bold">{formData.admissionDate}</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

        </AnimatePresence>

        {/* CONTROLS FOOTER */}
        <div className="pt-6 border-t border-border-site/70 flex justify-between items-center select-none">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={currentStep === 1 || isSubmitting}
            className="text-xs font-bold px-4"
          >
            Back
          </Button>

          {currentStep === 5 ? (
            <Button
              onClick={handleSubmit}
              isLoading={isSubmitting}
              className="text-xs font-bold px-6 bg-secondary hover:bg-secondary/95 border-none"
            >
              Complete Register
            </Button>
          ) : (
            <Button
              onClick={handleNext}
              className="text-xs font-bold px-5 flex items-center gap-1.5"
            >
              Next Step <ArrowRight className="h-4 w-4" />
            </Button>
          )}
        </div>

      </Card>
      
    </div>
  );
}
