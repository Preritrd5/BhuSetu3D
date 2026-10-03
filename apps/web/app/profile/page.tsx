"use client";

import React from "react";
import Link from "next/link";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { Sidebar } from "@/components/layout/Sidebar";
import {
  User as UserIcon,
  Shield,
  Building,
  CheckCircle2,
  ArrowLeft,
  FileCheck2,
  Calendar,
  Layers,
  LogOut,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { getInitials, getRoleDisplayName } from "@/components/layout/UserProfileMenu";

export default function ProfilePage() {
  const { user, logout } = useAuth();

  if (!user) {
    return null;
  }

  const initials = getInitials(user.name);
  const primaryRole = user.roles?.[0] || user.role || "PUBLIC_USER";
  const roleDisplay = getRoleDisplayName(primaryRole);
  const isAdmin = user.roles?.includes("ADMIN") ?? false;

  return (
    <ProtectedRoute moduleName="User Profile">
      <div className="flex-1 flex overflow-hidden select-none bg-[#0F1210] min-h-[calc(100vh-4rem)]">
        <Sidebar />

        <main className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 bg-[#0F1210]">
          {/* Header */}
          <div className="border-b border-[rgba(244,240,232,0.08)] pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <Link
                  href="/overview"
                  className="text-xs font-mono text-[#94A3B8] hover:text-[#F4F0E8] flex items-center gap-1"
                >
                  <ArrowLeft className="w-3 h-3" />
                  <span>Workspace</span>
                </Link>
                <span className="text-xs font-mono text-[#6F7772]">/</span>
                <span className="text-xs font-mono px-2 py-0.5 rounded-[3px] bg-[#1C1613] text-[#E09F67] border border-[#B56E48]/35 font-bold uppercase">
                  MY PROFILE
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F4F0E8] font-mono">
                Institutional User Profile
              </h1>
              <p className="text-xs sm:text-sm text-[#CBD5E1] mt-1 font-sans">
                Verified platform identity, active authorization clearance, and operational permissions.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => logout()}
                className="px-4 py-2 rounded-[6px] border border-rose-500/30 bg-rose-950/20 hover:bg-rose-950/40 text-rose-300 text-xs font-mono font-medium transition-colors flex items-center gap-2"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>

          {/* Profile Card */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Identity Card */}
            <div className="lg:col-span-1 p-6 rounded-[12px] bg-[#121614] border border-[rgba(244,240,232,0.10)] space-y-6">
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-full bg-[#1C1613] border-2 border-[#B56E48]/50 flex items-center justify-center text-[#E09F67] text-2xl font-bold font-mono tracking-wider shadow-inner mb-4">
                  {initials}
                </div>
                <h2 className="text-lg font-bold font-mono text-[#F4F0E8]">{user.name}</h2>
                <div className="mt-1.5 px-3 py-1 rounded-[4px] bg-[#1C1613] border border-[#B56E48]/40 text-[#E09F67] text-xs font-mono font-bold uppercase tracking-wider">
                  {roleDisplay}
                </div>
              </div>

              <div className="border-t border-[rgba(244,240,232,0.08)] pt-4 space-y-3 text-xs font-mono">
                <div className="flex items-center justify-between text-[#CBD5E1]">
                  <span className="text-[#77867C] flex items-center gap-1.5">
                    <Building className="w-3.5 h-3.5" /> Department
                  </span>
                  <span className="font-medium text-[#F4F0E8] truncate max-w-[160px]">
                    {user.department || "Municipal Directorate"}
                  </span>
                </div>

                <div className="flex items-center justify-between text-[#CBD5E1]">
                  <span className="text-[#77867C] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Status
                  </span>
                  <span className="text-[#2EB8B0] font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2EB8B0]" />
                    {user.is_active ? "Active Institutional" : "Suspended"}
                  </span>
                </div>

                <div className="flex items-center justify-between text-[#CBD5E1]">
                  <span className="text-[#77867C] flex items-center gap-1.5">
                    <Shield className="w-3.5 h-3.5" /> Clearance
                  </span>
                  <span className="font-semibold text-[#CBD5E1]">
                    {isAdmin ? "Level 4 (Super Admin)" : "Level 2 (Institutional Operations)"}
                  </span>
                </div>
              </div>
            </div>

            {/* Operational Responsibilities & Quick Actions */}
            <div className="lg:col-span-2 space-y-6">
              <div className="p-6 rounded-[12px] bg-[#121614] border border-[rgba(244,240,232,0.10)] space-y-4">
                <h3 className="text-sm font-bold font-mono text-[#F4F0E8] uppercase tracking-wider flex items-center gap-2">
                  <Shield className="w-4 h-4 text-[#E09F67]" />
                  <span>Authorized Capabilities &amp; Access Scope</span>
                </h3>
                <p className="text-xs text-[#CBD5E1] font-sans leading-relaxed">
                  Your identity is cryptographically linked to the BhuSetu 3D PostGIS spatial repository. All operations, survey captures, and statutory decisions are immutably signed under your institutional identity.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="p-3.5 rounded-[8px] bg-[#161B18] border border-[rgba(244,240,232,0.08)]">
                    <div className="text-xs font-mono font-bold text-[#F4F0E8] flex items-center gap-2 mb-1">
                      <Layers className="w-3.5 h-3.5 text-[#2EB8B0]" />
                      <span>3D Spatial Workspace</span>
                    </div>
                    <p className="text-[11px] text-[#94A3B8] font-sans">
                      Access to 3D building envelopes, floor-level strata decomposition, and ULPIN cadastre.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-[8px] bg-[#161B18] border border-[rgba(244,240,232,0.08)]">
                    <div className="text-xs font-mono font-bold text-[#F4F0E8] flex items-center gap-2 mb-1">
                      <FileCheck2 className="w-3.5 h-3.5 text-[#E09F67]" />
                      <span>Audit Trails &amp; Evidence</span>
                    </div>
                    <p className="text-[11px] text-[#94A3B8] font-sans">
                      Access to cryptographic audit signatures, sensor uploads, and temporal epoch history.
                    </p>
                  </div>
                </div>

                {isAdmin && (
                  <div className="pt-2">
                    <Link
                      href="/admin/users"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-[6px] bg-[#B56E48] hover:bg-[#C47B50] text-[#F4F0E8] text-xs font-mono font-bold transition-all shadow-sm"
                    >
                      <UserIcon className="w-3.5 h-3.5" />
                      <span>Manage All Institutional Evaluators</span>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}
