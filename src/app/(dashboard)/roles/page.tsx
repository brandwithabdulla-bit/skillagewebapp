"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Shield, Plus } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { PermissionMatrix, RoleEditor } from "@/components/dashboard/admin-widgets";

interface Role {
  id: string;
  name: string;
  description: string;
}

interface Permission {
  id: string;
  action: string;
  description: string;
}

export default function RolesPermissionsPage() {
  const router = useRouter();
  const { toast } = useToast();

  const [roles, setRoles] = useState<Role[]>([]);
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [matrix, setMatrix] = useState<Record<string, Record<string, boolean>>>({});
  const [isLoading, setIsLoading] = useState(true);

  const [showAddRoleModal, setShowAddRoleModal] = useState(false);

  const loadRoleSystem = async () => {
    setIsLoading(true);
    try {
      const rolesRes = await fetch("/api/roles");
      const rJson = await rolesRes.json();
      const permsRes = await fetch("/api/permissions");
      const pJson = await permsRes.json();

      if (rJson.success && pJson.success) {
        setRoles(rJson.roles);
        setPermissions(pJson.permissions);

        // seed matrix values
        const defaultMatrix: Record<string, Record<string, boolean>> = {};
        rJson.roles.forEach((role: any) => {
          defaultMatrix[role.id] = {};
          pJson.permissions.forEach((perm: any) => {
            defaultMatrix[role.id][perm.id] = role.name === "Super Admin"; // super admin has all true
          });
        });
        setMatrix(defaultMatrix);
      }
    } catch (e) {
      toast({ title: "Fetch Failure", description: "Failed to load roles configuration matrix.", variant: "danger" });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadRoleSystem();
  }, []);

  const handleToggleMatrix = (roleId: string, permissionId: string, value: boolean) => {
    setMatrix(prev => ({
      ...prev,
      [roleId]: {
        ...prev[roleId],
        [permissionId]: value
      }
    }));
    toast({ title: "Matrix Updated", description: "Permission change saved temporarily.", variant: "info" });
  };

  const handleSaveRole = (name: string, desc: string) => {
    if (!name) return;
    const newRole = { id: `rl_${Date.now()}`, name, description: desc };
    setRoles([...roles, newRole]);
    setMatrix(prev => ({
      ...prev,
      [newRole.id]: {}
    }));
    setShowAddRoleModal(false);
    toast({ title: "Custom Role Built", description: `Role: ${name} registered.`, variant: "success" });
  };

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
              Roles & Permissions Configuration
            </h1>
            <p className="text-xs text-text-secondary">
              Set role access control mapping matrices and create customized staff profiles.
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <Button size="sm" onClick={() => setShowAddRoleModal(true)} className="flex items-center gap-1.5 font-bold text-xs">
            <Plus className="h-4 w-4" /> Create Custom Role
          </Button>
        </div>
      </div>

      {isLoading ? (
        <div className="h-48 w-full bg-surface border rounded-xl shimmer" />
      ) : (
        <Card className="p-1">
          <PermissionMatrix
            roles={roles}
            permissions={permissions}
            matrix={matrix}
            onToggle={handleToggleMatrix}
          />
        </Card>
      )}

      {/* CREATE MODAL */}
      <Modal
        isOpen={showAddRoleModal}
        onClose={() => setShowAddRoleModal(false)}
        title="Create Custom Role Profile"
        size="sm"
      >
        <RoleEditor onSave={handleSaveRole} />
      </Modal>

    </div>
  );
}
