"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  Users, UserPlus, Shield, Crown, UserCheck, UserX,
  Mail, Loader2, Check, X, AlertTriangle, Search,
  Filter, MoreVertical, Edit2, Trash2, Download,
  Upload, Copy, Link2, Clock, Calendar, Activity,
  TrendingUp, MessageSquare, FileText, Settings,
  ChevronDown, ChevronUp, Plus, Minus, Eye,
  Ban, UserCircle2, BadgeCheck, Sparkles, Zap,
  Globe, Lock, ShieldAlert, ShieldCheck, Key,
  BarChart3, PieChart, Target, Award, Star,
  Heart, ThumbsUp, MessageCircle, Share2, Bookmark,
  Bell, BellOff, AtSign, Hash, Tag, Folder,
  RefreshCw
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AccountLayout from "@/components/account/AccountLayout";
import { useAuth } from "@/hooks/useAuth";

type TeamRole = "owner" | "admin" | "member" | "viewer";
type InviteStatus = "pending" | "accepted" | "declined" | "expired";

interface TeamMember {
  id: string;
  user_id: string;
  email: string;
  name: string;
  avatar_url?: string;
  role: TeamRole;
  status: "active" | "invited" | "suspended";
  joined_at: string;
  last_active: string;
  projects_count: number;
  tasks_completed: number;
}

interface TeamInvite {
  id: string;
  email: string;
  role: TeamRole;
  status: InviteStatus;
  invited_by: string;
  invited_at: string;
  expires_at: string;
}

interface TeamActivity {
  id: string;
  user: string;
  action: string;
  description: string;
  timestamp: string;
  icon: any;
}

const ROLE_PERMISSIONS = {
  owner: {
    label: "Owner",
    color: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    icon: Crown,
    permissions: ["All permissions", "Manage billing", "Delete team", "Transfer ownership"],
  },
  admin: {
    label: "Admin",
    color: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    icon: Shield,
    permissions: ["Manage members", "Manage projects", "View analytics", "Manage settings"],
  },
  member: {
    label: "Member",
    color: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    icon: UserCheck,
    permissions: ["Create projects", "Edit own work", "View team content", "Comment"],
  },
  viewer: {
    label: "Viewer",
    color: "bg-zinc-500/10 text-zinc-400 border-zinc-500/20",
    icon: Eye,
    permissions: ["View projects", "View team content", "Comment (read-only)"],
  },
};

