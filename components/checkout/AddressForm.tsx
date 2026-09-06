'use client';

import { useState } from 'react';
import { Button } from '@/components/common/Button';
import { MapPin } from 'lucide-react';

interface AddressFormProps {
  onSubmit: (data: any) => void;
  initialData?: any;
}

export function AddressForm({ onSubmit, initialData }: AddressFormProps) {
  const [formData, setFormData] = useState({
    recipientName: initialData?.recipientName || '',
    phone: initialData?.phone || '',
    address: initialData?.address || '',
    city: initialData?.city || '',
    province: initialData?.province || '',
    postalCode: initialData?.postalCode || '',
    notes: initialData?.notes || '',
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
      <div className="flex items-center gap-2 mb-4">
        <MapPin className="w-5 h-5 text-[#00d4aa]" />
        <h3 className="text-lg font-bold text-white">Alamat Pengiriman</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-zinc-300 mb-2">Nama Penerima *</label>
          <input
            type="text"
            name="recipientName"
            required
            value={formData.recipientName}
            onChange={handleChange}
            className="w-full px-4 py-2.5 bg-zinc-950/50 border border-zinc-800 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#00d4aa]/50"
          />
        </div>
        <div>
          <label className="block text-sm text-zinc-300 mb-2">No. Telepon *</label>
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
        <label className="block text-sm text-zinc-300 mb-2">Alamat Lengkap *</label>
        <textarea
          name="address"
          required
          rows={3}
          value={formData.address}
          onChange={handleChange}
          placeholder="Jalan, nomor rumah, RT/RW..."
          className="w-full px-4 py-2.5 bg-zinc-950/50 border border-zinc-800 rounded-lg text-white resize-none focus:outline-none focus:ring-2 focus:ring-[#00d4aa]/50"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm text-zinc-300 mb-2">Kota *</label>
          <input
            type="text"
            name="city"
            required
            value={formData.city}
            onChange={handleChange}
            className="w-full px-4 py-2.5 bg-zinc-950/50 border border-zinc-800 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#00d4aa]/50"
          />
        </div>
        <div>
          <label className="block text-sm text-zinc-300 mb-2">Provinsi *</label>
          <input
            type="text"
            name="province"
            required
            value={formData.province}
            onChange={handleChange}
            className="w-full px-4 py-2.5 bg-zinc-950/50 border border-zinc-800 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#00d4aa]/50"
          />
        </div>
        <div>
          <label className="block text-sm text-zinc-300 mb-2">Kode Pos *</label>
          <input
            type="text"
            name="postalCode"
            required
            value={formData.postalCode}
            onChange={handleChange}
            className="w-full px-4 py-2.5 bg-zinc-950/50 border border-zinc-800 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#00d4aa]/50"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm text-zinc-300 mb-2">Catatan (Opsional)</label>
        <input
          type="text"
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          placeholder="Patokan, warna rumah, dll..."
          className="w-full px-4 py-2.5 bg-zinc-950/50 border border-zinc-800 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#00d4aa]/50"
        />
      </div>

      <Button type="submit" className="w-full" size="lg">
        Simpan Alamat
      </Button>
    </form>
  );
}