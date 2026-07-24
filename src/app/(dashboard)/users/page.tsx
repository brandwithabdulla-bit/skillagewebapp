"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, UserPlus, Search } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface User {
  id: string;
  email: string;
  name: string;
  role: string;
  status: string;
}

export default function UsersDirectoryPage() {
  const router = useRouter();
  const { toast } = useToast();

  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchUsers = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/users");
      const json = await res.json();
      if (json.success) setUsers(json.users);
    } catch (e) {
      toast({ title: "Fetch Failure", description: "Failed to load users list.", variant: "danger" });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleAction = async (userId: string, action: string) => {
    try {
      const res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, action }),
      });
      const data = await res.json();
      if (data.success) {
        toast({ title: "Action Succeeded", description: `Executed: ${action}`, variant: "success" });
        fetchUsers();
      }
    } catch (e) {
      toast({ title: "Error", description: "Operation failed.", variant: "danger" });
    }
  };

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(search.toLowerCase()) || 
    u.email.toLowerCase().includes(search.toLowerCase()) ||
    u.role.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 text-left select-none max-w-4xl mx-auto">
      
      {/* HEADER CONTROL BAR */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-border-site/60 pb-5">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push("/academic/dashboard")}
            className="p-2 rounded-xl border hover:bg-background-site text-text-secondary hover:text-text-primary cursor-pointer transition-premium"
          >
            <ArrowLeft className="h-4.5 w-4.5" />
          </button>
          <div>
            <h1 className="text-xl font-black tracking-tight text-text-primary">
              Users Directory
            </h1>
            <p className="text-xs text-text-secondary">
              Manage accounts, suspend logins, reset password credentials, and allocate permissions.
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <Button size="sm" onClick={() => toast({ title: "Invite Sent", description: "User email invitation link dispatched.", variant: "success" })} className="flex items-center gap-1.5 font-bold text-xs">
            <UserPlus className="h-4 w-4" /> Invite User
          </Button>
        </div>
      </div>

      <div className="flex bg-background-site border border-border-site rounded-xl p-1 text-xs font-bold max-w-md relative items-center mb-4">
        <Search className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-text-secondary" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search user name, email, or role..."
          className="w-full pl-10 pr-4 py-2.5 text-xs bg-background-site border-none focus:outline-none focus:ring-0"
        />
      </div>

      {isLoading ? (
        <div className="h-32 w-full bg-surface border rounded-xl shimmer" />
      ) : (
        <div className="overflow-x-auto w-full border rounded-xl bg-background-site/35">
          <table className="w-full text-xs text-text-primary border-collapse">
            <thead>
              <tr className="bg-background-site/70 border-b text-[9.5px] uppercase font-bold text-text-secondary text-left">
                <th className="p-3.5">Name</th>
                <th className="p-3.5">Email</th>
                <th className="p-3.5">Active Role</th>
                <th className="p-3.5 text-center">Status</th>
                <th className="p-3.5 text-right">Actions Action</th>
              </tr>
            </thead>
            <tbody className="divide-y font-semibold">
              {filteredUsers.map((u) => (
                <tr key={u.id} className="hover:bg-background-site/30">
                  <td className="p-3.5 font-bold text-text-primary">{u.name}</td>
                  <td className="p-3.5 font-mono text-text-secondary">{u.email}</td>
                  <td className="p-3.5 text-text-secondary">{u.role}</td>
                  <td className="p-3.5 text-center">
                    <span className={`px-2 py-0.5 rounded text-[8px] font-extrabold uppercase ${u.status === "ACTIVE" ? "bg-success/5 border border-success/15 text-success" : "bg-danger/5 border border-danger/15 text-danger"}`}>
                      {u.status}
                    </span>
                  </td>
                  <td className="p-3.5 text-right flex items-center justify-end gap-3 select-none">
                    <button onClick={() => handleAction(u.id, "RESET_PASSWORD")} className="text-secondary hover:underline cursor-pointer">
                      Reset Pass
                    </button>
                    {u.status === "ACTIVE" ? (
                      <button onClick={() => handleAction(u.id, "SUSPEND")} className="text-danger hover:underline cursor-pointer font-bold">
                        Suspend
                      </button>
                    ) : (
                      <button onClick={() => handleAction(u.id, "ACTIVATE")} className="text-success hover:underline cursor-pointer font-bold">
                        Activate
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    </div>
  );
}
