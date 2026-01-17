// app/admin/comments/[id]/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Trash2, Eye, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { GlassCard } from '@/components/admin/GlassCard';
import styles from '../../admin.module.css';

export default function CommentDetailPage() {
  const params = useParams();
  const commentId = params.id as string;
  const [comment, setComment] = useState<any>(null);

  useEffect(() => {
    const mockComment = {
      id: commentId,
      author: 'John Doe',
      email: 'john@example.com',
      content: 'Great service! Fixed my laptop in 1 hour.',
      page: '/services/laptop-repair',
      status: 'approved',
      timestamp: '2026-01-12T10:30:00Z',
      ip_hash: 'a1b2c3d4e5f6...',
    };
    setComment(mockComment);
  }, [commentId]);

  if (!comment) {
    return (
      <div className={`${styles.adminPageContent} flex items-center justify-center min-h-[50vh]`}>
        <div className="text-gray-500">Memuat...</div>
      </div>
    );
  }

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'approved': return `${styles.statusBadge} ${styles.statusApproved}`;
      case 'pending': return `${styles.statusBadge} ${styles.statusPending}`;
      case 'deleted': return `${styles.statusBadge} ${styles.statusRejected}`;
      default: return `${styles.statusBadge} ${styles.statusPending}`;
    }
  };

  return (
    <div className={styles.adminPageContent}>
      <div className={styles.animatedSection}>
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" size="sm" asChild className="h-auto px-0 text-gray-400 hover:text-white">
            <Link href="/admin/comments">
              <ArrowLeft className="mr-2 h-4 w-4"/>
              Kembali ke Daftar
            </Link>
          </Button>
          <h1 className={styles.pageTitle}>Detail Komentar</h1>
        </div>

        <GlassCard>
          <div className="space-y-5">
            <div>
              <h2 className="text-lg font-semibold text-white mb-2">Konten</h2>
              <p className="text-gray-300 bg-black/20 p-3 rounded-lg">{comment.content}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InfoRow label="Penulis" value={comment.author} icon={<User size={16}/>}/>
              <InfoRow label="Email" value={comment.email}/>
              <InfoRow label="Halaman" value={comment.page} isLink/>
              <InfoRow label="Status" value={
                <span className={getStatusClass(comment.status)}>
                  {comment.status === 'approved' ? 'Disetujui' : comment.status === 'pending' ? 'Menunggu' : 'Dihapus'}
                </span>
              } />
              <InfoRow label="IP Hash" value={comment.ip_hash}/>
              <InfoRow 
                label="Waktu" 
                value={new Date(comment.timestamp).toLocaleString('id-ID', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })} 
              />
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
              <Button variant="outline" size="sm">
                <Eye className="mr-2 h-4 w-4"/>
                Pratinjau
              </Button>
              <Button variant="destructive" size="sm">
                <Trash2 className="mr-2 h-4 w-4"/>
                Hapus
              </Button>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

function InfoRow({ label, value, icon, isLink }: { 
  label: string; 
  value: React.ReactNode; 
  icon?: React.ReactNode;
  isLink?: boolean;
}) {
  return (
    <div>
      <h3 className="text-sm font-medium text-gray-400">{label}</h3>
      <div className="mt-1 flex items-center gap-2">
        {icon && <span className="text-gray-500">{icon}</span>}
        {isLink ? (
          <Link href={value as string} className="text-blue-400 hover:underline">
            {value}
          </Link>
        ) : (
          <span className="text-gray-200">{value}</span>
        )}
      </div>
    </div>
  );
}