'use client';

import { motion } from 'framer-motion';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useEffect, useState, useCallback, useMemo } from 'react';
import { 
  Wrench,
  Search,
  Package,
  CheckCircle2,
  Clock,
  AlertCircle,
  XCircle,
  User,
  Phone,
  Calendar,
  FileText,
  MessageCircle,
  RefreshCw,
  ArrowRight,
  Smartphone,
  Laptop,
  Cpu,
  Shield,
  Zap,
  Eye,
  Monitor,
  Settings,
  Radio,
  Wifi,
  WifiOff,
  Bell,
  BellRing
} from 'lucide-react';
import { 
  getUserServices, 
  trackServiceByNumber, 
  type Service 
} from '@/lib/api/services';
import { isDevMode } from '@/lib/dev-mode';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { PageHeader } from '../_components/layout/PageHeader';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';

interface TimelineStep {
  status: string;
  label: string;
  description: string;
  icon: any;
  color: string;
}

const TIMELINE_STEPS: TimelineStep[] = [
  {
    status: 'pending',
    label: 'Menunggu Konfirmasi',
    description: 'Servis Anda sedang menunggu konfirmasi dari admin',
    icon: Clock,
    color: 'from-gray-500 to-slate-500',
  },
  {
    status: 'received',
    label: 'Perangkat Diterima',
    description: 'Perangkat Anda telah diterima di workshop kami',
    icon: Package,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    status: 'diagnosing',
    label: 'Diagnosa',
    description: 'Teknisi sedang memeriksa dan mendiagnosa masalah',
    icon: Search,
    color: 'from-purple-500 to-indigo-500',
  },
  {
    status: 'quotation',
    label: 'Penawaran Biaya',
    description: 'Estimasi biaya telah dikirim untuk persetujuan',
    icon: FileText,
    color: 'from-yellow-500 to-orange-500',
  },
  {
    status: 'in-progress',
    label: 'Sedang Diperbaiki',
    description: 'Perangkat sedang dalam proses perbaikan',
    icon: Wrench,
    color: 'from-indigo-500 to-purple-500',
  },
  {
    status: 'quality-check',
    label: 'Quality Check',
    description: 'Pengujian kualitas sebelum diserahkan',
    icon: Shield,
    color: 'from-pink-500 to-rose-500',
  },
  {
    status: 'completed',
    label: 'Selesai & Siap Diambil',
    description: 'Perangkat telah selesai diperbaiki dan siap diambil',
    icon: CheckCircle2,
    color: 'from-green-500 to-emerald-500',
  },
  {
    status: 'delivered',
    label: 'Diserahkan',
    description: 'Perangkat telah diserahkan kepada customer',
    icon: Package,
    color: 'from-emerald-500 to-teal-500',
  },
];

const STATUS_COLORS: Record<string, string> = {
  'pending': 'bg-gray-500/10 text-gray-600 border-gray-500/20',
  'received': 'bg-blue-500/10 text-blue-600 border-blue-500/20',
  'diagnosing': 'bg-purple-500/10 text-purple-600 border-purple-500/20',
  'quotation': 'bg-yellow-500/10 text-yellow-700 border-yellow-500/20',
  'in-progress': 'bg-indigo-500/10 text-indigo-600 border-indigo-500/20',
  'quality-check': 'bg-pink-500/10 text-pink-600 border-pink-500/20',
  'completed': 'bg-green-500/10 text-green-600 border-green-500/20',
  'delivered': 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
  'cancelled': 'bg-red-500/10 text-red-600 border-red-500/20',
};

const DEVICE_ICONS: Record<string, any> = {
  'smartphone': Smartphone,
  'phone': Smartphone,
  'hp': Smartphone,
  'laptop': Laptop,
  'pc': Cpu,
  'desktop': Monitor,
  'tablet': Smartphone,
  'printer': Settings,
};

const STATUS_LABELS: Record<string, string> = {
  'pending': 'Menunggu Konfirmasi',
  'received': 'Perangkat Diterima',
  'diagnosing': 'Sedang Diagnosa',
  'quotation': 'Penawaran Biaya',
  'in-progress': 'Sedang Diperbaiki',
  'quality-check': 'Quality Check',
  'completed': 'Selesai',
  'delivered': 'Diserahkan',
  'cancelled': 'Dibatalkan',
};

