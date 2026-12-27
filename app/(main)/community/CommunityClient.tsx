"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import {
  Users, MessageSquare, Shield, Sparkles, FileText, Star, Bell,
  Search, Plus, Eye, ThumbsUp, MessageCircle, Clock, Pin, Lock,
  Loader2, Radio, Maximize2, Minimize2, Send, Hash, CheckCircle2,
  UserPlus, Activity
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Dialog, DialogContent, DialogDescription, DialogFooter,
  DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { useAuth } from "@/hooks/useAuth";
import {
  fetchDiscussions, fetchChatMessages, sendChatMessage,
  toggleChatReaction, fetchCommunityStats, fetchCategories,
  fetchTopContributors, createDiscussion, Discussion, ChatMessage,
  CommunityStats
} from "@/lib/api/community";

interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  color: string;
  discussions_count?: number;
}

const ICON_MAP: Record<string, any> = {
  MessageSquare, Shield, Sparkles, FileText, Star, Bell
};

export default function CommunityClient() {
  const supabase = createClient();
  const { user, profile } = useAuth();
  
  const [categories, setCategories] = useState<Category[]>([]);
  const [discussions, setDiscussions] = useState<Discussion[]>([]);
  const [topContributors, setTopContributors] = useState<any[]>([]);
  const [stats, setStats] = useState<CommunityStats>({
    total_discussions: 0,
    total_replies: 0,
    total_members: 0,
  });
  
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showNewDiscussionModal, setShowNewDiscussionModal] = useState(false);
  const [loading, setLoading] = useState(true);
  
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState("");
  const [showChat, setShowChat] = useState(true);
  const [chatLoading, setChatLoading] = useState(true);
  const chatEndRef = useRef<HTMLDivElement>(null);
  
  const [newDiscussion, setNewDiscussion] = useState({
    title: "",
    content: "",
    category: "general",
    tags: "",
  });

  useEffect(() => {
    loadInitialData();
  }, []);

  useEffect(() => {
    loadDiscussions();
  }, [selectedCategory, searchQuery]);

  useEffect(() => {
    if (!user) return;

    loadChatMessages();
    
    const channel = supabase
      .channel('community-chat-realtime')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'community_chat_messages',
        },
        async (payload: any) => {
          const { data: message } = await supabase
            .from('community_chat_messages')
            .select(`
              *,
              user:profiles!user_id(id, full_name, avatar_url, role)
            `)
            .eq('id', payload.new.id)
            .single();
          
          if (message) {
            setChatMessages(prev => [...prev, message as ChatMessage]);
            scrollToBottom();
          }
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'community_chat_messages',
        },
        (payload: any) => {
          setChatMessages(prev =>
            prev.map(msg =>
              msg.id === payload.new.id ? { ...msg, reactions: payload.new.reactions } : msg
            )
          );
        }
      )
      .subscribe();

    const discussionChannel = supabase
      .channel('community-discussions-realtime')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'community_discussions',
        },
        () => {
          loadDiscussions();
          loadStats();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
      supabase.removeChannel(discussionChannel);
    };
  }, [user, supabase]);

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages]);

  const loadInitialData = async () => {
    try {
      const [cats, contributors, statsData] = await Promise.all([
        fetchCategories(),
        fetchTopContributors(5),
        fetchCommunityStats(),
      ]);
      
      setCategories(cats);
      setTopContributors(contributors);
      setStats(statsData);
    } catch (error) {
      console.error('Failed to load initial data:', error);
    }
  };

  const loadDiscussions = async () => {
    setLoading(true);
    try {
      const result = await fetchDiscussions({
        category: selectedCategory,
        search: searchQuery,
        page: 1,
        limit: 20,
      });
      setDiscussions(result.data || []);
    } catch (error) {
      console.error('Failed to load discussions:', error);
      toast.error("Failed to load discussions");
    } finally {
      setLoading(false);
    }
  };

  const loadChatMessages = async () => {
    setChatLoading(true);
    try {
      const result = await fetchChatMessages(100);
      setChatMessages(result.data || []);
    } catch (error) {
      console.error('Failed to load chat messages:', error);
    } finally {
      setChatLoading(false);
    }
  };

  const loadStats = async () => {
    try {
      const statsData = await fetchCommunityStats();
      setStats(statsData);
    } catch (error) {
      console.error('Failed to load stats:', error);
    }
  };

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async () => {
    if (!chatInput.trim() || !user) return;

    try {
      await sendChatMessage(chatInput.trim());
      setChatInput('');
    } catch (error: any) {
      toast.error(error.message || "Failed to send message");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleReaction = async (messageId: string, emoji: string) => {
    if (!user) return;

    try {
      await toggleChatReaction(messageId, emoji);
    } catch (error: any) {
      toast.error(error.message || "Failed to add reaction");
    }
  };

  const handleCreateDiscussion = async () => {
    if (!newDiscussion.title || !newDiscussion.content) {
      toast.error("Please fill in title and content");
      return;
    }

    try {
      await createDiscussion({
        title: newDiscussion.title,
        content: newDiscussion.content,
        category_slug: newDiscussion.category,
        tags: newDiscussion.tags.split(',').map(t => t.trim()).filter(Boolean),
      });
      
      setShowNewDiscussionModal(false);
      setNewDiscussion({ title: "", content: "", category: "general", tags: "" });
      toast.success("Discussion created successfully!");
      loadDiscussions();
      loadStats();
    } catch (error: any) {
      toast.error(error.message || "Failed to create discussion");
    }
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

  const formatMessageTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getCategoryIcon = (iconName: string) => {
    return ICON_MAP[iconName] || MessageSquare;
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#00d4aa]/5 via-transparent to-transparent pointer-events-none" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#00d4aa]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-20 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent leading-tight">
              Riz.Net Community
            </h1>
            
            <p className="text-xl text-zinc-400 mb-8 max-w-2xl mx-auto leading-relaxed">
              Connect with developers, share knowledge, get help, and grow together in our vibrant community
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button 
                size="lg" 
                onClick={() => setShowNewDiscussionModal(true)}
                disabled={!user}
                className="bg-[#00d4aa] hover:bg-[#00b894] px-8"
              >
                <UserPlus className="w-5 h-5 mr-2" />
                {user ? "Start Discussion" : "Login to Join"}
              </Button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
              <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-xl p-4 backdrop-blur-sm">
                <Users className="w-6 h-6 text-blue-400 mb-2 mx-auto" />
                <div className="text-2xl font-bold text-white mb-1">
                  {stats.total_members.toLocaleString()}
                </div>
                <div className="text-xs text-zinc-500">Members</div>
              </div>
              <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-xl p-4 backdrop-blur-sm">
                <MessageSquare className="w-6 h-6 text-green-400 mb-2 mx-auto" />
                <div className="text-2xl font-bold text-white mb-1">
                  {stats.total_discussions.toLocaleString()}
                </div>
                <div className="text-xs text-zinc-500">Discussions</div>
              </div>
              <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-xl p-4 backdrop-blur-sm">
                <MessageCircle className="w-6 h-6 text-purple-400 mb-2 mx-auto" />
                <div className="text-2xl font-bold text-white mb-1">
                  {stats.total_replies.toLocaleString()}
                </div>
                <div className="text-xs text-zinc-500">Replies</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 border-t border-zinc-800/60">
        <div className="container mx-auto px-4 max-w-[1600px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <aside className="lg:col-span-2 space-y-6">
              <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
                <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
                  <CardTitle className="text-lg font-semibold text-zinc-100">Categories</CardTitle>
                </CardHeader>
                <CardContent className="p-4 space-y-2">
                  <button
                    onClick={() => setSelectedCategory("all")}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg transition-all text-sm ${
                      selectedCategory === "all"
                        ? "bg-[#00d4aa]/10 text-[#00d4aa] border border-[#00d4aa]/30"
                        : "text-zinc-400 hover:bg-zinc-800/50"
                    }`}
                  >
                    <span>All Categories</span>
                  </button>
                  {categories.map((category) => {
                    const Icon = getCategoryIcon(category.icon);
                    return (
                      <button
                        key={category.id}
                        onClick={() => setSelectedCategory(category.slug)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg transition-all text-sm ${
                          selectedCategory === category.slug
                            ? "bg-[#00d4aa]/10 text-[#00d4aa] border border-[#00d4aa]/30"
                            : "text-zinc-400 hover:bg-zinc-800/50"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <Icon className="w-4 h-4" />
                          <span>{category.name}</span>
                        </div>
                      </button>
                    );
                  })}
                </CardContent>
              </Card>

              {topContributors.length > 0 && (
                <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
                  <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
                    <CardTitle className="text-lg font-semibold text-zinc-100">Top Contributors</CardTitle>
                  </CardHeader>
                  <CardContent className="p-4 space-y-3">
                    {topContributors.map((contributor, idx) => (
                      <div key={contributor.user_id} className="flex items-center gap-3">
                        <div className="relative">
                          <Avatar className="w-10 h-10 border-2 border-zinc-800">
                            <AvatarFallback className="bg-gradient-to-br from-[#00d4aa] to-[#00b894] text-white">
                              {contributor.profile?.full_name?.charAt(0) || 'U'}
                            </AvatarFallback>
                          </Avatar>
                          {idx < 3 && (
                            <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-[10px] font-bold text-white">
                              {idx + 1}
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm text-zinc-200 truncate">
                            {contributor.profile?.full_name || 'User'}
                          </p>
                          <p className="text-xs text-zinc-500">{contributor.total_posts} posts</p>
                        </div>
                        <Badge className="bg-[#00d4aa]/10 text-[#00d4aa] text-xs">
                          Lvl {contributor.level}
                        </Badge>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}
            </aside>

            <div className="lg:col-span-7 space-y-6">
              <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
                <CardContent className="p-4">
                  <div className="flex flex-col md:flex-row gap-3">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                      <Input
                        placeholder="Search discussions..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-9 bg-zinc-950/50 border-zinc-800"
                      />
                    </div>
                    <Button 
                      onClick={() => setShowNewDiscussionModal(true)}
                      disabled={!user}
                      className="bg-[#00d4aa] hover:bg-[#00b894]"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      New Discussion
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <div className="space-y-4">
                {loading ? (
                  <div className="flex items-center justify-center py-12">
                    <Loader2 className="w-8 h-8 animate-spin text-[#00d4aa]" />
                  </div>
                ) : discussions.length === 0 ? (
                  <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
                    <CardContent className="p-12 text-center">
                      <MessageSquare className="w-12 h-12 mx-auto mb-4 text-zinc-600" />
                      <h3 className="text-lg font-semibold text-zinc-200 mb-2">No discussions found</h3>
                      <p className="text-zinc-500 mb-6">Be the first to start a discussion!</p>
                      <Button 
                        onClick={() => setShowNewDiscussionModal(true)}
                        disabled={!user}
                        className="bg-[#00d4aa] hover:bg-[#00b894]"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Start Discussion
                      </Button>
                    </CardContent>
                  </Card>
                ) : (
                  discussions.map((discussion) => {
                    const CategoryIcon = getCategoryIcon(discussion.category?.icon || 'MessageSquare');
                    return (
                      <Card key={discussion.id} className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl hover:border-[#00d4aa]/30 transition-all">
                        <CardContent className="p-6">
                          <div className="flex items-start gap-4">
                            <Avatar className="w-12 h-12 border-2 border-zinc-800 flex-shrink-0">
                              <AvatarFallback className="bg-gradient-to-br from-[#00d4aa] to-[#00b894] text-white">
                                {discussion.author?.full_name?.charAt(0) || 'U'}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-4">
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-2">
                                    {discussion.is_pinned && (
                                      <Pin className="w-4 h-4 text-[#00d4aa]" />
                                    )}
                                    {discussion.is_locked && (
                                      <Lock className="w-4 h-4 text-red-400" />
                                    )}
                                    <h3 className="font-semibold text-zinc-100 hover:text-[#00d4aa] transition-colors cursor-pointer">
                                      {discussion.title}
                                    </h3>
                                  </div>
                                  <p className="text-sm text-zinc-400 mb-3 line-clamp-2">
                                    {discussion.content}
                                  </p>
                                  <div className="flex flex-wrap items-center gap-3">
                                    <div className="flex items-center gap-2">
                                      <Avatar className="w-5 h-5">
                                        <AvatarFallback className="bg-zinc-800 text-xs">
                                          {discussion.author?.full_name?.charAt(0) || 'U'}
                                        </AvatarFallback>
                                      </Avatar>
                                      <span className="text-xs text-zinc-300">
                                        {discussion.author?.full_name || 'Unknown'}
                                      </span>
                                      {discussion.author?.role === 'admin' && (
                                        <Badge className="bg-red-500/10 text-red-400 text-[10px]">
                                          Admin
                                        </Badge>
                                      )}
                                    </div>
                                    <span className="text-xs text-zinc-500">•</span>
                                    <span className="text-xs text-zinc-500">
                                      {formatTimeAgo(discussion.created_at)}
                                    </span>
                                    {discussion.category && (
                                      <>
                                        <span className="text-xs text-zinc-500">•</span>
                                        <div className="flex items-center gap-1 text-xs text-zinc-500">
                                          <CategoryIcon className="w-3 h-3" />
                                          {discussion.category.name}
                                        </div>
                                      </>
                                    )}
                                  </div>
                                </div>
                              </div>

                              {discussion.tags && discussion.tags.length > 0 && (
                                <div className="flex flex-wrap gap-2 mt-3">
                                  {discussion.tags.map((tag, idx) => (
                                    <Badge key={idx} variant="outline" className="border-zinc-700 text-xs">
                                      <Hash className="w-3 h-3 mr-1" />
                                      {tag}
                                    </Badge>
                                  ))}
                                </div>
                              )}

                              <div className="flex items-center gap-6 mt-4 pt-4 border-t border-zinc-800/60">
                                <div className="flex items-center gap-2 text-xs text-zinc-500">
                                  <Eye className="w-4 h-4" />
                                  <span>{discussion.views_count.toLocaleString()} views</span>
                                </div>
                                <div className="flex items-center gap-2 text-xs text-zinc-500">
                                  <ThumbsUp className="w-4 h-4" />
                                  <span>{discussion.likes_count} likes</span>
                                </div>
                                <div className="flex items-center gap-2 text-xs text-zinc-500">
                                  <MessageCircle className="w-4 h-4" />
                                  <span>{discussion.replies_count} replies</span>
                                </div>
                                {discussion.last_reply_at && (
                                  <div className="flex items-center gap-2 text-xs text-zinc-500 ml-auto">
                                    <Clock className="w-4 h-4" />
                                    <span>Last reply {formatTimeAgo(discussion.last_reply_at)}</span>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })
                )}
              </div>
            </div>

            <aside className="lg:col-span-3">
              <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl h-[calc(100vh-200px)] flex flex-col sticky top-4">
                <div className="p-4 border-b border-zinc-800/60 bg-zinc-900/20">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Radio className="w-5 h-5 text-[#00d4aa] animate-pulse" />
                      <h3 className="font-semibold text-zinc-100">Live Chat</h3>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowChat(!showChat)}
                      className="text-zinc-400 hover:text-zinc-200"
                    >
                      {showChat ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                    </Button>
                  </div>
                </div>

                {showChat && (
                  <>
                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                      {chatLoading ? (
                        <div className="flex items-center justify-center h-full">
                          <Loader2 className="w-6 h-6 animate-spin text-[#00d4aa]" />
                        </div>
                      ) : chatMessages.length === 0 ? (
                        <div className="text-center py-8">
                          <MessageCircle className="w-12 h-12 mx-auto mb-3 text-zinc-600" />
                          <p className="text-sm text-zinc-500">No messages yet</p>
                          <p className="text-xs text-zinc-600 mt-1">Be the first to say hi!</p>
                        </div>
                      ) : (
                        chatMessages.map((message) => (
                          <div key={message.id} className="group">
                            <div className="flex items-start gap-3">
                              <Avatar className="w-8 h-8 flex-shrink-0">
                                <AvatarFallback className="bg-gradient-to-br from-[#00d4aa] to-[#00b894] text-white text-xs">
                                  {message.user?.full_name?.charAt(0) || 'U'}
                                </AvatarFallback>
                              </Avatar>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="font-medium text-sm text-zinc-200">
                                    {message.user?.full_name || 'Unknown'}
                                  </span>
                                  {message.user?.role === "admin" && (
                                    <Badge className="bg-red-500/10 text-red-400 text-[9px] px-1.5 py-0">
                                      Admin
                                    </Badge>
                                  )}
                                  <span className="text-xs text-zinc-600">
                                    {formatMessageTime(message.created_at)}
                                  </span>
                                </div>
                                <p className="text-sm text-zinc-300 break-words">
                                  {message.is_deleted ? '[deleted]' : message.message}
                                </p>
                                
                                {message.reactions && Object.keys(message.reactions).length > 0 && (
                                  <div className="flex gap-1 mt-2">
                                    {Object.entries(message.reactions).map(([emoji, users]) => (
                                      <button
                                        key={emoji}
                                        onClick={() => handleReaction(message.id, emoji)}
                                        className="px-2 py-0.5 rounded-full bg-zinc-800/50 border border-zinc-700 text-xs hover:bg-zinc-800 transition-colors"
                                      >
                                        {emoji} {(users as string[]).length}
                                      </button>
                                    ))}
                                  </div>
                                )}

                                {!message.is_deleted && (
                                  <div className="hidden group-hover:flex gap-1 mt-2">
                                    {['👍', '❤️', '😂', '🎉', '🤔'].map((emoji) => (
                                      <button
                                        key={emoji}
                                        onClick={() => handleReaction(message.id, emoji)}
                                        className="px-2 py-0.5 rounded-full bg-zinc-800/50 border border-zinc-700 text-xs hover:bg-zinc-800 transition-colors"
                                      >
                                        {emoji}
                                      </button>
                                    ))}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                      <div ref={chatEndRef} />
                    </div>

                    <div className="p-4 border-t border-zinc-800/60 bg-zinc-900/20">
                      {!user ? (
                        <p className="text-sm text-zinc-500 text-center">Login to chat</p>
                      ) : (
                        <div className="flex gap-2">
                          <Input
                            value={chatInput}
                            onChange={(e) => setChatInput(e.target.value)}
                            onKeyPress={handleKeyPress}
                            placeholder="Type a message..."
                            className="flex-1 bg-zinc-950/50 border-zinc-800"
                          />
                          <Button
                            onClick={handleSendMessage}
                            disabled={!chatInput.trim()}
                            size="sm"
                            className="bg-[#00d4aa] hover:bg-[#00b894]"
                          >
                            <Send className="w-4 h-4" />
                          </Button>
                        </div>
                      )}
                    </div>
                  </>
                )}
              </Card>
            </aside>
          </div>
        </div>
      </section>

      <Dialog open={showNewDiscussionModal} onOpenChange={setShowNewDiscussionModal}>
        <DialogContent className="bg-zinc-900 border-zinc-800 text-zinc-100 max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-[#00d4aa]">
              <MessageSquare className="w-5 h-5" />
              Start a New Discussion
            </DialogTitle>
            <DialogDescription className="text-zinc-400">
              Share your thoughts, ask questions, or start a conversation
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-zinc-300 text-sm">Title</Label>
              <Input
                value={newDiscussion.title}
                onChange={(e) => setNewDiscussion(prev => ({ ...prev, title: e.target.value }))}
                placeholder="What's your discussion about?"
                className="bg-zinc-950/50 border-zinc-800"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-zinc-300 text-sm">Category</Label>
              <Select 
                value={newDiscussion.category} 
                onValueChange={(v) => setNewDiscussion(prev => ({ ...prev, category: v }))}
              >
                <SelectTrigger className="bg-zinc-950/50 border-zinc-800">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(cat => (
                    <SelectItem key={cat.slug} value={cat.slug}>{cat.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-zinc-300 text-sm">Content</Label>
              <textarea
                value={newDiscussion.content}
                onChange={(e) => setNewDiscussion(prev => ({ ...prev, content: e.target.value }))}
                rows={8}
                placeholder="Share your thoughts..."
                className="w-full px-3 py-2 rounded-lg bg-zinc-950/50 border border-zinc-800 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#00d4aa]/50"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-zinc-300 text-sm">Tags (comma separated)</Label>
              <Input
                value={newDiscussion.tags}
                onChange={(e) => setNewDiscussion(prev => ({ ...prev, tags: e.target.value }))}
                placeholder="javascript, help, tutorial"
                className="bg-zinc-950/50 border-zinc-800"
              />
            </div>
          </div>

          <DialogFooter className="flex gap-2">
            <Button variant="outline" onClick={() => setShowNewDiscussionModal(false)} className="border-zinc-700">
              Cancel
            </Button>
            <Button
              onClick={handleCreateDiscussion}
              disabled={!newDiscussion.title || !newDiscussion.content}
              className="bg-[#00d4aa] hover:bg-[#00b894]"
            >
              <Send className="w-4 h-4 mr-2"/>
              Post Discussion
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}