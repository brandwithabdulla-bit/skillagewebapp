"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";

export type Role = "Super Admin" | "Institution Admin" | "Faculty" | "Student" | "Parent";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar: string;
  permissions: string[];
  institution: string;
  department?: string;
  academicYear?: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (
    email: string,
    password: string,
    role: Role,
    institutionCode: string,
    force?: boolean
  ) => Promise<{ success: boolean; deviceConflict?: boolean; activeDevice?: any; error?: string }>;
  logout: () => Promise<void>;
  switchRole: (role: Role) => void;
  switchInstitution: (inst: string) => void;
  verifyInstitutionCode: (code: string) => Promise<{ success: boolean; institution?: any; error?: string }>;
  forgotPassword: (email: string, institutionCode: string) => Promise<{ success: boolean; error?: string }>;
  sendOtpCode: (email: string, institutionCode: string) => Promise<{ success: boolean; sandboxOtp?: string; error?: string }>;
  verifyOtpCode: (email: string, code: string) => Promise<{ success: boolean; error?: string }>;
  resetPassword: (email: string, pass: string, confirmPass: string) => Promise<{ success: boolean; error?: string }>;
  availableRoles: Role[];
  availableInstitutions: string[];
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Cookie Utilities
const setCookie = (name: string, value: string, maxAgeSeconds = 3600) => {
  if (typeof document === "undefined") return;
  document.cookie = `${name}=${encodeURIComponent(value)}; max-age=${maxAgeSeconds}; path=/; SameSite=Lax; Secure`;
};

const getCookie = (name: string) => {
  if (typeof document === "undefined") return "";
  return document.cookie.split("; ").reduce((r, v) => {
    const parts = v.split("=");
    return parts[0] === name ? decodeURIComponent(parts[1]) : r;
  }, "");
};

