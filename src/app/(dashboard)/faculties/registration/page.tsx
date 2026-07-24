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

export default function FacultyRegistrationPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    // Step 1: Personal
    name: "",
    employeeId: `EMP2026${Math.floor(Math.random() * 900) + 100}`,
    gender: "MALE",
    dob: "",
    bloodGroup: "O+",
    nationality: "Indian",
    maritalStatus: "SINGLE",
    email: "",
    phone: "",
    address: "",
    emergencyContact: "",
    emergencyPhone: "",

    // Step 2: Professional
    department: "Computer Science",
    designation: "Assistant Professor",
    employmentType: "FULL_TIME",
    joiningDate: "",
    experience: "",
    qualification: "Ph.D. in Computer Science",
    specialization: "",
    skills: "",

    // Step 3: Teaching allocations
    subjectsAllocated: "CS101 (Computer Science 101)",
    classesAllocated: "Grade 10-A, Grade 12-C",
    teachingMode: "OFFLINE", // OFFLINE, ONLINE, HYBRID
    maxWeeklyHours: 20,

    // Step 4: Documents checklist
    docsUploaded: {
      aadhaar: false,
      pan: false,
      qualificationCert: false,
      experienceCert: false,
      appointmentLetter: false,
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
      description: `Attached credential file.`,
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
      if (!formData.joiningDate || !formData.qualification) {
        toast({ title: "Validation Warning", description: "Joining date and qualification are required.", variant: "warning" });
        return;
      }
    }
    if (currentStep === 3) {
      if (!formData.subjectsAllocated) {
        toast({ title: "Validation Warning", description: "Please allocate at least one subject.", variant: "warning" });
        return;
      }
    }

    setCurrentStep((prev) => Math.min(prev + 1, 5));
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  // Form submission
  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/faculty", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (data.success) {
        toast({
          title: "Registration Success",
          description: `Successfully registered faculty file: ${formData.name}`,
          variant: "success",
        });
        router.push("/faculties");
      } else {
        toast({ title: "Submission Error", description: data.error || "Failed to process registration.", variant: "danger" });
      }
    } catch (err) {
      toast({ title: "Connection Failed", description: "Failed to connect to core databases.", variant: "danger" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const stepsList = [
    { num: 1, label: "Personal Information", icon: User },
    { num: 2, label: "Professional Details", icon: Shield },
    { num: 3, label: "Teaching Setup", icon: GraduationCap },
    { num: 4, label: "Verify Documents", icon: FileText },
    { num: 5, label: "Review & Submit", icon: CheckCircle },
  ];

  return (
    <div className="space-y-6 text-left select-none max-w-4xl mx-auto">
      
      {/* HEADER WITH STEP BAR */}
      <div className="flex items-center gap-3 border-b border-border-site/60 pb-5">
        <button
          onClick={() => router.push("/faculties")}
          className="p-2 rounded-xl border hover:bg-background-site text-text-secondary hover:text-text-primary cursor-pointer transition-premium"
        >
          <ArrowLeft className="h-4.5 w-4.5" />
        </button>
        <div>
          <h1 className="text-xl font-black tracking-tight text-text-primary">
            Faculty Registration Form
          </h1>
          <p className="text-xs text-text-secondary">
            Process employee onboarding in a structured 5-step wizard.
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

      {/* STEP PANELS */}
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
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-text-secondary">Step 1: Personal Details</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-semibold">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-text-secondary">Full Name *</label>
                  <input
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    placeholder="e.g. Dr. Ananya Sen"
                    className="w-full px-3.5 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-text-secondary">Employee ID *</label>
                  <input
                    value={formData.employeeId}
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
                  <input
                    value={formData.bloodGroup}
                    onChange={(e) => handleInputChange("bloodGroup", e.target.value)}
                    placeholder="A+"
                    className="w-full px-3.5 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-text-secondary">Marital Status</label>
                  <select
                    value={formData.maritalStatus}
                    onChange={(e) => handleInputChange("maritalStatus", e.target.value)}
                    className="w-full px-3 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="SINGLE">Single</option>
                    <option value="MARRIED">Married</option>
                    <option value="DIVORCED">Divorced</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-text-secondary">Email Address *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    placeholder="faculty@skillage.in"
                    className="w-full px-3.5 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-text-secondary">Phone Number *</label>
                  <input
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    placeholder="+91 98765 12345"
                    className="w-full px-3.5 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-text-secondary">Emergency Contact Name</label>
                  <input
                    value={formData.emergencyContact}
                    onChange={(e) => handleInputChange("emergencyContact", e.target.value)}
                    placeholder="Emergency Contact"
                    className="w-full px-3.5 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none"
                  />
                </div>

                <div className="space-y-1 md:col-span-3">
                  <label className="text-[10px] uppercase font-bold text-text-secondary">Residential Address</label>
                  <textarea
                    rows={2}
                    value={formData.address}
                    onChange={(e) => handleInputChange("address", e.target.value)}
                    placeholder="Enter complete permanent street address..."
                    className="w-full px-3.5 py-2 bg-background-site border border-border-site rounded-xl focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                  />
                </div>

              </div>
            </motion.div>
          )}

          {/* STEP 2: PROFESSIONAL DETAILS */}
          {currentStep === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-4"
            >
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-text-secondary">Step 2: Professional Information</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-semibold">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-text-secondary">Department</label>
                  <select
                    value={formData.department}
                    onChange={(e) => handleInputChange("department", e.target.value)}
                    className="w-full px-3 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="Computer Science">Computer Science</option>
                    <option value="Mathematics">Mathematics</option>
                    <option value="Physics">Physics</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-text-secondary">Designation</label>
                  <input
                    value={formData.designation}
                    onChange={(e) => handleInputChange("designation", e.target.value)}
                    placeholder="e.g. Assistant Professor"
                    className="w-full px-3.5 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-text-secondary">Employment Type</label>
                  <select
                    value={formData.employmentType}
                    onChange={(e) => handleInputChange("employmentType", e.target.value)}
                    className="w-full px-3 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="FULL_TIME">Full Time</option>
                    <option value="PART_TIME">Part Time</option>
                    <option value="CONTRACT">Contract</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-text-secondary">Joining Date *</label>
                  <input
                    type="date"
                    value={formData.joiningDate}
                    onChange={(e) => handleInputChange("joiningDate", e.target.value)}
                    className="w-full px-3.5 py-2 bg-background-site border border-border-site rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-text-secondary">Qualification *</label>
                  <input
                    value={formData.qualification}
                    onChange={(e) => handleInputChange("qualification", e.target.value)}
                    placeholder="e.g. Ph.D. in CS"
                    className="w-full px-3.5 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-text-secondary">Years of Experience</label>
                  <input
                    type="number"
                    value={formData.experience}
                    onChange={(e) => handleInputChange("experience", e.target.value)}
                    placeholder="e.g. 5"
                    className="w-full px-3.5 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none"
                  />
                </div>

              </div>
            </motion.div>
          )}

          {/* STEP 3: TEACHING ALLOCATIONS */}
          {currentStep === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-4"
            >
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-text-secondary">Step 3: Teaching Allocations Details</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-semibold">
                
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-text-secondary">Allocated Subjects *</label>
                  <input
                    value={formData.subjectsAllocated}
                    onChange={(e) => handleInputChange("subjectsAllocated", e.target.value)}
                    placeholder="e.g. CS101, CS102"
                    className="w-full px-3.5 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-text-secondary">Allocated Classes</label>
                  <input
                    value={formData.classesAllocated}
                    onChange={(e) => handleInputChange("classesAllocated", e.target.value)}
                    placeholder="e.g. Grade 10-A, 10-B"
                    className="w-full px-3.5 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-text-secondary">Teaching Mode</label>
                  <select
                    value={formData.teachingMode}
                    onChange={(e) => handleInputChange("teachingMode", e.target.value)}
                    className="w-full px-3 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none"
                  >
                    <option value="OFFLINE">Offline Sessions</option>
                    <option value="ONLINE">Online Sessions</option>
                    <option value="HYBRID">Hybrid Sessions</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-text-secondary">Max Weekly Hours</label>
                  <input
                    type="number"
                    value={formData.maxWeeklyHours}
                    onChange={(e) => handleInputChange("maxWeeklyHours", Number(e.target.value))}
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
                  { key: "aadhaar", label: "Aadhaar Card / Identity Proof" },
                  { key: "pan", label: "PAN Card / Tax Registration" },
                  { key: "qualificationCert", label: "Highest Qualification Degree Certificate" },
                  { key: "experienceCert", label: "Relieving / Experience Certificate" },
                  { key: "appointmentLetter", label: "Signed Appointment Letter" },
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
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-text-secondary">Step 5: Review & Submit Onboarding</h3>
              
              <div className="p-4 bg-background-site/70 border border-border-site rounded-xl space-y-4">
                {/* Personal review */}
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
                      <span className="text-text-secondary text-[10px]">Marital Status</span>
                      <div className="font-bold">{formData.maritalStatus}</div>
                    </div>
                  </div>
                </div>

                {/* Professional review */}
                <div>
                  <h4 className="font-extrabold text-primary border-b pb-1 select-none">2. Professional Details</h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-2.5 gap-x-4 mt-2">
                    <div>
                      <span className="text-text-secondary text-[10px]">Department</span>
                      <div className="font-bold">{formData.department}</div>
                    </div>
                    <div>
                      <span className="text-text-secondary text-[10px]">Designation</span>
                      <div className="font-bold">{formData.designation}</div>
                    </div>
                    <div>
                      <span className="text-text-secondary text-[10px]">Joining Date</span>
                      <div className="font-bold">{formData.joiningDate}</div>
                    </div>
                    <div>
                      <span className="text-text-secondary text-[10px]">Qualification</span>
                      <div className="font-bold">{formData.qualification}</div>
                    </div>
                  </div>
                </div>

                {/* Course Allocations review */}
                <div>
                  <h4 className="font-extrabold text-primary border-b pb-1 select-none">3. Course Allocations</h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-2.5 gap-x-4 mt-2">
                    <div>
                      <span className="text-text-secondary text-[10px]">Subjects</span>
                      <div className="font-bold">{formData.subjectsAllocated}</div>
                    </div>
                    <div>
                      <span className="text-text-secondary text-[10px]">Weekly Hours</span>
                      <div className="font-bold">{formData.maxWeeklyHours} hrs</div>
                    </div>
                    <div>
                      <span className="text-text-secondary text-[10px]">Mode</span>
                      <div className="font-bold">{formData.teachingMode}</div>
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
