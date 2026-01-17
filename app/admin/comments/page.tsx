// app/admin/comments/page.tsx
'use client';

import { GlassCard } from '@/components/admin/GlassCard';
import { MessageSquare, Trash2, Eye, User } from 'lucide-react';
import styles from '../admin.module.css';
import Link from 'next/link';

interface CommentItem {
  id: string;
  author: string;
  content: string;
  page: string;
  status: 'approved' | 'pending' | 'deleted';
  timestamp: string;
}

export default function CommentsPage() {
  const comments: CommentItem[] = [
    {
      id: '1',
      author: 'John Doe',
      content: 'Great service! Fixed my laptop in 1 hour.',
      page: '/services/laptop-repair',
      status: 'approved',
      timestamp: '2026-01-12',
    },
    {
      id: '2',
      author: 'Spam Bot',
      content: 'Buy cheap phones here!!!',
      page: '/artikel/cara-perbaiki-laptop',
      status: 'pending',
      timestamp: '2026-01-13',
    },
  ];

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
        <h1 className={styles.pageTitle}>Manajemen Komentar</h1>
        <p className="text-gray-400 mb-6">Tinjau dan moderasi komentar pengguna</p>

        <GlassCard>
          <div className={styles.tableContainer}>
            <table>
              <thead>
                <tr>
                  <th>Penulis</th>
                  <th>Konten</th>
                  <th>Halaman</th>
                  <th>Status</th>
                  <th className="text-right">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {comments.map((comment) => (
                  <tr key={comment.id}>
                    <td>
                      <div className="flex items-center gap-2">
                        <User size={16} className="text-gray-400"/>
                        <span>{comment.author}</span>
                      </div>
                    </td>
                    <td className="max-w-xs truncate">{comment.content}</td>
                    <td>
                      <Link href={comment.page} className="text-blue-400 hover:underline">
                        {comment.page}
                      </Link>
                    </td>
                    <td>
                      <span className={getStatusClass(comment.status)}>
                        {comment.status === 'approved' ? 'Disetujui' : comment.status === 'pending' ? 'Menunggu' : 'Dihapus'}
                      </span>
                    </td>
                    <td className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/comments/${comment.id}`}
                          className="p-1.5 text-gray-400 hover:text-blue-400 rounded-full hover:bg-white/10 transition-colors"
                        >
                          <Eye size={14}/>
                        </Link>
                        <button className="p-1.5 text-gray-400 hover:text-red-400 rounded-full hover:bg-white/10 transition-colors">
                          <Trash2 size={14}/>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}