const deleteCookie = (name: string) => {
  if (typeof document === "undefined") return;
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  // Validate active session token on startup
  useEffect(() => {
    async function checkSession() {
      const accessToken = getCookie("skillage_accessToken");
      if (!accessToken) {
        setUser(null);
        setIsLoading(false);
        return;
      }

      try {
        const res = await fetch("/api/auth/session", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });

        if (res.ok) {
          const storedUser = localStorage.getItem("skillage-session");
          if (storedUser) {
            setUser(JSON.parse(storedUser));
          }
        } else {
          // Token expired or invalid, try to refresh
          const refreshToken = localStorage.getItem("skillage_refreshToken");
          if (refreshToken) {
            const refreshRes = await fetch("/api/auth/refresh", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ refreshToken }),
            });

            if (refreshRes.ok) {
              const refreshData = await refreshRes.json();
              setCookie("skillage_accessToken", refreshData.accessToken, 3600); // 1 hour
              localStorage.setItem("skillage_refreshToken", refreshData.refreshToken);
              const storedUser = localStorage.getItem("skillage-session");
              if (storedUser) {
                setUser(JSON.parse(storedUser));
              }
            } else {
              // Refresh failed
              deleteCookie("skillage_accessToken");
              localStorage.removeItem("skillage_refreshToken");
              localStorage.removeItem("skillage-session");
              setUser(null);
            }
          }
        }
      } catch (err) {
        console.error("Session verification failed", err);
      } finally {
        setIsLoading(false);
      }
    }

    checkSession();
  }, []);

  const login = async (
    email: string,
    password: string,
    role: Role,
    institutionCode: string,
    force = false
  ): Promise<{ success: boolean; deviceConflict?: boolean; activeDevice?: any; error?: string }> => {
    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, role, institutionCode, force }),
      });

      const data = await res.json();

      if (res.status === 409) {
        // Device session conflict detected
        setIsLoading(false);
        return { success: false, deviceConflict: true, activeDevice: data.activeDevice };
      }

      if (!res.ok) {
        setIsLoading(false);
        return { success: false, error: data.error || "Login failed" };
      }

      // Store tokens
      setCookie("skillage_accessToken", data.accessToken, 3600); // 1 hr expiry
      localStorage.setItem("skillage_refreshToken", data.refreshToken);
      
      const userSession: User = data.user;
      setUser(userSession);
      localStorage.setItem("skillage-session", JSON.stringify(userSession));

      setIsLoading(false);
      return { success: true };
    } catch (err) {
      setIsLoading(false);
      return { success: false, error: "Network connection failure. Try again." };
    }
  };

  const logout = async () => {
    setIsLoading(true);
    const accessToken = getCookie("skillage_accessToken");
    
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });
    } catch (err) {
      console.error("Logout request failed", err);
    } finally {
      // Clear client state
      deleteCookie("skillage_accessToken");
      localStorage.removeItem("skillage_refreshToken");
      localStorage.removeItem("skillage-session");
      setUser(null);
      setIsLoading(false);
      router.push("/login");
    }
  };

  const switchRole = useCallback((role: Role) => {
    if (!user) return;
    const permissionsMap: Record<Role, string[]> = {
      "Super Admin": ["all", "manage:institutions", "read:logs"],
      "Institution Admin": ["read:dashboard", "manage:departments", "manage:faculty", "manage:students", "manage:fees", "read:reports"],
      Faculty: ["read:dashboard", "read:classes", "manage:attendance", "manage:homework", "manage:assignments", "upload:videos"],
      Student: ["read:dashboard", "read:lessons", "submit:homework", "submit:assignments", "watch:videos", "read:grades"],
      Parent: ["read:dashboard", "read:child_attendance", "read:child_homework", "read:child_grades", "pay:fees"],
    };

    const updatedUser: User = {
      ...user,
      id: `usr_${role.toLowerCase().replace(" ", "_")}`,
      role,
      permissions: permissionsMap[role],
    };
    setUser(updatedUser);
    localStorage.setItem("skillage-session", JSON.stringify(updatedUser));
  }, [user]);

  const switchInstitution = useCallback((institution: string) => {
    if (!user) return;
    const updatedUser: User = {
      ...user,
      institution,
    };
    setUser(updatedUser);
    localStorage.setItem("skillage-session", JSON.stringify(updatedUser));
  }, [user]);

  const verifyInstitutionCode = async (code: string): Promise<{ success: boolean; institution?: any; error?: string }> => {
    return {
      success: true,
      institution: {
        name: "Skillage Edu Venture LLP",
        logo: "/logo-mark.svg",
        campus: "Malappuram, Kerala",
        status: "Active",
        year: "2026-27",
      },
    };
  };

  const forgotPassword = async (email: string, institutionCode: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, institutionCode }),
      });
      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: data.error || "Verification failed." };
      }
      return { success: true };
    } catch (err) {
      return { success: false, error: "Network error during recovery validation." };
    }
  };

  const sendOtpCode = async (email: string, institutionCode: string): Promise<{ success: boolean; sandboxOtp?: string; error?: string }> => {
    try {
      const res = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, institutionCode }),
      });
      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: data.error || "Failed to dispatch OTP." };
      }
      return { success: true, sandboxOtp: data.sandboxOtp };
    } catch (err) {
      return { success: false, error: "Network error requesting OTP." };
    }
  };

  const verifyOtpCode = async (email: string, code: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code }),
      });
      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: data.error || "OTP verification failed." };
      }
      return { success: true };
    } catch (err) {
      return { success: false, error: "Network error during verification." };
    }
  };

  const resetPassword = async (email: string, pass: string, confirmPass: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password: pass, confirmPassword: confirmPass }),
      });
      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: data.error || "Password reset failed." };
      }
      return { success: true };
    } catch (err) {
      return { success: false, error: "Network error updating password." };
    }
  };

  const AVAILABLE_INSTITUTIONS = [
    "Skillage Edu Venture LLP (Malappuram, Kerala)",
  ];

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        logout,
        switchRole,
        switchInstitution,
        verifyInstitutionCode,
        forgotPassword,
        sendOtpCode,
        verifyOtpCode,
        resetPassword,
        availableRoles: ["Super Admin", "Institution Admin", "Faculty", "Student", "Parent"],
        availableInstitutions: AVAILABLE_INSTITUTIONS,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
