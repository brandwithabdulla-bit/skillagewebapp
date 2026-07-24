"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Mail, Lock, Eye, EyeOff, CheckCircle, HelpCircle, 
  ChevronRight, ArrowLeft, Building, Users, GraduationCap, 
  PlayCircle, LogIn, Key, Loader2, AlertCircle, Laptop,
  Phone, Globe, MapPin, TrendingUp, Palette, Film, Cpu, Code2, 
  CreditCard, Building2, Share2, ExternalLink, RefreshCw
} from "lucide-react";
import { useAuth, Role } from "@/providers/auth-provider";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Modal } from "@/components/ui/modal";
import { PasswordStrength } from "@/components/ui/password-strength";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";
import { SKILLAGE_CONTACT, OFFICIAL_SKILLAGE_COURSES, SkillageCourse } from "@/lib/skillage-data-service";

// Wizard Steps
type AuthStep = "welcome" | "portal" | "login" | "forgot" | "otp" | "reset" | "success";

export type LoginPortalType = 
  | "Student Portal" 
  | "Faculty Portal" 
  | "Administration" 
  | "Learning Portal (LMS)";

interface PortalOption {
  id: LoginPortalType;
  title: string;
  icon: React.ElementType;
  description: string;
  role: Role;
  redirect: string;
}

const PORTALS: PortalOption[] = [
  {
    id: "Student Portal",
    title: "Student Portal",
    icon: GraduationCap,
    description: "Access attendance, assignments, homework, recorded classes, fees, certificates, and academic progress.",
    role: "Student",
    redirect: "/students/dashboard",
  },
  {
    id: "Faculty Portal",
    title: "Faculty Portal",
    icon: Users,
    description: "Manage students, attendance, assignments, classes, recorded sessions, grading, and evaluations.",
    role: "Faculty",
    redirect: "/faculties/dashboard",
  },
  {
    id: "Administration",
    title: "Administration",
    icon: Building,
    description: "Manage admissions, finance, reports, staff, academics, and institutional operations.",
    role: "Institution Admin",
    redirect: "/academic/dashboard",
  },
  {
    id: "Learning Portal (LMS)",
    title: "Learning Portal (LMS)",
    icon: PlayCircle,
    description: "Access premium recorded courses, learning materials, quizzes, and certifications.",
    role: "Student",
    redirect: "/videos",
  },
];

const COURSE_ICON_MAP: Record<string, React.ElementType> = {
  TrendingUp, Building2, CreditCard, Palette, Film, Code2, Cpu, Share2
};

