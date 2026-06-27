'use client';

import { memo, useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { CommentSectionWrapper } from './comment-section-wrapper';

export function CommentSectionDynamic() {
  const pathname = usePathname();
  const [isAdmin, setIsAdmin] = useState(false);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const checkAdmin = async () => {
      try {
        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser();
        
        if (user) {
          setCurrentUserId(user.id);
          
          const adminEmails = ['rizelwinhaner@gmail.com']; // Tambah email admin lain
          const isAdminByEmail = adminEmails.includes(user.email?.toLowerCase() || '');
          
          if (isAdminByEmail) {
            setIsAdmin(true);
            setLoading(false);
            return;
          }
          
          const { data: profile } = await supabase
            .from('profiles')
            .select('role, is_admin')
            .eq('id', user.id)
            .single();
          
          const isAdminByRole = profile?.role === 'admin' || profile?.role === 'super_admin';
          const isAdminByFlag = profile?.is_admin === true;
          
          setIsAdmin(isAdminByRole || isAdminByFlag);
        }
      } catch (error) {
        console.error('Error checking admin:', error);
      } finally {
        setLoading(false);
      }
    };
    
    checkAdmin();
  }, []);
  
  if (!pathname || pathname === '/') return null;
  
  const slug = pathname.split('/').pop();
  
  if (!slug) return null;
  
  if (loading) {
    return (
      <div className="mt-12 container mx-auto">
        <div className="flex items-center justify-center py-10">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-blue-500 border-t-transparent" />
          <span className="ml-3 text-sm text-gray-500">Memuat...</span>
        </div>
      </div>
    );
  }
  
  return (
    <div className="mt-12 container mx-auto">
      <CommentSectionWrapper 
        slug={slug}
        isAdmin={isAdmin}
        currentUserId={currentUserId}
      />
    </div>
  );
}