'use client';

import { useState, useTransition, useEffect } from 'react';
import Link from 'next/link';
import {
  Calendar, Clock, CheckCircle2, QrCode, Phone,
  MessageSquare, Smartphone, Laptop, HardDrive, Cpu,
  Copy, Check, ArrowRight, RefreshCw, Printer,
  Sparkles, AlertCircle, MapPin, ChevronRight, Search
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface BookingTicket {
  id: string;
  queue_number: string;
  customer_name: string;
  whatsapp: string;
  service_type: string;
  purpose: string;
  service_method: string;
  status: 'waiting' | 'in_progress' | 'completed' | 'cancelled';
  booking_date: string;
  created_at: string;
}

const SERVICE_CATEGORIES = [
  { id: 'smartphone', name: 'Smartphone & Tablet', icon: Smartphone, desc: 'LCD, Baterai, Port, Mati Total' },
  { id: 'laptop', name: 'Laptop & Desktop PC', icon: Laptop, desc: 'Keyboard, Engsel, SSD, Upgrade RAM, OS' },
  { id: 'data-recovery', name: 'Data Recovery', icon: HardDrive, desc: 'File terhapus, Harddisk rusak, Flashdisk' },
  { id: 'motherboard', name: 'Motherboard & IC', icon: Cpu, desc: 'Microsoldering, Reballing, Short circuit' },
];

export default function BookingClient() {
  const [activeTab, setActiveTab] = useState<'create' | 'check'>('create');
  const [isPending, startTransition] = useTransition();
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [serviceType, setServiceType] = useState('Smartphone & Tablet');
  const [serviceMethod, setServiceMethod] = useState<'walk_in' | 'delivery' | 'online_consult'>('walk_in');
  const [purpose, setPurpose] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const [ticket, setTicket] = useState<BookingTicket | null>(null);
  const [copied, setCopied] = useState(false);

  const [searchPhone, setSearchPhone] = useState('');
  const [searchLoading, setSearchLoading] = useState(false);

  useEffect(() => {
    const saved = sessionStorage.getItem('riznet_last_ticket');
    if (saved) {
      try {
        setTicket(JSON.parse(saved));
      } catch (e) {
      }
    }
  }, []);

  const formatWhatsAppNumber = (val: string) => {
    let cleaned = val.replace(/\D/g, '');
    if (cleaned.startsWith('0')) {
      cleaned = '62' + cleaned.substring(1);
    }
    return cleaned;
  };

  const handleCreateBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const formattedWA = formatWhatsAppNumber(whatsapp);
    if (!name.trim()) {
      setErrorMsg('Harap masukkan nama lengkap Anda.');
      return;
    }
    if (formattedWA.length < 10) {
      setErrorMsg('Nomor WhatsApp tidak valid (contoh: 08123456789 atau 628123456789).');
      return;
    }
    if (!purpose.trim()) {
      setErrorMsg('Jelaskan tujuan atau kendala kerusakan perangkat.');
      return;
    }

    startTransition(async () => {
      try {
        const supabase = createClient();
        const todayStr = new Date().toISOString().split('T')[0];

        const { count } = await supabase
          .from('bookings')
          .select('*', { count: 'exact', head: true })
          .eq('booking_date', todayStr);

        const nextNum = (count || 0) + 1;
        const prefix = serviceType.includes('Smartphone') ? 'SP' : serviceType.includes('Laptop') ? 'PC' : 'RZ';
        const queueNumber = `${prefix}-${String(nextNum).padStart(3, '0')}`;

        const payload = {
          queue_number: queueNumber,
          customer_name: name.trim(),
          whatsapp: formattedWA,
          service_type: serviceType,
          purpose: purpose.trim(),
          service_method: serviceMethod,
          status: 'waiting',
          booking_date: todayStr,
        };

        const { data, error } = await supabase
          .from('bookings')
          .insert([payload])
          .select()
          .single();

        if (error) throw error;

        setTicket(data);
        sessionStorage.setItem('riznet_last_ticket', JSON.stringify(data));
      } catch (err: any) {
        console.error('Booking error:', err);
        setErrorMsg('Gagal mengambil antrean. Silakan coba lagi atau hubungi via WhatsApp.');
      }
    });
  };

  const handleCheckTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    const formattedWA = formatWhatsAppNumber(searchPhone);
    if (formattedWA.length < 10) {
      setErrorMsg('Masukkan nomor WhatsApp yang valid.');
      return;
    }

    setSearchLoading(true);
    try {
      const supabase = createClient();
      const { data, error } = await supabase
        .from('bookings')
        .select('*')
        .eq('whatsapp', formattedWA)
        .order('created_at', { ascending: false })
        .limit(1)
        .single();

      if (error || !data) {
        setErrorMsg('Tidak ditemukan tiket antrean aktif dengan nomor WhatsApp ini.');
      } else {
        setTicket(data);
      }
    } catch {
      setErrorMsg('Gagal memeriksa antrean. Silakan periksa koneksi internet.');
    } finally {
      setSearchLoading(false);
    }
  };

  const copyQueueNumber = () => {
    if (!ticket) return;
    navigator.clipboard.writeText(ticket.queue_number);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const qrUrl = ticket
    ? `https://api.qrserver.com/v1/create-qr-code/?size=240x240&format=svg&data=${encodeURIComponent(
        `RIZNET-QUEUE|ID:${ticket.id}|NO:${ticket.queue_number}|WA:${ticket.whatsapp}|DATE:${ticket.booking_date}`
      )}`
    : '';

  const waNotificationUrl = ticket
    ? `https://wa.me/6282257660240?text=${encodeURIComponent(
        `Halo Riz.Net, saya sudah mengambil nomor antrean:\n` +
        `• No Antrean: *${ticket.queue_number}*\n` +
        `• Nama: ${ticket.customer_name}\n` +
        `• Servis: ${ticket.service_type}\n` +
        `• Kendala: ${ticket.purpose}\n` +
        `Mohon konfirmasi kedatangan saya. Terima kasih!`
      )}`
    : '#';

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-zinc-950 text-slate-900 dark:text-zinc-100 py-10 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
    
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">
            Ambil Nomor Antrean Servis
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
            Daftarkan perangkat Anda secara online, dapatkan barcode QR untuk verifikasi di tempat, dan pantau status pengerjaan secara langsung.
          </p>

          <div className="inline-flex items-center p-1 mt-6 rounded-xl bg-slate-200/70 dark:bg-zinc-900 border border-slate-300 dark:border-zinc-800">
            <button
              onClick={() => { setActiveTab('create'); }}
              className={cn(
                "px-5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all",
                activeTab === 'create'
                  ? "bg-white dark:bg-zinc-800 text-slate-950 dark:text-white shadow-sm"
                  : "text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white"
              )}
            >
              Ambil Antrean Baru
            </button>
            <button
              onClick={() => { setActiveTab('check'); }}
              className={cn(
                "px-5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all",
                activeTab === 'check'
                  ? "bg-white dark:bg-zinc-800 text-slate-950 dark:text-white shadow-sm"
                  : "text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white"
              )}
            >
              Cek Tiket Saya
            </button>
          </div>
        </div>

        {ticket ? (
          <div className="mb-12 animate-in fade-in zoom-in-95 duration-300">
            <Card className="overflow-hidden border border-emerald-500/30 dark:border-[#00d4aa]/30 bg-white dark:bg-zinc-900/90 shadow-xl rounded-2xl">
              <div className="bg-gradient-to-r from-emerald-600 via-[#00d4aa] to-teal-600 p-6 text-white text-center relative">
                <span className="text-xs uppercase tracking-widest font-semibold opacity-90">Tiket Antrean Servis Resmi</span>
                <div className="mt-2 text-4xl sm:text-5xl font-black tracking-wider flex items-center justify-center gap-3">
                  <span>{ticket.queue_number}</span>
                  <button
                    onClick={copyQueueNumber}
                    className="p-1.5 rounded-lg bg-white/20 hover:bg-white/30 transition-colors text-white"
                    title="Salin Nomor Antrean"
                  >
                    {copied ? <Check className="w-5 h-5 text-white" /> : <Copy className="w-5 h-5" />}
                  </button>
                </div>
                <div className="mt-2 inline-flex items-center gap-2 bg-black/25 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium">
                  <span className="w-2 h-2 rounded-full bg-emerald-300 animate-ping" />
                  Status: {ticket.status === 'waiting' ? 'Menunggu Giliran' : ticket.status === 'in_progress' ? 'Sedang Dikerjakan' : 'Selesai'}
                </div>
              </div>

              <CardContent className="p-6 sm:p-8">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                  <div className="md:col-span-5 flex flex-col items-center justify-center p-6 bg-slate-100 dark:bg-zinc-950 rounded-2xl border border-slate-200 dark:border-zinc-800 text-center">
                    <div className="bg-white p-3 rounded-xl shadow-sm border border-slate-200">
                      <img
                        src={qrUrl}
                        alt={`QR Code ${ticket.queue_number}`}
                        className="w-48 h-48 object-contain"
                      />
                    </div>
                    <p className="mt-3 text-xs text-slate-500 dark:text-zinc-400 font-mono">
                      Tunjukkan barcode ini kepada teknisi
                    </p>
                    <div className="mt-4 flex gap-2 w-full">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => window.print()}
                        className="w-full text-xs border-slate-300 dark:border-zinc-700"
                      >
                        <Printer className="w-3.5 h-3.5 mr-1.5" /> Cetak Tiket
                      </Button>
                    </div>
                  </div>

                  <div className="md:col-span-7 space-y-4">
                    <div className="grid grid-cols-2 gap-4 pb-4 border-b border-slate-200 dark:border-zinc-800">
                      <div>
                        <span className="text-xs text-slate-500 dark:text-zinc-400">Nama Pelanggan</span>
                        <p className="font-semibold text-slate-900 dark:text-white mt-0.5">{ticket.customer_name}</p>
                      </div>
                      <div>
                        <span className="text-xs text-slate-500 dark:text-zinc-400">No. WhatsApp</span>
                        <p className="font-semibold font-mono text-slate-900 dark:text-white mt-0.5">+{ticket.whatsapp}</p>
                      </div>
                      <div>
                        <span className="text-xs text-slate-500 dark:text-zinc-400">Kategori Servis</span>
                        <p className="font-semibold text-slate-900 dark:text-white mt-0.5">{ticket.service_type}</p>
                      </div>
                      <div>
                        <span className="text-xs text-slate-500 dark:text-zinc-400">Metode Layanan</span>
                        <p className="font-semibold text-slate-900 dark:text-white mt-0.5">
                          {ticket.service_method === 'walk_in' ? 'Walk-in Workshop' : ticket.service_method === 'delivery' ? 'Kirim Ekspedisi' : 'Konsultasi Online'}
                        </p>
                      </div>
                    </div>

                    <div>
                      <span className="text-xs text-slate-500 dark:text-zinc-400">Tujuan & Detail Kerusakan</span>
                      <p className="mt-1 p-3 rounded-lg bg-slate-100 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 text-sm text-slate-700 dark:text-zinc-300">
                        {ticket.purpose}
                      </p>
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row gap-3">
                      <a
                        href={waNotificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-colors shadow-sm"
                      >
                        <MessageSquare className="w-4 h-4" />
                        Konfirmasi ke WhatsApp
                      </a>
                      <Button
                        variant="outline"
                        onClick={() => {
                          setTicket(null);
                          sessionStorage.removeItem('riznet_last_ticket');
                        }}
                        className="text-xs border-slate-300 dark:border-zinc-700"
                      >
                        Ambil Tiket Lain
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : null}

        {!ticket && activeTab === 'create' && (
          <Card className="border border-slate-200 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/60 shadow-xl rounded-2xl overflow-hidden">
            <CardContent className="p-6 sm:p-10">
              <form onSubmit={handleCreateBooking} className="space-y-6">
                {errorMsg && (
                  <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-sm flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-semibold text-slate-800 dark:text-zinc-200 mb-2">
                    1. Pilih Kategori Perangkat / Layanan
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {SERVICE_CATEGORIES.map((cat) => {
                      const Icon = cat.icon;
                      const isSelected = serviceType === cat.name;
                      return (
                        <div
                          key={cat.id}
                          onClick={() => setServiceType(cat.name)}
                          className={cn(
                            "p-3.5 rounded-xl border cursor-pointer transition-all flex items-start gap-3",
                            isSelected
                              ? "border-emerald-500 bg-emerald-500/5 dark:bg-[#00d4aa]/10 dark:border-[#00d4aa]"
                              : "border-slate-200 dark:border-zinc-800 bg-slate-50/50 dark:bg-zinc-950/40 hover:border-slate-300 dark:hover:border-zinc-700"
                          )}
                        >
                          <div className={cn(
                            "w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0",
                            isSelected ? "bg-emerald-600 text-white" : "bg-slate-200 dark:bg-zinc-800 text-slate-600 dark:text-zinc-400"
                          )}>
                            <Icon className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                              {cat.name}
                              {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-[#00d4aa]" />}
                            </div>
                            <div className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">{cat.desc}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-800 dark:text-zinc-200 mb-2">
                      2. Nama Lengkap *
                    </label>
                    <Input
                      type="text"
                      required
                      placeholder="Contoh: Rizgates  "
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="h-11 bg-slate-50 dark:bg-zinc-950 border-slate-200 dark:border-zinc-800 focus-visible:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-800 dark:text-zinc-200 mb-2">
                      3. Nomor WhatsApp Aktif *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <Input
                        type="tel"
                        required
                        placeholder="08123456789 atau 628..."
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        className="pl-10 h-11 bg-slate-50 dark:bg-zinc-950 border-slate-200 dark:border-zinc-800 focus-visible:ring-emerald-500 font-mono"
                      />
                    </div>
                    <span className="text-[11px] text-slate-500 dark:text-zinc-500 mt-1 block">
                      Digunakan untuk konfirmasi dan notifikasi status antrean.
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-800 dark:text-zinc-200 mb-2">
                    4. Metode Kunjungan
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { id: 'walk_in', label: 'Walk-in Langsung', desc: 'Datang ke Workshop' },
                      { id: 'delivery', label: 'Kirim Kurir / JNE', desc: 'Luar Kota / Ekspedisi' },
                      { id: 'online_consult', label: 'Konsultasi Online', desc: 'Diagnosa Jarak Jauh' },
                    ].map((m) => (
                      <button
                        type="button"
                        key={m.id}
                        onClick={() => setServiceMethod(m.id as any)}
                        className={cn(
                          "p-3 rounded-xl border text-left transition-all",
                          serviceMethod === m.id
                            ? "border-emerald-500 bg-emerald-500/10 dark:border-[#00d4aa] dark:bg-[#00d4aa]/10"
                            : "border-slate-200 dark:border-zinc-800 bg-slate-50/50 dark:bg-zinc-950/40 hover:border-slate-300"
                        )}
                      >
                        <div className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white">{m.label}</div>
                        <div className="text-[10px] sm:text-xs text-slate-500 dark:text-zinc-400 mt-0.5">{m.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-800 dark:text-zinc-200 mb-2">
                    5. Tujuan & Keluhan Kerusakan *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Contoh: iPhone 13 Pro layar blank hijau setelah jatuh, butuh ganti LCD atau jumper fleksibel. Ingin pengerjaan ditunggu jika bisa."
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value)}
                    className="w-full p-3.5 rounded-xl text-sm bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 text-slate-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isPending}
                  className="w-full h-12 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-base rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
                >
                  {isPending ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" />
                      Membuat Nomor Antrean...
                    </>
                  ) : (
                    <>
                      <QrCode className="w-5 h-5" />
                      Dapatkan Nomor Antrean & QR Code
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        )}

        {!ticket && activeTab === 'check' && (
          <Card className="border border-slate-200 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/60 shadow-xl rounded-2xl">
            <CardContent className="p-6 sm:p-10">
              <form onSubmit={handleCheckTicket} className="max-w-md mx-auto space-y-4 text-center">
                <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-[#00d4aa] mx-auto flex items-center justify-center mb-2">
                  <Search className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Cek Status Antrean Anda</h3>
                <p className="text-xs text-slate-500 dark:text-zinc-400">
                  Masukkan nomor WhatsApp yang Anda daftarkan saat mengambil antrean sebelumnya.
                </p>

                {errorMsg && (
                  <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-xs">
                    {errorMsg}
                  </div>
                )}

                <div className="relative text-left">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <Input
                    type="tel"
                    required
                    placeholder="Contoh: 082257660240"
                    value={searchPhone}
                    onChange={(e) => setSearchPhone(e.target.value)}
                    className="pl-10 h-11 bg-slate-50 dark:bg-zinc-950 border-slate-200 dark:border-zinc-800 font-mono"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={searchLoading}
                  className="w-full h-11 bg-slate-900 dark:bg-zinc-100 dark:text-slate-900 text-white font-semibold rounded-xl"
                >
                  {searchLoading ? <RefreshCw className="w-4 h-4 animate-spin mr-2" /> : null}
                  Cari Tiket Antrean
                </Button>
              </form>
            </CardContent>
          </Card>
        )}

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900/60 border border-slate-200 dark:border-zinc-800 flex items-start gap-3">
            <MapPin className="w-5 h-5 text-emerald-600 dark:text-[#00d4aa] flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Lokasi Workshop</h4>
              <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">
                Jl. Melati No.10, Gambir, Jakarta Pusat 10110
              </p>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900/60 border border-slate-200 dark:border-zinc-800 flex items-start gap-3">
            <Clock className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Jam Operasional</h4>
              <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">
                Senin - Sabtu: 09:00 - 18:00 WIB (Minggu Janji Temu)
              </p>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900/60 border border-slate-200 dark:border-zinc-800 flex items-start gap-3">
            <MessageSquare className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Emergency Hotline</h4>
              <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">
                WhatsApp: +62 822-5766-0240 (Respon cepat ~8 menit)
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