export function TrackingClient() {
  const router = useRouter();
  const { user } = useAuth();
  const supabase = useMemo(() => getSupabaseBrowserClient(), []);
  
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [showPublicTracking, setShowPublicTracking] = useState(false);
  const [publicTrackingNumber, setPublicTrackingNumber] = useState('');
  const [realtimeStatus, setRealtimeStatus] = useState<'connected' | 'connecting' | 'disconnected'>('connecting');
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const loadServices = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getUserServices();
      setServices(data);
      setLastUpdate(new Date());
    } catch (error) {
      console.error('Failed to load services:', error);
      toast.error('Gagal memuat data servis');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (user || isDevMode()) {
      loadServices();
    }
  }, [user, loadServices]);

  useEffect(() => {
    if (!user && !isDevMode()) return;

    setRealtimeStatus('connecting');

    const channel = supabase
      .channel('services-tracking-realtime')
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'services' },
        async (payload) => {
          const updatedService = payload.new as any;
          const oldService = payload.old as any;

          if (user && updatedService.customer_id !== user.id) {
            return;
          }

          if (selectedService && selectedService.id === updatedService.id) {
            const refreshed = await trackServiceByNumber(updatedService.tracking_number);
            if (refreshed) {
              setSelectedService(refreshed);
            }
          }

          await loadServices();

          if (
            notificationsEnabled &&
            oldService &&
            updatedService &&
            oldService.status !== updatedService.status
          ) {
            const newStatusLabel = STATUS_LABELS[updatedService.status] || updatedService.status;
            const oldStatusLabel = STATUS_LABELS[oldService.status] || oldService.status;

            toast.success('Status servis diperbarui!', {
              description: `${updatedService.tracking_number}: ${oldStatusLabel} → ${newStatusLabel}`,
              duration: 5000,
              icon: <BellRing className="h-4 w-4 text-[#00d4aa]" />,
            });

            if ('Notification' in window && Notification.permission === 'granted') {
              new Notification('Update Status Servis', {
                body: `${updatedService.tracking_number}: ${newStatusLabel}`,
                icon: '/icon-512x512.webp',
                tag: updatedService.id,
              });
            }
          }
        }
      )
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'services' },
        (payload) => {
          const newService = payload.new as any;

          if (user && newService.customer_id !== user.id) {
            return;
          }

          loadServices();

          if (notificationsEnabled) {
            toast.info('Servis baru dibuat', {
              description: `Tracking: ${newService.tracking_number}`,
              duration: 4000,
            });
          }
        }
      )
      .subscribe((status) => {
        if (status === 'SUBSCRIBED') {
          setRealtimeStatus('connected');
        } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
          setRealtimeStatus('disconnected');
        } else if (status === 'CLOSED') {
          setRealtimeStatus('disconnected');
        }
      });

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user, supabase, loadServices, selectedService, notificationsEnabled]);

  useEffect(() => {
    if (!selectedService) return;

    const interval = setInterval(async () => {
      const refreshed = await trackServiceByNumber(selectedService.tracking_number);
      if (refreshed) {
        setSelectedService(refreshed);
      }
    }, 15000);

    return () => clearInterval(interval);
  }, [selectedService]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadServices();
    setRefreshing(false);
    toast.success('Data berhasil diperbarui');
  };

  const handlePublicTracking = async () => {
    if (!publicTrackingNumber.trim()) {
      toast.error('Masukkan nomor tracking');
      return;
    }

    try {
      setLoading(true);
      const service = await trackServiceByNumber(publicTrackingNumber);

      if (!service) {
        toast.error('Nomor tracking tidak ditemukan');
        setLoading(false);
        return;
      }

      setServices([service]);
      setShowPublicTracking(false);
      setPublicTrackingNumber('');
      setLoading(false);
      toast.success('Servis berhasil ditemukan');
    } catch (error) {
      console.error('Failed to track service:', error);
      toast.error('Gagal melacak servis');
      setLoading(false);
    }
  };

  const handleEnableNotifications = async () => {
    if (!('Notification' in window)) {
      toast.error('Browser tidak mendukung notifikasi');
      return;
    }

    if (Notification.permission === 'granted') {
      setNotificationsEnabled(true);
      toast.success('Notifikasi sudah aktif');
      return;
    }

    if (Notification.permission === 'denied') {
      toast.error('Izin notifikasi ditolak. Aktifkan di pengaturan browser.');
      return;
    }

    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      setNotificationsEnabled(true);
      toast.success('Notifikasi diaktifkan');
      new Notification('Notifikasi Aktif', {
        body: 'Anda akan menerima update status servis secara real-time',
        icon: '/icon-512x512.webp',
      });
    } else {
      setNotificationsEnabled(false);
      toast.error('Izin notifikasi ditolak');
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getDeviceIcon = (type: string) => {
    return DEVICE_ICONS[type?.toLowerCase()] || Wrench;
  };

  const getStatusBadge = (status: string) => {
    const statusClass = STATUS_COLORS[status] || STATUS_COLORS['pending'];
    const label = status.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase());
    return <Badge className={statusClass}>{label}</Badge>;
  };

  const getCurrentStepIndex = (status: string) => {
    if (status === 'cancelled') return -1;
    const index = TIMELINE_STEPS.findIndex(step => step.status === status);
    return index >= 0 ? index : 0;
  };

  const formatWhatsAppNumber = (phone: string) => {
    return phone.replace(/[^0-9]/g, '').replace(/^0/, '62');
  };

  const filteredServices = services.filter(service => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      service.tracking_number?.toLowerCase().includes(query) ||
      service.device_brand?.toLowerCase().includes(query) ||
      service.device_model?.toLowerCase().includes(query) ||
      service.customer_name?.toLowerCase().includes(query) ||
      service.customer_phone?.toLowerCase().includes(query)
    );
  });

  const stats = {
    total: services.length,
    active: services.filter(s => !['completed', 'cancelled', 'delivered'].includes(s.status)).length,
    completed: services.filter(s => s.status === 'completed' || s.status === 'delivered').length,
    inProgress: services.filter(s => s.status === 'in-progress').length,
  };

  if (loading && services.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <Skeleton className="h-12 w-64 mb-8" />
        <div className="grid gap-4 md:grid-cols-4 mb-8">
          {[1, 2, 3, 4].map(i => (
            <Skeleton key={i} className="h-32 w-full" />
          ))}
        </div>
        <div className="space-y-4">
          {[1, 2, 3].map(i => (
            <Skeleton key={i} className="h-64 w-full" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <PageHeader
            title="Lacak Servis"
            description="Pantau status perbaikan perangkat Anda secara real-time"
            icon={<Wrench className="h-6 w-6 text-orange-500" />}
          />
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-900/50 border border-zinc-800">
            <div className={`w-2 h-2 rounded-full ${
              realtimeStatus === 'connected' 
                ? 'bg-green-500 animate-pulse' 
                : realtimeStatus === 'connecting'
                ? 'bg-yellow-500 animate-pulse'
                : 'bg-red-500'
            }`} />
            <span className="text-xs text-zinc-400">
              {realtimeStatus === 'connected' ? 'Live' : realtimeStatus === 'connecting' ? 'Connecting' : 'Offline'}
            </span>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={handleEnableNotifications}
            className="gap-2"
          >
            {notificationsEnabled ? (
              <BellRing className="h-4 w-4 text-[#00d4aa]" />
            ) : (
              <Bell className="h-4 w-4" />
            )}
            <span className="hidden sm:inline">
              {notificationsEnabled ? 'Notif Aktif' : 'Aktifkan Notif'}
            </span>
          </Button>

          {(!user && !isDevMode()) && (
            <Button 
              onClick={() => setShowPublicTracking(true)} 
              variant="outline"
              size="sm"
            >
              <Search className="h-4 w-4 mr-2" />
              Lacak Manual
            </Button>
          )}
          <Button onClick={handleRefresh} variant="outline" disabled={refreshing} size="sm">
            <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>
      </div>

      {lastUpdate && (
        <div className="text-xs text-zinc-500 mb-4 flex items-center gap-2">
          <Clock className="h-3 w-3" />
          <span>Terakhir update: {format(lastUpdate, 'HH:mm:ss', { locale: id })}</span>
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Servis</p>
                  <p className="text-2xl font-bold">{stats.total}</p>
                </div>
                <Package className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Sedang Aktif</p>
                  <p className="text-2xl font-bold text-yellow-600">{stats.active}</p>
                </div>
                <Clock className="h-8 w-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Dalam Proses</p>
                  <p className="text-2xl font-bold text-indigo-600">{stats.inProgress}</p>
                </div>
                <Wrench className="h-8 w-8 text-indigo-500" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Selesai</p>
                  <p className="text-2xl font-bold text-green-600">{stats.completed}</p>
                </div>
                <CheckCircle2 className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Cari berdasarkan nomor tracking, merek, model, atau nama customer..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {filteredServices.length === 0 ? (
        <Card className="text-center py-16">
          <CardContent>
            <Wrench className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">
              {searchQuery ? 'Tidak ada hasil' : 'Belum Ada Servis'}
            </h3>
            <p className="text-muted-foreground mb-6">
              {searchQuery 
                ? 'Coba kata kunci lain' 
                : 'Mulai servis perangkat Anda untuk melacak statusnya di sini'}
            </p>
            {!searchQuery && (
              <Button onClick={() => router.push('/services')} size="lg">
                Pesan Servis Sekarang
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredServices.map((service, i) => {
            const DeviceIcon = getDeviceIcon(service.device_type);
            const currentStep = getCurrentStepIndex(service.status);
            const isCancelled = service.status === 'cancelled';
            
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="flex flex-col lg:flex-row">
                    <div className="lg:w-80 p-6 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 border-b lg:border-b-0 lg:border-r">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center flex-shrink-0 shadow-lg">
                          <DeviceIcon className="h-7 w-7 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-muted-foreground font-mono">
                            #{service.tracking_number}
                          </p>
                          <h3 className="font-bold text-lg truncate">
                            {service.device_brand} {service.device_model}
                          </h3>
                          <p className="text-xs text-muted-foreground capitalize">
                            {service.device_type}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span className="text-muted-foreground">
                            {format(new Date(service.created_at), 'dd MMM yyyy', { locale: id })}
                          </span>
                        </div>
                        {service.estimated_completion && (
                          <div className="flex items-center gap-2 text-sm">
                            <Clock className="h-4 w-4 text-muted-foreground" />
                            <span className="text-muted-foreground">
                              Estimasi: {format(new Date(service.estimated_completion), 'dd MMM yyyy', { locale: id })}
                            </span>
                          </div>
                        )}
                        {service.technician_name && (
                          <div className="flex items-center gap-2 text-sm">
                            <User className="h-4 w-4 text-muted-foreground" />
                            <span className="text-muted-foreground">
                              {service.technician_name}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex-1 p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">
                          Progress Perbaikan
                        </h4>
                        {getStatusBadge(service.status)}
                      </div>

                      {isCancelled ? (
                        <div className="flex items-center gap-3 p-4 bg-red-50 dark:bg-red-950/20 rounded-lg">
                          <XCircle className="h-8 w-8 text-red-500 flex-shrink-0" />
                          <div>
                            <p className="font-semibold text-red-600">Servis Dibatalkan</p>
                            <p className="text-sm text-muted-foreground">
                              {service.notes || 'Servis ini telah dibatalkan'}
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          {TIMELINE_STEPS.map((step, idx) => {
                            const StepIcon = step.icon;
                            const isCompleted = idx <= currentStep;
                            const isCurrent = idx === currentStep;
                            
                            return (
                              <div key={step.status} className="flex items-start gap-3">
                                <div className="flex flex-col items-center">
                                  <div className={`
                                    w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0
                                    transition-all duration-300
                                    ${isCompleted 
                                      ? `bg-gradient-to-br ${step.color} text-white shadow-md` 
                                      : 'bg-muted text-muted-foreground'}
                                    ${isCurrent ? 'ring-4 ring-offset-2 ring-offset-background ring-current animate-pulse' : ''}
                                  `}>
                                    {isCompleted ? (
                                      <StepIcon className="h-4 w-4" />
                                    ) : (
                                      <span className="text-xs font-bold">{idx + 1}</span>
                                    )}
                                  </div>
                                  {idx < TIMELINE_STEPS.length - 1 && (
                                    <div className={`
                                      w-0.5 h-6 my-1
                                      ${idx < currentStep ? 'bg-gradient-to-b from-current to-current' : 'bg-muted'}
                                    `} />
                                  )}
                                </div>
                                <div className="flex-1 pt-1">
                                  <p className={`text-sm font-medium ${
                                    isCompleted ? 'text-foreground' : 'text-muted-foreground'
                                  }`}>
                                    {step.label}
                                  </p>
                                  {isCurrent && (
                                    <p className="text-xs text-muted-foreground mt-0.5">
                                      {step.description}
                                    </p>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    <div className="lg:w-64 p-6 bg-muted/30 flex flex-col justify-between border-t lg:border-t-0 lg:border-l">
                      <div className="space-y-3 mb-4">
                        {service.total_cost && (
                          <div>
                            <p className="text-xs text-muted-foreground">Total Biaya</p>
                            <p className="text-xl font-bold">
                              {formatCurrency(service.total_cost)}
                            </p>
                          </div>
                        )}
                        {service.warranty_period && (
                          <div className="flex items-center gap-2 text-sm">
                            <Shield className="h-4 w-4 text-green-500" />
                            <span>Garansi {service.warranty_period} hari</span>
                          </div>
                        )}
                        {service.priority && service.priority !== 'normal' && (
                          <Badge 
                            variant="outline"
                            className={
                              service.priority === 'urgent' 
                                ? 'border-red-500/50 text-red-600'
                                : service.priority === 'high'
                                ? 'border-orange-500/50 text-orange-600'
                                : 'border-blue-500/50 text-blue-600'
                            }
                          >
                            <Zap className="h-3 w-3 mr-1" />
                            {service.priority}
                          </Badge>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Button 
                          className="w-full" 
                          onClick={() => setSelectedService(service)}
                        >
                          <Eye className="h-4 w-4 mr-2" />
                          Lihat Detail
                        </Button>
                        {service.technician_phone && (
                         <Button 
                          variant="outline" 
                          className="w-full"
                          onClick={() => window.open(`https://wa.me/${formatWhatsAppNumber(service.technician_phone || '')}`, '_blank')}
                        >
                          <MessageCircle className="h-4 w-4 mr-2" />
                          Hubungi Teknisi
                       </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}

      <Dialog open={showPublicTracking} onOpenChange={setShowPublicTracking}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Search className="h-5 w-5" />
              Lacak Servis Manual
            </DialogTitle>
            <DialogDescription>
              Masukkan nomor tracking untuk melihat status servis Anda
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="tracking_number">Nomor Tracking</Label>
              <Input
                id="tracking_number"
                value={publicTrackingNumber}
                onChange={(e) => setPublicTrackingNumber(e.target.value)}
                placeholder="Contoh: ip11blackrenata02"
                className="mt-1"
              />
            </div>
          </div>

          <div className="flex gap-2">
            <Button 
              variant="outline" 
              onClick={() => setShowPublicTracking(false)}
              className="flex-1"
            >
              Batal
            </Button>
            <Button 
              onClick={handlePublicTracking}
              className="flex-1"
            >
              <Search className="h-4 w-4 mr-2" />
              Lacak
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={!!selectedService} onOpenChange={() => setSelectedService(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Wrench className="h-5 w-5" />
              Detail Servis
            </DialogTitle>
            <DialogDescription>
              Tracking #{selectedService?.tracking_number}
            </DialogDescription>
          </DialogHeader>
          
          {selectedService && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4 p-4 bg-muted/50 rounded-lg">
                <div>
                  <p className="text-xs text-muted-foreground">Perangkat</p>
                  <p className="font-semibold">
                    {selectedService.device_brand} {selectedService.device_model}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Tipe</p>
                  <p className="font-semibold capitalize">{selectedService.device_type}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Status</p>
                  {getStatusBadge(selectedService.status)}
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Prioritas</p>
                  <p className="font-semibold capitalize">{selectedService.priority || 'Normal'}</p>
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold mb-2 flex items-center gap-2">
                  <AlertCircle className="h-4 w-4" />
                  Keluhan / Masalah
                </p>
                <p className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-lg">
                  {selectedService.issue_description || 'Tidak ada deskripsi'}
                </p>
              </div>

              {selectedService.diagnosis && (
                <div>
                  <p className="text-sm font-semibold mb-2 flex items-center gap-2">
                    <Search className="h-4 w-4" />
                    Hasil Diagnosa
                  </p>
                  <p className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-lg">
                    {selectedService.diagnosis}
                  </p>
                </div>
              )}

              {selectedService.technician_name && (
                <div className="p-4 border rounded-lg">
                  <p className="text-sm font-semibold mb-3 flex items-center gap-2">
                    <User className="h-4 w-4" />
                    Teknisi yang Menangani
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <span>{selectedService.technician_name}</span>
                    </div>
                    {selectedService.technician_phone && (
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <a 
                          href={`tel:${selectedService.technician_phone}`}
                          className="text-blue-500 hover:underline"
                        >
                          {selectedService.technician_phone}
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                {selectedService.total_cost ? (
                  <div className="p-4 border rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">Total Biaya</p>
                    <p className="text-2xl font-bold">
                      {formatCurrency(selectedService.total_cost)}
                    </p>
                    {(selectedService.spare_parts_cost || selectedService.labor_cost) && (
                      <div className="mt-2 space-y-1 text-xs text-muted-foreground">
                        {selectedService.spare_parts_cost && (
                          <p>Sparepart: {formatCurrency(selectedService.spare_parts_cost)}</p>
                        )}
                        {selectedService.labor_cost && (
                          <p>Jasa: {formatCurrency(selectedService.labor_cost)}</p>
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="p-4 border rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">Biaya</p>
                    <p className="text-sm text-muted-foreground">Belum ditentukan</p>
                  </div>
                )}
                {selectedService.warranty_period && (
                  <div className="p-4 border rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                      <Shield className="h-3 w-3" />
                      Garansi Servis
                    </p>
                    <p className="text-2xl font-bold">
                      {selectedService.warranty_period} Hari
                    </p>
                  </div>
                )}
              </div>

              {selectedService.notes && (
                <div>
                  <p className="text-sm font-semibold mb-2 flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    Catatan Tambahan
                  </p>
                  <p className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-lg">
                    {selectedService.notes}
                  </p>
                </div>
              )}

              <Separator />
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-xs text-muted-foreground">Tanggal Masuk</p>
                  <p className="font-medium">
                    {format(new Date(selectedService.created_at), 'dd MMMM yyyy, HH:mm', { locale: id })}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Terakhir Update</p>
                  <p className="font-medium">
                    {format(new Date(selectedService.updated_at), 'dd MMMM yyyy, HH:mm', { locale: id })}
                  </p>
                </div>
                {selectedService.completed_at && (
                  <div>
                    <p className="text-xs text-muted-foreground">Tanggal Selesai</p>
                    <p className="font-medium">
                      {format(new Date(selectedService.completed_at), 'dd MMMM yyyy, HH:mm', { locale: id })}
                    </p>
                  </div>
                )}
                {selectedService.estimated_completion && (
                  <div>
                    <p className="text-xs text-muted-foreground">Estimasi Selesai</p>
                    <p className="font-medium">
                      {format(new Date(selectedService.estimated_completion), 'dd MMMM yyyy', { locale: id })}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex gap-2 pt-4">
               {selectedService.technician_phone && (
             <Button 
              className="flex-1"
              onClick={() => window.open(`https://wa.me/${formatWhatsAppNumber(selectedService.technician_phone || '')}`, '_blank')}
           >
              <MessageCircle className="h-4 w-4 mr-2" />
              Chat Teknisi
            </Button>
          )}
           <Button 
            variant="outline" 
            className="flex-1"
            onClick={() => router.push('/contact')}
          >
          <Phone className="h-4 w-4 mr-2" />
           Hubungi Support
            </Button>
            </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}