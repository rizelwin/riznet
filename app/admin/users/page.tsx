"use client";

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import type { User } from '@supabase/supabase-js';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Shield, Users, Search, Calendar } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { id } from 'date-fns/locale';

const ADMIN_EMAIL = 'rizelwinhaner@gmail.com';

export default function AdminUsersPage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [users, setUsers] = useState<any[]>([]);
  const [search, setSearch] = useState('');

  const router = useRouter();
  const supabaseRef = useRef<any>(null);

  const handleLogout = async () => {
    try {
      if (!supabaseRef.current) return;
      const supabase = supabaseRef.current;
      await supabase.auth.signOut();
      router.replace('/');
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  const loadUsers = async () => {
    try {
      if (!supabaseRef.current) return;
      const supabase = supabaseRef.current;
      const {  data, error } = await supabase
        .from('profiles')
        .select('id, email, full_name, created_at, last_sign_in_at')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setUsers(data || []);
    } catch (err) {
      console.error('Failed to load users:', err);
    }
  };

  useEffect(() => {
    if (typeof window === 'undefined') {
      setLoading(false);
      return;
    }

    let isMounted = true;

    const init = async () => {
      try {
        const supabase = createClient();
        supabaseRef.current = supabase;

        const { data, error } = await supabase.auth.getUser();

        if (!isMounted) return;

        if (error || !data?.user) {
          router.replace('/login');
          setLoading(false);
          return;
        }

        const user = data.user;
        const isAdminUser = user.email === ADMIN_EMAIL;

        if (!isAdminUser) {
          router.replace('/dashboard');
          setLoading(false);
          return;
        }

        setUser(user);
        setIsAdmin(true);
        await loadUsers();
        setLoading(false);
      } catch (err) {
        console.error('Init failed:', err);
        if (isMounted) {
          router.replace('/login');
          setLoading(false);
        }
      }
    };

    init();

    return () => {
      isMounted = false;
    };
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-primary border-r-transparent mb-4"></div>
          <p className="text-muted-foreground">Memuat daftar pengguna...</p>
        </div>
      </div>
    );
  }

  if (!isAdmin) return null;

  const filteredUsers = users.filter(u =>
    u.email?.toLowerCase().includes(search.toLowerCase()) ||
    u.full_name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-8 min-h-screen">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Users className="h-7 w-7 text-blue-600" />
            Manajemen Pengguna
          </h1>
          <p className="text-muted-foreground mt-1">
            Total: {users.length} pengguna terdaftar
          </p>
        </div>
        <Button onClick={handleLogout} variant="outline" size="sm" className="gap-2">
          <Shield className="h-4 w-4" />
          Keluar
        </Button>
      </div>

      {/* Search */}
      <div className="mb-6 relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          placeholder="Cari email atau nama..."
          className="w-full pl-10 pr-4 py-2 bg-background border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Users List */}
      <div className="space-y-4">
        {filteredUsers.length === 0 ? (
          <Card className="glass-card text-center py-12">
            <Users className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">Tidak ada pengguna ditemukan</p>
          </Card>
        ) : (
          filteredUsers.map((u) => (
            <Card key={u.id} className="glass-card p-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="font-semibold">{u.full_name || u.email?.split('@')[0]}</h3>
                  <p className="text-sm text-muted-foreground break-all">{u.email}</p>
                </div>
                <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {formatDistanceToNow(new Date(u.created_at), { locale: id, addSuffix: true })}
                  </span>
                  {u.last_sign_in_at && (
                    <span className="flex items-center gap-1">
                      Login: {formatDistanceToNow(new Date(u.last_sign_in_at), { locale: id })}
                    </span>
                  )}
                </div>
              </div>
            </Card>
          ))
        )}
      </div>

      <style jsx global>{`
        .glass-card {
          background: rgba(255, 255, 255, 0.06);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: var(--radius);
        }
      `}</style>
    </div>
  );
}