'use client';

import { useState } from 'react';
import { Button } from '@/components/common/Button';

interface CheckoutFormProps {
  onSubmit: (data: any) => void;
}

export function CheckoutForm({ onSubmit }: CheckoutFormProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    notes: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm text-zinc-300 mb-2">Nama Lengkap *</label>
        <input
          type="text"
          name="fullName"
          required
          value={formData.fullName}
          onChange={handleChange}
          className="w-full px-4 py-2.5 bg-zinc-950/50 border border-zinc-800 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#00d4aa]/50"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-zinc-300 mb-2">Email *</label>
          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-2.5 bg-zinc-950/50 border border-zinc-800 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#00d4aa]/50"
          />
        </div>
        <div>
          <label className="block text-sm text-zinc-300 mb-2">No. WhatsApp *</label>
          <input
            type="tel"
            name="phone"
            required
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-2.5 bg-zinc-950/50 border border-zinc-800 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#00d4aa]/50"
          />
        </div>
      </div>
      <div>
        <label className="block text-sm text-zinc-300 mb-2">Nama Perusahaan (Opsional)</label>
        <input
          type="text"
          name="company"
          value={formData.company}
          onChange={handleChange}
          className="w-full px-4 py-2.5 bg-zinc-950/50 border border-zinc-800 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#00d4aa]/50"
        />
      </div>
      <div>
        <label className="block text-sm text-zinc-300 mb-2">Catatan (Opsional)</label>
        <textarea
          name="notes"
          rows={3}
          value={formData.notes}
          onChange={handleChange}
          placeholder="Informasi tambahan..."
          className="w-full px-4 py-2.5 bg-zinc-950/50 border border-zinc-800 rounded-lg text-white resize-none focus:outline-none focus:ring-2 focus:ring-[#00d4aa]/50"
        />
      </div>
      <Button type="submit" className="w-full" size="lg">
        Lanjutkan ke Pembayaran
      </Button>
    </form>
  );
}