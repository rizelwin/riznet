"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";
import { GlassCard } from "@/app/dashboard/_components/cards/GlassCard";
import { Users, Plus, Trash2, Edit2, Loader2, Mail, Shield, UserCheck, UserX } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface TeamManagementProps {
  user: any;
  profile: any;
  workspace?: any;
}

interface TeamMember {
  id: string;
  email: string;
  name: string;
  role: string;
  status: string;
  joined_at: string;
  avatar_url?: string;
}

export function TeamManagement({ user, profile, workspace }: TeamManagementProps) {
  const supabase = createClient();
  const [loading, setLoading] = useState(false);
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState("member");

  useEffect(() => {
    loadMembers();
  }, [workspace?.id]);

  const loadMembers = async () => {
    if (!workspace?.id) return;
    
    try {
      const { data, error } = await supabase
        .from("team_members")
        .select("*")
        .eq("workspace_id", workspace.id)
        .order("joined_at", { ascending: false });

      if (error) throw error;
      setMembers(data || []);
    } catch (error: any) {
      console.error("Failed to load members:", error);
    }
  };

  const handleInvite = async () => {
    if (!inviteEmail.trim()) {
      toast.error("Email is required");
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.from("team_invitations").insert({
        workspace_id: workspace.id,
        email: inviteEmail,
        role: inviteRole,
        invited_by: user.id,
        invited_at: new Date().toISOString(),
        expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        status: "pending"
      });

      if (error) throw error;
      
      toast.success("Invitation sent", { description: `Invitation sent to ${inviteEmail}` });
      setInviteEmail("");
      setShowInviteModal(false);
    } catch (error: any) {
      toast.error("Failed to send invitation", { description: error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveMember = async (memberId: string) => {
    if (!confirm("Remove this team member?")) return;

    try {
      const { error } = await supabase
        .from("team_members")
        .delete()
        .eq("id", memberId);

      if (error) throw error;
      
      toast.success("Member removed");
      loadMembers();
    } catch (error: any) {
      toast.error("Failed to remove member", { description: error.message });
    }
  };

  const handleChangeRole = async (memberId: string, newRole: string) => {
    try {
      const { error } = await supabase
        .from("team_members")
        .update({ role: newRole })
        .eq("id", memberId);

      if (error) throw error;
      
      toast.success("Role updated");
      loadMembers();
    } catch (error: any) {
      toast.error("Failed to update role", { description: error.message });
    }
  };

  return (
    <div className="space-y-6">
      <GlassCard>
        <div className="p-6 border-b border-slate-200/50 dark:border-slate-800/50">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Users className="text-blue-500" size={20} />
                Team Members
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                {members.length} members in your workspace
              </p>
            </div>
            <button
              onClick={() => setShowInviteModal(true)}
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-medium shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Invite Member
            </button>
          </div>
        </div>

        <div className="p-6">
          {members.length === 0 ? (
            <div className="text-center py-12">
              <Users className="w-16 h-16 mx-auto mb-4 text-slate-300 dark:text-slate-600" />
              <p className="text-slate-500 dark:text-slate-400">No team members yet</p>
              <p className="text-sm text-slate-400 dark:text-slate-500 mt-1">
                Invite team members to collaborate
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {members.map((member) => (
                <div
                  key={member.id}
                  className="flex items-center justify-between p-4 rounded-lg bg-white/50 dark:bg-white/5 border border-white/40 dark:border-white/10 hover:bg-white/70 dark:hover:bg-white/10 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-semibold text-sm">
                      {member.avatar_url ? (
                        <img src={member.avatar_url} alt={member.name} className="w-full h-full rounded-full object-cover" />
                      ) : (
                        member.name?.charAt(0)?.toUpperCase() || member.email.charAt(0).toUpperCase()
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">{member.name || "Unnamed"}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{member.email}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <select
                      value={member.role}
                      onChange={(e) => handleChangeRole(member.id, e.target.value)}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white"
                    >
                      <option value="owner">Owner</option>
                      <option value="admin">Admin</option>
                      <option value="member">Member</option>
                      <option value="viewer">Viewer</option>
                    </select>

                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      member.status === "active" 
                        ? "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300"
                        : "bg-yellow-100 text-yellow-700 dark:bg-yellow-500/20 dark:text-yellow-300"
                    }`}>
                      {member.status}
                    </span>

                    {member.id !== user.id && (
                      <button
                        onClick={() => handleRemoveMember(member.id)}
                        className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 text-red-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </GlassCard>

      {/* Invite Modal */}
      {showInviteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white dark:bg-slate-950 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800">
            <div className="p-6 border-b border-slate-200 dark:border-slate-800">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Invite Team Member</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Send an invitation to join your workspace
              </p>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Email Address
                </label>
                <input
                  type="email"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  className="w-full mt-1 px-4 py-2.5 rounded-lg bg-white/50 dark:bg-white/5 border border-slate-200/50 dark:border-white/10 focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 transition-all text-sm text-slate-900 dark:text-white"
                  placeholder="colleague@company.com"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Role
                </label>
                <select
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value)}
                  className="w-full mt-1 px-4 py-2.5 rounded-lg bg-white/50 dark:bg-white/5 border border-slate-200/50 dark:border-white/10 focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 transition-all text-sm text-slate-900 dark:text-white"
                >
                  <option value="admin">Admin - Full access</option>
                  <option value="member">Member - Standard access</option>
                  <option value="viewer">Viewer - Read-only access</option>
                </select>
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowInviteModal(false)}
                  className="flex-1 px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleInvite}
                  disabled={loading}
                  className="flex-1 px-4 py-2.5 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-medium shadow-lg hover:shadow-xl transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Mail className="w-4 h-4" />}
                  Send Invitation
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}