export default function TeamClient() {
  const router = useRouter();
  const { user, profile } = useAuth();
  const [activeTab, setActiveTab] = useState("members");
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterRole, setFilterRole] = useState<"all" | TeamRole>("all");

  const [members, setMembers] = useState<TeamMember[]>([
    {
      id: "1",
      user_id: "user_1",
      email: "rizal@rizelwinhaner@gmail.com",
      name: "Rizelwinhaner",
      avatar_url: "",
      role: "owner",
      status: "active",
      joined_at: "2024-01-15",
      last_active: new Date().toISOString(),
      projects_count: 12,
      tasks_completed: 156,
    },
    {
      id: "2",
      user_id: "user_2",
      email: "admin@rizelwinhaner@gmail.com",
      name: "Admin User",
      avatar_url: "",
      role: "admin",
      status: "active",
      joined_at: "2024-03-20",
      last_active: new Date(Date.now() - 3600000).toISOString(),
      projects_count: 8,
      tasks_completed: 89,
    },
    {
      id: "3",
      user_id: "user_3",
      email: "member@riznet.com",
      name: "Team Member",
      avatar_url: "",
      role: "member",
      status: "active",
      joined_at: "2024-06-10",
      last_active: new Date(Date.now() - 7200000).toISOString(),
      projects_count: 5,
      tasks_completed: 42,
    },
    {
      id: "4",
      user_id: "user_4",
      email: "viewer@riznet.com",
      name: "Guest Viewer",
      avatar_url: "",
      role: "viewer",
      status: "active",
      joined_at: "2024-08-01",
      last_active: new Date(Date.now() - 86400000).toISOString(),
      projects_count: 0,
      tasks_completed: 0,
    },
  ]);

  const [invites, setInvites] = useState<TeamInvite[]>([
    {
      id: "inv_1",
      email: "newmember@company.com",
      role: "member",
      status: "pending",
      invited_by: "Rizelwinhaner",
      invited_at: new Date(Date.now() - 172800000).toISOString(),
      expires_at: new Date(Date.now() + 604800000).toISOString(),
    },
    {
      id: "inv_2",
      email: "developer@startup.com",
      role: "admin",
      status: "pending",
      invited_by: "Rizelwinhaner",
      invited_at: new Date(Date.now() - 259200000).toISOString(),
      expires_at: new Date(Date.now() + 518400000).toISOString(),
    },
  ]);

  const [activities, setActivities] = useState<TeamActivity[]>([
    {
      id: "1",
      user: "Rizelwinhaner",
      action: "invited",
      description: "invited newmember@company.com as Member",
      timestamp: new Date(Date.now() - 172800000).toISOString(),
      icon: UserPlus,
    },
    {
      id: "2",
      user: "Admin User",
      action: "completed",
      description: "completed project 'Website Redesign'",
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      icon: Check,
    },
    {
      id: "3",
      user: "Team Member",
      action: "joined",
      description: "joined the team",
      timestamp: new Date(Date.now() - 86400000 * 30).toISOString(),
      icon: UserCheck,
    },
  ]);

  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState<TeamRole>("member");
  const [inviteMessage, setInviteMessage] = useState("");

  const [showEditModal, setShowEditModal] = useState(false);
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null);
  const [newRole, setNewRole] = useState<TeamRole>("member");

  const [showTransferModal, setShowTransferModal] = useState(false);
  const [transferTo, setTransferTo] = useState("");

  const stats = {
    totalMembers: members.filter(m => m.status === "active").length,
    pendingInvites: invites.filter(i => i.status === "pending").length,
    totalProjects: members.reduce((acc, m) => acc + m.projects_count, 0),
    totalTasks: members.reduce((acc, m) => acc + m.tasks_completed, 0),
  };

  const filteredMembers = members.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         member.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = filterRole === "all" || member.role === filterRole;
    return matchesSearch && matchesRole;
  });

  const handleInvite = async () => {
    if (!inviteEmail || !inviteEmail.includes("@")) {
      toast.error("Please enter a valid email address");
      return;
    }

    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newInvite: TeamInvite = {
        id: `inv_${Date.now()}`,
        email: inviteEmail,
        role: inviteRole,
        status: "pending",
        invited_by: profile?.full_name || "You",
        invited_at: new Date().toISOString(),
        expires_at: new Date(Date.now() + 604800000).toISOString(),
      };

      setInvites(prev => [...prev, newInvite]);
      setInviteEmail("");
      setInviteMessage("");
      setShowInviteModal(false);
      toast.success(`Invitation sent to ${inviteEmail}`);
    } catch (error) {
      toast.error("Failed to send invitation");
    } finally {
      setLoading(false);
    }
  };

  const handleResendInvite = async (id: string) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setInvites(prev => prev.map(inv => 
        inv.id === id ? { ...inv, invited_at: new Date().toISOString() } : inv
      ));
      toast.success("Invitation resent");
    } catch (error) {
      toast.error("Failed to resend invitation");
    }
  };

  const handleCancelInvite = async (id: string) => {
    if (!confirm("Cancel this invitation?")) return;
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setInvites(prev => prev.filter(inv => inv.id !== id));
      toast.success("Invitation cancelled");
    } catch (error) {
      toast.error("Failed to cancel invitation");
    }
  };

  const handleUpdateRole = async () => {
    if (!editingMember) return;

    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      setMembers(prev => prev.map(m => 
        m.id === editingMember.id ? { ...m, role: newRole } : m
      ));
      setShowEditModal(false);
      setEditingMember(null);
      toast.success(`${editingMember.name}'s role updated to ${newRole}`);
    } catch (error) {
      toast.error("Failed to update role");
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveMember = async (member: TeamMember) => {
    if (member.role === "owner") {
      toast.error("Cannot remove the owner");
      return;
    }
    if (!confirm(`Remove ${member.name} from the team?`)) return;

    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setMembers(prev => prev.filter(m => m.id !== member.id));
      toast.success(`${member.name} removed from team`);
    } catch (error) {
      toast.error("Failed to remove member");
    }
  };

  const handleSuspendMember = async (member: TeamMember) => {
    if (member.role === "owner") {
      toast.error("Cannot suspend the owner");
      return;
    }

    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setMembers(prev => prev.map(m => 
        m.id === member.id ? { ...m, status: m.status === "suspended" ? "active" : "suspended" } : m
      ));
      toast.success(`${member.name} ${member.status === "suspended" ? "unsuspended" : "suspended"}`);
    } catch (error) {
      toast.error("Failed to update member status");
    }
  };

  const handleTransferOwnership = async () => {
    if (!transferTo) {
      toast.error("Please select a member to transfer ownership to");
      return;
    }

    if (!confirm("Are you sure you want to transfer ownership? This action cannot be undone.")) {
      return;
    }

    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setMembers(prev => prev.map(m => ({
        ...m,
        role: m.user_id === transferTo ? "owner" : m.role === "owner" ? "admin" : m.role,
      })));
      setShowTransferModal(false);
      setTransferTo("");
      toast.success("Ownership transferred successfully");
    } catch (error) {
      toast.error("Failed to transfer ownership");
    } finally {
      setLoading(false);
    }
  };

  const handleCopyInviteLink = () => {
    const link = `https://riznet.com/invite?team=${profile?.id || "team"}&token=abc123`;
    navigator.clipboard.writeText(link);
    toast.success("Invite link copied to clipboard");
  };

  const formatTimeAgo = (timestamp: string) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diff = Math.floor((now.getTime() - time.getTime()) / 1000);

    if (diff < 60) return "Just now";
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  };

  return (
    <AccountLayout
      title="Team Management"
      description="Manage your team members, roles, and permissions"
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-500/10">
                <Users className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-zinc-100">{stats.totalMembers}</p>
                <p className="text-xs text-zinc-500">Active Members</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-yellow-500/10">
                <Mail className="w-5 h-5 text-yellow-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-zinc-100">{stats.pendingInvites}</p>
                <p className="text-xs text-zinc-500">Pending Invites</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-purple-500/10">
                <Folder className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-zinc-100">{stats.totalProjects}</p>
                <p className="text-xs text-zinc-500">Total Projects</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-green-500/10">
                <Check className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-zinc-100">{stats.totalTasks}</p>
                <p className="text-xs text-zinc-500">Tasks Completed</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl mb-6">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <Input
                placeholder="Search members by name or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 bg-zinc-950/50 border-zinc-800"
              />
            </div>
            <Select value={filterRole} onValueChange={(v: any) => setFilterRole(v)}>
              <SelectTrigger className="w-full md:w-40 bg-zinc-950/50 border-zinc-800">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Roles</SelectItem>
                <SelectItem value="owner">Owner</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="member">Member</SelectItem>
                <SelectItem value="viewer">Viewer</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={() => setShowInviteModal(true)} className="bg-[#00d4aa] hover:bg-[#00b894]">
              <UserPlus className="w-4 h-4 mr-2" />
              Invite Member
            </Button>
            <Button variant="outline" onClick={handleCopyInviteLink} className="border-zinc-700">
              <Link2 className="w-4 h-4 mr-2" />
              Copy Link
            </Button>
          </div>
        </CardContent>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-zinc-900/40 border border-zinc-800/60 backdrop-blur-xl">
          <TabsTrigger value="members" className="data-[state=active]:bg-[#00d4aa]/10 data-[state=active]:text-[#00d4aa]">
            <Users className="w-4 h-4 mr-2" />
            Members ({members.length})
          </TabsTrigger>
          <TabsTrigger value="invites" className="data-[state=active]:bg-[#00d4aa]/10 data-[state=active]:text-[#00d4aa]">
            <Mail className="w-4 h-4 mr-2" />
            Invites ({invites.filter(i => i.status === "pending").length})
          </TabsTrigger>
          <TabsTrigger value="roles" className="data-[state=active]:bg-[#00d4aa]/10 data-[state=active]:text-[#00d4aa]">
            <Shield className="w-4 h-4 mr-2" />
            Roles & Permissions
          </TabsTrigger>
          <TabsTrigger value="activity" className="data-[state=active]:bg-[#00d4aa]/10 data-[state=active]:text-[#00d4aa]">
            <Activity className="w-4 h-4 mr-2" />
            Activity
          </TabsTrigger>
        </TabsList>

        <TabsContent value="members" className="space-y-6">
          <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
            <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg font-semibold text-zinc-100">Team Members</CardTitle>
                  <CardDescription className="text-zinc-400">
                    {filteredMembers.length} member{filteredMembers.length !== 1 ? "s" : ""} in your team
                  </CardDescription>
                </div>
                <Button variant="outline" size="sm" className="border-zinc-700">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              {filteredMembers.length === 0 ? (
                <div className="text-center py-12">
                  <Users className="w-12 h-12 mx-auto mb-3 text-zinc-600" />
                  <p className="text-zinc-400">No members found</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredMembers.map((member) => {
                    const RoleConfig = ROLE_PERMISSIONS[member.role];
                    const RoleIcon = RoleConfig.icon;
                    return (
                      <div
                        key={member.id}
                        className={`flex items-center justify-between p-4 rounded-lg border transition-all ${
                          member.status === "suspended"
                            ? "bg-red-500/5 border-red-500/20"
                            : "bg-zinc-950/50 border-zinc-800 hover:border-zinc-700"
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <Avatar className="w-12 h-12 border-2 border-zinc-800">
                            <AvatarImage src={member.avatar_url} alt={member.name} />
                            <AvatarFallback className="bg-gradient-to-br from-[#00d4aa] to-[#00b894] text-white">
                              {member.name.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="font-semibold text-zinc-200">{member.name}</p>
                              {member.role === "owner" && (
                                <Crown className="w-4 h-4 text-yellow-400" />
                              )}
                              {member.status === "suspended" && (
                                <Badge className="bg-red-500/10 text-red-400 border-red-500/20 text-xs">
                                  <Ban className="w-3 h-3 mr-1" />
                                  Suspended
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-zinc-400">{member.email}</p>
                            <div className="flex items-center gap-3 mt-1">
                              <Badge className={`${RoleConfig.color} text-xs`}>
                                <RoleIcon className="w-3 h-3 mr-1" />
                                {RoleConfig.label}
                              </Badge>
                              <span className="text-xs text-zinc-500">
                                Joined {new Date(member.joined_at).toLocaleDateString("id-ID")}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-6">
                          <div className="hidden md:flex items-center gap-4">
                            <div className="text-center">
                              <p className="text-lg font-bold text-zinc-200">{member.projects_count}</p>
                              <p className="text-xs text-zinc-500">Projects</p>
                            </div>
                            <div className="text-center">
                              <p className="text-lg font-bold text-zinc-200">{member.tasks_completed}</p>
                              <p className="text-xs text-zinc-500">Tasks</p>
                            </div>
                            <div className="text-right">
                              <p className="text-xs text-zinc-500">Last active</p>
                              <p className="text-xs text-zinc-400">{formatTimeAgo(member.last_active)}</p>
                            </div>
                          </div>

                          {/* Actions */}
                          <div className="flex items-center gap-2">
                            {member.role !== "owner" && (
                              <>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => {
                                    setEditingMember(member);
                                    setNewRole(member.role);
                                    setShowEditModal(true);
                                  }}
                                  className="text-zinc-400 hover:text-zinc-200"
                                >
                                  <Edit2 className="w-4 h-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleSuspendMember(member)}
                                  className={member.status === "suspended" ? "text-green-400 hover:text-green-300" : "text-yellow-400 hover:text-yellow-300"}
                                >
                                  {member.status === "suspended" ? <UserCheck className="w-4 h-4" /> : <Ban className="w-4 h-4" />}
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleRemoveMember(member)}
                                  className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="invites" className="space-y-6">
          <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
            <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg font-semibold text-zinc-100">Pending Invitations</CardTitle>
                  <CardDescription className="text-zinc-400">
                    {invites.filter(i => i.status === "pending").length} pending invitation{invites.filter(i => i.status === "pending").length !== 1 ? "s" : ""}
                  </CardDescription>
                </div>
                <Button onClick={() => setShowInviteModal(true)} className="bg-[#00d4aa] hover:bg-[#00b894]">
                  <UserPlus className="w-4 h-4 mr-2" />
                  New Invite
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              {invites.filter(i => i.status === "pending").length === 0 ? (
                <div className="text-center py-12">
                  <Mail className="w-12 h-12 mx-auto mb-3 text-zinc-600" />
                  <p className="text-zinc-400">No pending invitations</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {invites.filter(i => i.status === "pending").map((invite) => {
                    const RoleConfig = ROLE_PERMISSIONS[invite.role];
                    const RoleIcon = RoleConfig.icon;
                    return (
                      <div
                        key={invite.id}
                        className="flex items-center justify-between p-4 rounded-lg bg-zinc-950/50 border border-zinc-800"
                      >
                        <div className="flex items-center gap-4">
                          <div className="p-3 rounded-lg bg-yellow-500/10">
                            <Mail className="w-5 h-5 text-yellow-400" />
                          </div>
                          <div>
                            <p className="font-semibold text-zinc-200">{invite.email}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge className={`${RoleConfig.color} text-xs`}>
                                <RoleIcon className="w-3 h-3 mr-1" />
                                {RoleConfig.label}
                              </Badge>
                              <span className="text-xs text-zinc-500">
                                Invited by {invite.invited_by}
                              </span>
                            </div>
                            <div className="flex items-center gap-3 mt-1 text-xs text-zinc-500">
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                Sent {formatTimeAgo(invite.invited_at)}
                              </span>
                              <span className="flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                Expires {new Date(invite.expires_at).toLocaleDateString("id-ID")}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleResendInvite(invite.id)}
                            className="border-zinc-700"
                          >
                            <RefreshCw className="w-4 h-4 mr-2" />
                            Resend
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleCancelInvite(invite.id)}
                            className="border-red-500/30 text-red-400 hover:bg-red-500/10"
                          >
                            <X className="w-4 h-4 mr-2" />
                            Cancel
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="roles" className="space-y-6">
          <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
            <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg font-semibold text-zinc-100">Roles & Permissions</CardTitle>
                  <CardDescription className="text-zinc-400">
                    Understand what each role can do in your team
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(ROLE_PERMISSIONS).map(([key, config]) => {
                  const Icon = config.icon;
                  return (
                    <div
                      key={key}
                      className="p-6 rounded-lg bg-zinc-950/50 border border-zinc-800 hover:border-zinc-700 transition-all"
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <div className={`p-3 rounded-xl bg-gradient-to-br ${
                          key === "owner" ? "from-yellow-500/20 to-orange-500/20" :
                          key === "admin" ? "from-purple-500/20 to-pink-500/20" :
                          key === "member" ? "from-blue-500/20 to-cyan-500/20" :
                          "from-zinc-500/20 to-slate-500/20"
                        }`}>
                          <Icon className={`w-6 h-6 ${
                            key === "owner" ? "text-yellow-400" :
                            key === "admin" ? "text-purple-400" :
                            key === "member" ? "text-blue-400" :
                            "text-zinc-400"
                          }`} />
                        </div>
                        <div>
                          <h3 className="font-semibold text-zinc-200">{config.label}</h3>
                          <p className="text-xs text-zinc-500">
                            {members.filter(m => m.role === key).length} member{members.filter(m => m.role === key).length !== 1 ? "s" : ""}
                          </p>
                        </div>
                      </div>
                      <ul className="space-y-2">
                        {config.permissions.map((perm, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-zinc-300">
                            <Check className="w-4 h-4 text-[#00d4aa] flex-shrink-0 mt-0.5" />
                            <span>{perm}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
            <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-yellow-500/10">
                  <Crown className="w-5 h-5 text-yellow-400" />
                </div>
                <div>
                  <CardTitle className="text-lg font-semibold text-zinc-100">Transfer Ownership</CardTitle>
                  <CardDescription className="text-zinc-400">
                    Transfer team ownership to another member
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20 mb-4">
                <div className="flex gap-3">
                  <AlertTriangle className="w-5 h-5 text-yellow-400 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-yellow-300 mb-1">Warning</p>
                    <p className="text-sm text-zinc-400">
                      Transferring ownership is permanent. You will become an admin and cannot reverse this action.
                    </p>
                  </div>
                </div>
              </div>
              <Button
                onClick={() => setShowTransferModal(true)}
                variant="outline"
                className="border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10"
              >
                <Crown className="w-4 h-4 mr-2" />
                Transfer Ownership
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity" className="space-y-6">
          <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
            <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg font-semibold text-zinc-100">Team Activity</CardTitle>
                  <CardDescription className="text-zinc-400">
                    Recent actions and events in your team
                  </CardDescription>
                </div>
                <Button variant="outline" size="sm" className="border-zinc-700">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-3">
                {activities.map((activity) => {
                  const Icon = activity.icon;
                  return (
                    <div
                      key={activity.id}
                      className="flex items-start gap-4 p-4 rounded-lg bg-zinc-950/50 border border-zinc-800"
                    >
                      <div className="p-2 rounded-lg bg-[#00d4aa]/10">
                        <Icon className="w-4 h-4 text-[#00d4aa]" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-zinc-200">
                          <span className="font-semibold">{activity.user}</span>{" "}
                          {activity.action}{" "}
                          <span className="text-zinc-400">{activity.description}</span>
                        </p>
                        <p className="text-xs text-zinc-500 mt-1">
                          {formatTimeAgo(activity.timestamp)}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={showInviteModal} onOpenChange={setShowInviteModal}>
        <DialogContent className="bg-zinc-900 border-zinc-800 text-zinc-100 max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-[#00d4aa]">
              <UserPlus className="w-5 h-5" />
              Invite Team Member
            </DialogTitle>
            <DialogDescription className="text-zinc-400">
              Send an invitation to join your team
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-zinc-300 text-sm">Email Address</Label>
              <Input
                type="email"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                placeholder="colleague@company.com"
                className="bg-zinc-950/50 border-zinc-800"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-zinc-300 text-sm">Role</Label>
              <Select value={inviteRole} onValueChange={(v: any) => setInviteRole(v)}>
                <SelectTrigger className="bg-zinc-950/50 border-zinc-800">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">
                    <div className="flex items-center gap-2">
                      <Shield className="w-4 h-4 text-purple-400" />
                      Admin
                    </div>
                  </SelectItem>
                  <SelectItem value="member">
                    <div className="flex items-center gap-2">
                      <UserCheck className="w-4 h-4 text-blue-400" />
                      Member
                    </div>
                  </SelectItem>
                  <SelectItem value="viewer">
                    <div className="flex items-center gap-2">
                      <Eye className="w-4 h-4 text-zinc-400" />
                      Viewer
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
              <p className="text-xs text-zinc-500">
                {ROLE_PERMISSIONS[inviteRole].permissions[0]}
              </p>
            </div>

            <div className="space-y-2">
              <Label className="text-zinc-300 text-sm">Personal Message (Optional)</Label>
              <textarea
                value={inviteMessage}
                onChange={(e) => setInviteMessage(e.target.value)}
                rows={3}
                placeholder="Add a personal message to the invitation..."
                className="w-full px-3 py-2 rounded-lg bg-zinc-950/50 border border-zinc-800 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#00d4aa]/50"
              />
            </div>
          </div>

          <DialogFooter className="flex gap-2">
            <Button variant="outline" onClick={() => setShowInviteModal(false)} className="border-zinc-700">
              Cancel
            </Button>
            <Button
              onClick={handleInvite}
              disabled={loading || !inviteEmail}
              className="bg-[#00d4aa] hover:bg-[#00b894]"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Mail className="w-4 h-4 mr-2" />
              )}
              Send Invitation
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showEditModal} onOpenChange={setShowEditModal}>
        <DialogContent className="bg-zinc-900 border-zinc-800 text-zinc-100 max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-[#00d4aa]">
              <Edit2 className="w-5 h-5" />
              Edit Member Role
            </DialogTitle>
            <DialogDescription className="text-zinc-400">
              Change role for {editingMember?.name}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
              <Avatar className="w-12 h-12">
                <AvatarFallback className="bg-gradient-to-br from-[#00d4aa] to-[#00b894] text-white">
                  {editingMember?.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold text-zinc-200">{editingMember?.name}</p>
                <p className="text-sm text-zinc-400">{editingMember?.email}</p>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-zinc-300 text-sm">New Role</Label>
              <Select value={newRole} onValueChange={(v: any) => setNewRole(v)}>
                <SelectTrigger className="bg-zinc-950/50 border-zinc-800">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="member">Member</SelectItem>
                  <SelectItem value="viewer">Viewer</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter className="flex gap-2">
            <Button variant="outline" onClick={() => setShowEditModal(false)} className="border-zinc-700">
              Cancel
            </Button>
            <Button
              onClick={handleUpdateRole}
              disabled={loading || newRole === editingMember?.role}
              className="bg-[#00d4aa] hover:bg-[#00b894]"
            >
              {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
              Update Role
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showTransferModal} onOpenChange={setShowTransferModal}>
        <DialogContent className="bg-zinc-900 border-zinc-800 text-zinc-100 max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-yellow-400">
              <Crown className="w-5 h-5" />
              Transfer Ownership
            </DialogTitle>
            <DialogDescription className="text-zinc-400">
              Select a member to transfer ownership to
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
              <div className="flex gap-3">
                <AlertTriangle className="w-5 h-5 text-yellow-400 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-yellow-300 mb-1">Important</p>
                  <p className="text-sm text-zinc-400">
                    After transfer, you will become an admin. This action cannot be undone.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-zinc-300 text-sm">Transfer to</Label>
              <Select value={transferTo} onValueChange={setTransferTo}>
                <SelectTrigger className="bg-zinc-950/50 border-zinc-800">
                  <SelectValue placeholder="Select a member" />
                </SelectTrigger>
                <SelectContent>
                  {members.filter(m => m.role !== "owner").map(member => (
                    <SelectItem key={member.id} value={member.user_id}>
                      {member.name} ({member.role})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter className="flex gap-2">
            <Button variant="outline" onClick={() => setShowTransferModal(false)} className="border-zinc-700">
              Cancel
            </Button>
            <Button
              onClick={handleTransferOwnership}
              disabled={loading || !transferTo}
              className="bg-yellow-600 hover:bg-yellow-700"
            >
              {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
              Confirm Transfer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AccountLayout>
  );
}