const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const { user, login, forgotPassword, sendOtpCode, verifyOtpCode, resetPassword } = useAuth();
  const { toast } = useToast();

  const [step, setStep] = useState<AuthStep>("welcome");
  const [selectedPortal, setSelectedPortal] = useState<LoginPortalType | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lockoutTimer, setLockoutTimer] = useState(0);
  
  const [showConflictModal, setShowConflictModal] = useState(false);
  const [conflictDetails, setConflictDetails] = useState<any>(null);
  const [pendingCredentials, setPendingCredentials] = useState<any>(null);

  const [recoveryEmail, setRecoveryEmail] = useState("");
  const [otpInput, setOtpInput] = useState<string[]>(new Array(6).fill(""));
  const [sandboxOtpCode, setSandboxOtpCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [resetError, setResetError] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const watchEmail = watch("email");

  useEffect(() => {
    if (user && step !== "success") {
      router.push("/students/dashboard");
    }
  }, [user, router, step]);

  useEffect(() => {
    if (lockoutTimer > 0) {
      const timer = setInterval(() => {
        setLockoutTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [lockoutTimer]);

  const activePortalMeta = PORTALS.find((p) => p.id === selectedPortal) || PORTALS[0];

  const handleLoginSubmit = async (values: LoginFormValues) => {
    if (lockoutTimer > 0) {
      toast({
        title: "Account Temporarily Locked",
        description: `Please wait ${lockoutTimer}s or reset password.`,
        variant: "warning",
      });
      return;
    }

    if (!selectedPortal) {
      toast({ title: "Portal Selection Required", description: "Please choose a portal first.", variant: "warning" });
      setStep("portal");
      return;
    }

    const portal = PORTALS.find((p) => p.id === selectedPortal) || PORTALS[0];
    setIsSubmitting(true);
    
    const loginPayload = {
      email: values.email,
      password: values.password,
      role: portal.role,
      institutionCode: "SKILLAGE",
    };
    setPendingCredentials(loginPayload);

    const res = await login(
      loginPayload.email,
      loginPayload.password,
      loginPayload.role,
      loginPayload.institutionCode
    );

    setIsSubmitting(false);

    if (res.deviceConflict) {
      setConflictDetails(res.activeDevice);
      setShowConflictModal(true);
      return;
    }

    if (res.success) {
      toast({ title: "Access Granted", description: `Welcome to Skillage ${portal.title}.`, variant: "success" });
      router.push(portal.redirect);
    } else {
      toast({ title: "Login Failed", description: res.error || "Credentials invalid", variant: "danger" });
      if (res.error?.includes("Incorrect password")) {
        setLockoutTimer(30);
      }
    }
  };

  const handleTerminatePreviousDevice = async () => {
    if (!pendingCredentials || !selectedPortal) return;
    const portal = PORTALS.find((p) => p.id === selectedPortal) || PORTALS[0];

    setIsSubmitting(true);
    setShowConflictModal(false);

    try {
      await fetch("/api/auth/device/terminate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: `usr_${pendingCredentials.role.toLowerCase().replace(" ", "_")}` }),
      });

      const forceRes = await login(
        pendingCredentials.email,
        pendingCredentials.password,
        pendingCredentials.role,
        "SKILLAGE",
        true
      );

      if (forceRes.success) {
        toast({ title: "Session Conflict Resolved", description: "Logged in on this device. Previous session closed.", variant: "success" });
        router.push(portal.redirect);
      } else {
        toast({ title: "Login Failed", description: forceRes.error || "Retry failed", variant: "danger" });
      }
    } catch (err) {
      toast({ title: "Error", description: "Connection interrupted.", variant: "danger" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleForgotSubmit = async () => {
    if (!recoveryEmail.trim()) {
      toast({ title: "Error", description: "Email address is required.", variant: "warning" });
      return;
    }
    setIsSubmitting(true);
    const res = await forgotPassword(recoveryEmail, "SKILLAGE");
    if (res.success) {
      const otpRes = await sendOtpCode(recoveryEmail, "SKILLAGE");
      setIsSubmitting(false);
      if (otpRes.success) {
        setSandboxOtpCode(otpRes.sandboxOtp || "");
        toast({
          title: "Verification Code Sent",
          description: "A 6-digit code has been dispatched.",
          variant: "success",
        });
        setStep("otp");
        setOtpInput(new Array(6).fill(""));
      } else {
        toast({ title: "OTP Error", description: otpRes.error || "Failed to send code", variant: "danger" });
      }
    } else {
      setIsSubmitting(false);
      toast({ title: "Access Denied", description: res.error || "Email not found", variant: "danger" });
    }
  };

  const handleOtpInput = (val: string, index: number) => {
    if (isNaN(Number(val))) return;
    const newOtp = [...otpInput];
    newOtp[index] = val;
    setOtpInput(newOtp);

    if (val && index < 5) {
      const nextInput = document.getElementById(`otp-char-${index + 1}`) as HTMLInputElement;
      nextInput?.focus();
    }
  };

  const handleOtpKeydown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === "Backspace" && !otpInput[index] && index > 0) {
      const prevInput = document.getElementById(`otp-char-${index - 1}`) as HTMLInputElement;
      prevInput?.focus();
    }
  };

  const handleVerifyOtp = async () => {
    const code = otpInput.join("");
    if (code.length !== 6) {
      toast({ title: "Validation Error", description: "Please enter the complete 6-digit code.", variant: "warning" });
      return;
    }
    setIsSubmitting(true);
    const res = await verifyOtpCode(recoveryEmail, code);
    setIsSubmitting(false);
    if (res.success) {
      toast({ title: "OTP Verified", description: "You can now reset your password.", variant: "success" });
      setNewPassword("");
      setConfirmPassword("");
      setResetError("");
      setStep("reset");
    } else {
      toast({ title: "Invalid Code", description: res.error || "Wrong OTP", variant: "danger" });
    }
  };

  const handlePasswordResetSubmit = async () => {
    if (newPassword !== confirmPassword) {
      setResetError("Passwords do not match.");
      return;
    }

    setResetError("");
    setIsSubmitting(true);
    const res = await resetPassword(recoveryEmail, newPassword, confirmPassword);
    setIsSubmitting(false);

    if (res.success) {
      toast({ title: "Recovery Success", description: "Password reset complete. You may sign in.", variant: "success" });
      setStep("success");
    } else {
      setResetError(res.error || "Reset failed.");
      toast({ title: "Reset Failed", description: res.error || "Policy constraint failure", variant: "danger" });
    }
  };

  const autofillUser = (email: string) => {
    setValue("email", email);
    setValue("password", "password123");
  };

  const slideVariants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0, transition: { duration: 0.3 } },
    exit: { opacity: 0, x: -20, transition: { duration: 0.25 } }
  };

  return (
    <div className="min-h-screen w-full flex bg-background-site dark:bg-background-site select-none overflow-hidden font-sans">
      
      {/* ── LEFT PANEL: CLEAN & FOCUSED SKILLAGE PORTAL BRANDING ── */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary p-8 lg:p-12 flex-col justify-between relative overflow-y-auto no-scrollbar border-r border-border-site/20">
        <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
        <div className="absolute -top-[30%] -left-[30%] w-[80%] h-[80%] rounded-full bg-secondary/15 blur-[120px] pointer-events-none" />

        <div className="space-y-8 relative z-10 my-auto py-4">
          
          {/* PROMINENT LOGO & SUBTITLE */}
          <div className="flex items-center gap-4 text-left">
            <div className="h-16 w-16 rounded-2xl bg-white p-2.5 shadow-premium flex items-center justify-center flex-shrink-0">
              <Image
                src="/logo-mark.svg"
                alt="Skillage Logo"
                width={52}
                height={52}
                className="w-full h-full object-contain"
                priority
              />
            </div>
            <div className="flex flex-col text-left">
              <h2 className="font-black text-2xl tracking-tight text-white leading-tight">
                Skillage Edu Venture LLP
              </h2>
              <p className="text-xs text-secondary font-bold tracking-wide mt-1 flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" /> Malappuram, Kerala
              </p>
            </div>
          </div>

          {/* ABOUT SKILLAGE */}
          <div className="space-y-3 text-left">
            <h1 className="text-3xl font-black text-white leading-tight tracking-tight">
              Welcome to Skillage ERP Portal
            </h1>
            <p className="text-xs text-gray-300 leading-relaxed font-medium max-w-lg">
              Skillage Edu Venture LLP is a career-focused academic institution helping students master industry skills through professional diploma programs, practical training, live projects, and placement assistance.
            </p>
          </div>

          {/* OFFICIAL SKILLAGE COURSE CATALOGUE */}
          <div className="space-y-3.5 text-left">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-white flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-secondary" /> Official Course Programs
              </h3>
              <a
                href="https://skillage.in/courses/"
                target="_blank"
                rel="noreferrer"
                className="text-[11px] font-bold text-secondary hover:underline flex items-center gap-1"
              >
                skillage.in/courses <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {OFFICIAL_SKILLAGE_COURSES.map((course: SkillageCourse) => {
                const IconComp = COURSE_ICON_MAP[course.iconName] || TrendingUp;
                return (
                  <div
                    key={course.id}
                    className="p-3.5 rounded-xl bg-white/10 border border-white/10 hover:bg-white/15 transition-all text-left space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <div className="p-1.5 rounded-lg bg-secondary/20 text-secondary flex-shrink-0">
                        <IconComp className="h-4 w-4" />
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/10 text-secondary">
                        {course.duration}
                      </span>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white leading-tight">{course.title}</h4>
                      <p className="text-[10px] text-gray-300 mt-1 leading-relaxed line-clamp-2 font-medium">
                        {course.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CLICKABLE CONTACT INFORMATION */}
          <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3 text-xs font-semibold text-gray-300">
            <a href={`tel:${SKILLAGE_CONTACT.phone}`} className="hover:text-white flex items-center gap-1.5 transition-colors">
              <Phone className="h-3.5 w-3.5 text-secondary" /> {SKILLAGE_CONTACT.phone}
            </a>
            <a href={SKILLAGE_CONTACT.website} target="_blank" rel="noreferrer" className="hover:text-white flex items-center gap-1.5 transition-colors">
              <Globe className="h-3.5 w-3.5 text-secondary" /> skillage.in
            </a>
            <a href={`mailto:${SKILLAGE_CONTACT.email}`} className="hover:text-white flex items-center gap-1.5 transition-colors">
              <Mail className="h-3.5 w-3.5 text-secondary" /> {SKILLAGE_CONTACT.email}
            </a>
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-secondary" /> {SKILLAGE_CONTACT.address}
            </span>
          </div>

        </div>
      </div>

      {/* ── RIGHT PANEL: FOCUSED LOGIN CARD ── */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12 bg-background-site relative overflow-y-auto">
        <div className="absolute top-[10%] right-[10%] w-[300px] h-[300px] rounded-full bg-secondary/5 blur-[90px] pointer-events-none" />
        <div className="absolute bottom-[10%] left-[10%] w-[250px] h-[250px] rounded-full bg-accent/5 blur-[80px] pointer-events-none" />

        <div className="w-full max-w-[460px] relative z-10 my-auto">
          <Card className="p-7 md:p-8 shadow-premium border-border-site/70 min-h-[480px] flex flex-col justify-between overflow-hidden">
            
            <AnimatePresence mode="wait">
              
              {/* ── STEP 1: WELCOME SCREEN ── */}
              {step === "welcome" && (
                <motion.div
                  key="welcome"
                  variants={slideVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="space-y-6 flex-1 flex flex-col justify-between"
                >
                  <div className="text-center space-y-4">
                    <div className="flex justify-center">
                      <Image
                        src="/logo-mark.svg"
                        alt="Skillage Logo"
                        width={72}
                        height={72}
                        className="rounded-2xl shadow-soft"
                        priority
                      />
                    </div>
                    <div className="space-y-2">
                      <h2 className="text-2xl font-black text-text-primary tracking-tight">
                        Welcome to Skillage
                      </h2>
                      <p className="text-xs text-text-secondary max-w-sm mx-auto leading-relaxed font-medium">
                        Continue to access your learning portal.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3.5 my-auto">
                    <Button
                      onClick={() => setStep("portal")}
                      className="w-full h-11 bg-primary hover:bg-primary-hover text-white font-bold rounded-xl shadow-premium transition-premium flex items-center justify-center gap-2 text-xs"
                    >
                      Continue <ChevronRight className="h-4 w-4" />
                    </Button>
                    
                    <Button
                      variant="outline"
                      onClick={() => toast({
                        title: "Need Assistance?",
                        description: "Call +91 95394 41234 or visit skillage.in for support.",
                        variant: "info",
                      })}
                      className="w-full h-11 font-semibold rounded-xl text-text-secondary hover:text-text-primary border-border-site text-xs flex items-center justify-center gap-2"
                    >
                      <HelpCircle className="h-4 w-4 text-secondary" /> Need Help
                    </Button>
                  </div>

                  {/* Assistance Contacts Footer */}
                  <div className="pt-4 border-t border-border-site/70 text-center space-y-1">
                    <p className="text-[10px] font-extrabold uppercase tracking-wider text-text-secondary">
                      Need assistance?
                    </p>
                    <div className="flex items-center justify-center gap-4 text-xs font-bold text-text-primary">
                      <a href={`tel:${SKILLAGE_CONTACT.phone}`} className="hover:text-primary transition-colors flex items-center gap-1">
                        <Phone className="h-3.5 w-3.5 text-secondary" /> Call: {SKILLAGE_CONTACT.phone}
                      </a>
                      <span>•</span>
                      <a href={SKILLAGE_CONTACT.website} target="_blank" rel="noreferrer" className="hover:text-primary transition-colors flex items-center gap-1">
                        <Globe className="h-3.5 w-3.5 text-secondary" /> Visit: skillage.in
                      </a>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* ── STEP 2: PORTAL SELECTION ── */}
              {step === "portal" && (
                <motion.div
                  key="portal"
                  variants={slideVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="space-y-5 flex-1 flex flex-col justify-between"
                >
                  <div className="space-y-3 text-left">
                    <button
                      onClick={() => setStep("welcome")}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" /> Back
                    </button>
                    <div>
                      <h2 className="text-xl font-black text-text-primary tracking-tight">Choose Portal</h2>
                      <p className="text-xs text-text-secondary mt-1 font-medium">
                        Select the portal you need to access.
                      </p>
                    </div>
                  </div>

                  {/* 4 Portal Cards Grid */}
                  <div className="grid grid-cols-1 gap-3 my-auto">
                    {PORTALS.map((portal) => {
                      const IconComp = portal.icon;
                      const isSelected = selectedPortal === portal.id;
                      return (
                        <Card
                          key={portal.id}
                          onClick={() => {
                            setSelectedPortal(portal.id);
                            setStep("login");
                          }}
                          className={cn(
                            "p-3.5 cursor-pointer transition-all border rounded-2xl flex items-start gap-3.5 hover:border-primary/50 group text-left",
                            isSelected 
                              ? "border-primary bg-primary/5 dark:bg-primary/15 shadow-soft" 
                              : "border-border-site bg-surface/50 hover:bg-surface"
                          )}
                        >
                          <div className="h-9 w-9 rounded-xl bg-primary/10 group-hover:bg-primary text-primary flex items-center justify-center transition-colors flex-shrink-0 mt-0.5">
                            <IconComp className="h-4.5 w-4.5 group-hover:text-white transition-colors" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="text-xs font-extrabold text-text-primary group-hover:text-primary transition-colors flex items-center justify-between">
                              <span>{portal.title}</span>
                              <ChevronRight className="h-3.5 w-3.5 text-text-secondary group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
                            </h3>
                            <p className="text-[11px] text-text-secondary mt-1 leading-relaxed font-medium line-clamp-2">
                              {portal.description}
                            </p>
                          </div>
                        </Card>
                      );
                    })}
                  </div>

                  <div className="pt-3 border-t border-border-site/70 text-center text-[10px] text-text-secondary font-medium">
                    Skillage Academy Access Portal
                  </div>
                </motion.div>
              )}

              {/* ── STEP 3: LOGIN FORM ── */}
              {step === "login" && (
                <motion.div
                  key="login"
                  variants={slideVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="space-y-5 flex-1 flex flex-col justify-between"
                >
                  <div className="space-y-3 text-left">
                    <div className="flex items-center justify-between">
                      <button
                        onClick={() => setStep("portal")}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" /> Change Portal
                      </button>
                      <span className="px-2.5 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-extrabold uppercase tracking-wider">
                        {activePortalMeta.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 pt-1">
                      <Image
                        src="/logo-mark.svg"
                        alt="Skillage"
                        width={40}
                        height={40}
                        className="rounded-xl flex-shrink-0"
                        priority
                      />
                      <div>
                        <h2 className="text-lg font-black text-text-primary tracking-tight">
                          Sign In to {activePortalMeta.title}
                        </h2>
                        <p className="text-xs text-text-secondary font-medium">
                          Skillage Edu Venture LLP • Malappuram
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Form */}
                  <form onSubmit={handleSubmit(handleLoginSubmit)} className="space-y-3.5 my-auto text-left">
                    
                    {/* Email / Username */}
                    <div className="space-y-1">
                      <label className="block text-[10px] font-bold text-text-secondary uppercase tracking-wider">
                        Email Address
                      </label>
                      <div className="relative flex items-center">
                        <Mail className="absolute left-3.5 h-4 w-4 text-text-secondary" />
                        <input
                          {...register("email")}
                          type="email"
                          placeholder="username@skillage.in"
                          className="w-full pl-10 pr-3.5 py-2.5 text-xs bg-background-site border border-border-site rounded-xl text-text-primary focus:outline-none focus:ring-2 focus:ring-primary font-medium"
                        />
                      </div>
                      {errors.email && (
                        <p className="text-[10px] text-danger font-medium mt-0.5">{errors.email.message}</p>
                      )}
                    </div>

                    {/* Password */}
                    <div className="space-y-1">
                      <div className="flex justify-between items-center">
                        <label className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">
                          Password
                        </label>
                        <button
                          type="button"
                          onClick={() => {
                            setRecoveryEmail(watchEmail);
                            setStep("forgot");
                          }}
                          className="text-[10px] font-extrabold text-primary hover:underline cursor-pointer"
                        >
                          Forgot Password?
                        </button>
                      </div>
                      <div className="relative flex items-center">
                        <Lock className="absolute left-3.5 h-4 w-4 text-text-secondary" />
                        <input
                          {...register("password")}
                          type={showPassword ? "text" : "password"}
                          placeholder="••••••••"
                          className="w-full pl-10 pr-10 py-2.5 text-xs bg-background-site border border-border-site rounded-xl text-text-primary focus:outline-none focus:ring-2 focus:ring-primary font-medium"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 text-text-secondary hover:text-text-primary cursor-pointer"
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                      {errors.password && (
                        <p className="text-[10px] text-danger font-medium mt-0.5">{errors.password.message}</p>
                      )}
                    </div>

                    {/* Remember me */}
                    <div className="flex items-center gap-2 select-none pt-0.5">
                      <input
                        id="remember-me-checkbox"
                        type="checkbox"
                        className="h-4 w-4 rounded border-border-site bg-background-site text-primary focus:ring-primary accent-primary cursor-pointer"
                      />
                      <label htmlFor="remember-me-checkbox" className="text-[11px] font-medium text-text-secondary cursor-pointer">
                        Remember me on this device
                      </label>
                    </div>

                    {/* Demo Autofill Pills */}
                    <div className="pt-1">
                      <p className="text-[9px] font-extrabold text-text-secondary uppercase tracking-wider mb-1.5">
                        Quick Demo Autofill
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          onClick={() => autofillUser("student@skillage.in")}
                          className="px-2.5 py-1 text-[10px] font-semibold rounded-lg bg-surface border border-border-site hover:border-primary text-text-secondary hover:text-primary transition-colors cursor-pointer"
                        >
                          Student
                        </button>
                        <button
                          type="button"
                          onClick={() => autofillUser("faculty@skillage.in")}
                          className="px-2.5 py-1 text-[10px] font-semibold rounded-lg bg-surface border border-border-site hover:border-primary text-text-secondary hover:text-primary transition-colors cursor-pointer"
                        >
                          Faculty
                        </button>
                        <button
                          type="button"
                          onClick={() => autofillUser("admin@skillage.in")}
                          className="px-2.5 py-1 text-[10px] font-semibold rounded-lg bg-surface border border-border-site hover:border-primary text-text-secondary hover:text-primary transition-colors cursor-pointer"
                        >
                          Admin
                        </button>
                      </div>
                    </div>

                    {/* Lockout Banner */}
                    {lockoutTimer > 0 && (
                      <div className="p-2.5 bg-danger/10 border border-danger/25 text-danger rounded-xl flex items-center gap-2">
                        <AlertCircle className="h-4 w-4 flex-shrink-0" />
                        <span className="text-[10px] font-bold">
                          Too many failed attempts. Try again in {lockoutTimer}s.
                        </span>
                      </div>
                    )}

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      disabled={isSubmitting || lockoutTimer > 0}
                      className="w-full h-11 bg-primary hover:bg-primary-hover text-white font-bold rounded-xl shadow-premium transition-premium flex items-center justify-center gap-2 text-xs mt-2"
                    >
                      {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogIn className="h-4 w-4" />}
                      {isSubmitting ? "Authenticating..." : "Sign In"}
                    </Button>
                  </form>

                  {/* Security Indicators */}
                  <div className="pt-3 border-t border-border-site/70 flex items-center justify-center gap-4 text-[10px] font-semibold text-text-secondary">
                    <span className="flex items-center gap-1 text-accent">
                      <CheckCircle className="h-3.5 w-3.5" /> Secure Sign In
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1 text-secondary">
                      <Laptop className="h-3.5 w-3.5" /> Skillage Auth Guard
                    </span>
                  </div>
                </motion.div>
              )}

              {/* ── STEP 4: FORGOT PASSWORD ── */}
              {step === "forgot" && (
                <motion.div
                  key="forgot"
                  variants={slideVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="space-y-6 flex-1 flex flex-col justify-between"
                >
                  <div className="space-y-4 text-left">
                    <button
                      onClick={() => setStep("login")}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" /> Back to Sign In
                    </button>
                    <div>
                      <h2 className="text-xl font-black text-text-primary tracking-tight">Reset Password</h2>
                      <p className="text-xs text-text-secondary mt-1 font-medium leading-relaxed">
                        Enter your registered email address to receive a verification OTP.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4 my-auto text-left">
                    <div className="space-y-1">
                      <label className="block text-[10px] font-bold text-text-secondary uppercase tracking-wider">
                        Registered Email Address
                      </label>
                      <div className="relative flex items-center">
                        <Mail className="absolute left-3.5 h-4 w-4 text-text-secondary" />
                        <input
                          value={recoveryEmail}
                          onChange={(e) => setRecoveryEmail(e.target.value)}
                          type="email"
                          placeholder="name@skillage.in"
                          className="w-full pl-10 pr-3.5 py-2.5 text-xs bg-background-site border border-border-site rounded-xl text-text-primary focus:outline-none focus:ring-2 focus:ring-primary font-medium"
                        />
                      </div>
                    </div>

                    <Button
                      onClick={handleForgotSubmit}
                      disabled={isSubmitting}
                      className="w-full h-11 bg-primary hover:bg-primary-hover text-white font-bold rounded-xl shadow-premium transition-premium flex items-center justify-center gap-2 text-xs"
                    >
                      {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Key className="h-4 w-4" />}
                      Send Verification Code
                    </Button>
                  </div>

                  <div className="pt-3 border-t border-border-site/70 text-center text-[10px] text-text-secondary font-medium">
                    Skillage Academy Identity Verification
                  </div>
                </motion.div>
              )}

              {/* ── STEP 5: OTP VERIFICATION ── */}
              {step === "otp" && (
                <motion.div
                  key="otp"
                  variants={slideVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="space-y-6 flex-1 flex flex-col justify-between"
                >
                  <div className="space-y-4 text-left">
                    <button
                      onClick={() => setStep("forgot")}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" /> Back
                    </button>
                    <div>
                      <h2 className="text-xl font-black text-text-primary tracking-tight">Enter Verification Code</h2>
                      <p className="text-xs text-text-secondary mt-1 font-medium">
                        Sent to: <span className="font-bold text-text-primary">{recoveryEmail}</span>
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4 my-auto">
                    {sandboxOtpCode && (
                      <div className="p-3 bg-secondary/10 border border-secondary/20 rounded-xl text-center">
                        <span className="text-[10px] font-bold text-secondary uppercase tracking-wider block">
                          Sandbox Demo OTP Code
                        </span>
                        <span className="text-lg font-black text-text-primary tracking-widest font-mono">
                          {sandboxOtpCode}
                        </span>
                      </div>
                    )}

                    <div className="flex justify-center gap-2">
                      {otpInput.map((digit, i) => (
                        <input
                          key={i}
                          id={`otp-char-${i}`}
                          type="text"
                          maxLength={1}
                          value={digit}
                          onChange={(e) => handleOtpInput(e.target.value, i)}
                          onKeyDown={(e) => handleOtpKeydown(e, i)}
                          className="w-10 h-12 text-center text-base font-black bg-background-site border border-border-site rounded-xl text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      ))}
                    </div>

                    <Button
                      onClick={handleVerifyOtp}
                      disabled={isSubmitting}
                      className="w-full h-11 bg-primary hover:bg-primary-hover text-white font-bold rounded-xl shadow-premium transition-premium flex items-center justify-center gap-2 text-xs"
                    >
                      {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                      Verify OTP
                    </Button>
                  </div>

                  <div className="pt-3 border-t border-border-site/70 text-center text-[10px] text-text-secondary font-medium">
                    Skillage Security Verification
                  </div>
                </motion.div>
              )}

              {/* ── STEP 6: NEW PASSWORD ── */}
              {step === "reset" && (
                <motion.div
                  key="reset"
                  variants={slideVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="space-y-6 flex-1 flex flex-col justify-between"
                >
                  <div className="space-y-3 text-left">
                    <h2 className="text-xl font-black text-text-primary tracking-tight">Create New Password</h2>
                    <p className="text-xs text-text-secondary font-medium">
                      Enter a new password for your Skillage account.
                    </p>
                  </div>

                  <div className="space-y-3.5 my-auto text-left">
                    <div className="space-y-1">
                      <label className="block text-[10px] font-bold text-text-secondary uppercase tracking-wider">
                        New Password
                      </label>
                      <input
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full px-3.5 py-2.5 text-xs bg-background-site border border-border-site rounded-xl text-text-primary focus:outline-none focus:ring-2 focus:ring-primary font-medium"
                      />
                      <PasswordStrength value={newPassword} />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-[10px] font-bold text-text-secondary uppercase tracking-wider">
                        Confirm New Password
                      </label>
                      <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full px-3.5 py-2.5 text-xs bg-background-site border border-border-site rounded-xl text-text-primary focus:outline-none focus:ring-2 focus:ring-primary font-medium"
                      />
                    </div>

                    {resetError && (
                      <p className="text-[10px] text-danger font-medium">{resetError}</p>
                    )}

                    <Button
                      onClick={handlePasswordResetSubmit}
                      disabled={isSubmitting}
                      className="w-full h-11 bg-primary hover:bg-primary-hover text-white font-bold rounded-xl shadow-premium transition-premium flex items-center justify-center gap-2 text-xs"
                    >
                      {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                      Update Password
                    </Button>
                  </div>

                  <div className="pt-3 border-t border-border-site/70 text-center text-[10px] text-text-secondary font-medium">
                    Skillage Security Enforcement
                  </div>
                </motion.div>
              )}

              {/* ── STEP 7: SUCCESS CONFIRMATION ── */}
              {step === "success" && (
                <motion.div
                  key="success"
                  variants={slideVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="space-y-6 flex-1 flex flex-col justify-between text-center"
                >
                  <div className="space-y-4 my-auto">
                    <div className="h-16 w-16 bg-accent/15 text-accent rounded-full flex items-center justify-center mx-auto border border-accent/20">
                      <CheckCircle className="h-8 w-8" />
                    </div>
                    <div>
                      <h2 className="text-xl font-black text-text-primary tracking-tight">Password Reset Complete</h2>
                      <p className="text-xs text-text-secondary mt-2 max-w-xs mx-auto leading-relaxed font-medium">
                        Your account password has been updated successfully. You can now sign in with your new credentials.
                      </p>
                    </div>
                  </div>

                  <Button
                    onClick={() => setStep("login")}
                    className="w-full h-11 bg-primary hover:bg-primary-hover text-white font-bold rounded-xl shadow-premium transition-premium flex items-center justify-center gap-2 text-xs"
                  >
                    Return to Sign In
                  </Button>
                </motion.div>
              )}

            </AnimatePresence>
          </Card>
        </div>
      </div>

      {/* ── SINGLE DEVICE CONFLICT MODAL ── */}
      <Modal
        isOpen={showConflictModal}
        onClose={() => setShowConflictModal(false)}
        title="Active Session Conflict"
      >
        <div className="space-y-4 text-left">
          <div className="p-3.5 bg-warning/10 border border-warning/20 rounded-xl flex items-start gap-3 text-warning">
            <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
            <p className="text-xs font-medium leading-relaxed">
              Your account is currently active on another device. Skillage security policy permits only one active session at a time.
            </p>
          </div>

          {conflictDetails && (
            <div className="p-4 bg-background-site border border-border-site rounded-xl space-y-2 text-xs font-medium">
              <div className="flex justify-between">
                <span className="text-text-secondary">Active Device:</span>
                <span className="font-bold text-text-primary">{conflictDetails.deviceName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Login Time:</span>
                <span className="font-bold text-text-primary">{conflictDetails.loginTime}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">IP Address:</span>
                <span className="font-mono text-text-primary">{conflictDetails.ipAddress}</span>
              </div>
            </div>
          )}

          <p className="text-xs text-text-secondary leading-relaxed font-medium">
            Would you like to terminate the existing session and log in on this device?
          </p>

          <div className="flex gap-3 pt-2">
            <Button
              variant="outline"
              onClick={() => setShowConflictModal(false)}
              className="flex-1 text-xs font-bold"
            >
              Cancel
            </Button>
            <Button
              onClick={handleTerminatePreviousDevice}
              disabled={isSubmitting}
              className="flex-1 bg-primary hover:bg-primary-hover text-white text-xs font-bold flex items-center justify-center gap-1.5"
            >
              {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
              Terminate & Sign In
            </Button>
          </div>
        </div>
      </Modal>

    </div>
  );
}
