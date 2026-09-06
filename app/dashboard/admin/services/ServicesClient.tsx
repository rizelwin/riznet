'use client';
import './services-modal.css';

import { motion } from 'framer-motion';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useEffect, useState, useMemo, useCallback } from 'react';
import { 
  Wrench,
  Search,
  Plus,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  CheckCircle2,
  Clock,
  AlertCircle,
  XCircle,
  User,
  FileText,
  RefreshCw,
  ArrowUpDown,
  Smartphone,
  Laptop,
  Cpu,
  Monitor,
  Settings,
  Package,
  TrendingUp,
  DollarSign,
  Shield,
  Zap,
  ChevronDown,
  Save,
  UserPlus,
  Activity,
  Radio,
  Bell,
  BellRing,
  Filter
} from 'lucide-react';
import { 
  getServices,
  getServiceStats,
  getAvailableTechnicians,
  createService,
  updateService,
  updateServiceStatus,
  assignTechnician,
  deleteService,
  type Service,
  type ServiceStats,
  type ServiceTechnician
} from '@/lib/api/services';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { PageHeader } from '../../_components/layout/PageHeader';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';

const DEVICE_TYPES = [
  { value: 'smartphone', label: 'Smartphone/HP', icon: Smartphone },
  { value: 'laptop', label: 'Laptop', icon: Laptop },
  { value: 'desktop', label: 'Desktop PC', icon: Monitor },
  { value: 'tablet', label: 'Tablet', icon: Smartphone },
  { value: 'printer', label: 'Printer', icon: Settings },
  { value: 'other', label: 'Lainnya', icon: Cpu },
];

const SERVICE_STATUS = [
  { value: 'pending', label: 'Pending', color: 'bg-gray-500/10 text-gray-600', icon: Clock },
  { value: 'received', label: 'Diterima', color: 'bg-blue-500/10 text-blue-600', icon: Package },
  { value: 'diagnosing', label: 'Diagnosa', color: 'bg-purple-500/10 text-purple-600', icon: Search },
  { value: 'quotation', label: 'Penawaran', color: 'bg-yellow-500/10 text-yellow-600', icon: FileText },
  { value: 'in-progress', label: 'Diperbaiki', color: 'bg-indigo-500/10 text-indigo-600', icon: Wrench },
  { value: 'quality-check', label: 'Quality Check', color: 'bg-pink-500/10 text-pink-600', icon: Shield },
  { value: 'completed', label: 'Selesai', color: 'bg-green-500/10 text-green-600', icon: CheckCircle2 },
  { value: 'delivered', label: 'Diserahkan', color: 'bg-emerald-500/10 text-emerald-600', icon: Package },
  { value: 'cancelled', label: 'Dibatalkan', color: 'bg-red-500/10 text-red-600', icon: XCircle },
];

const PRIORITY_LEVELS = [
  { value: 'low', label: 'Low', color: 'bg-blue-500/10 text-blue-600', icon: TrendingUp },
  { value: 'normal', label: 'Normal', color: 'bg-green-500/10 text-green-600', icon: Activity },
  { value: 'high', label: 'High', color: 'bg-orange-500/10 text-orange-600', icon: AlertCircle },
  { value: 'urgent', label: 'Urgent', color: 'bg-red-500/10 text-red-600', icon: Zap },
];

const STATUS_LABELS: Record<string, string> = {
  'pending': 'Pending',
  'received': 'Diterima',
  'diagnosing': 'Diagnosa',
  'quotation': 'Penawaran',
  'in-progress': 'Diperbaiki',
  'quality-check': 'Quality Check',
  'completed': 'Selesai',
  'delivered': 'Diserahkan',
  'cancelled': 'Dibatalkan',
};

export function ServicesClient() {
  const router = useRouter();
  const { user } = useAuth();
  const supabase = useMemo(() => getSupabaseBrowserClient(), []);
  
  const [services, setServices] = useState<Service[]>([]);
  const [technicians, setTechnicians] = useState<ServiceTechnician[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [technicianFilter, setTechnicianFilter] = useState<string>('all');
  const [dateFrom, setDateFrom] = useState<string>('');
  const [dateTo, setDateTo] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('created_at');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  
  const [realtimeStatus, setRealtimeStatus] = useState<'connected' | 'connecting' | 'disconnected'>('connecting');
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  
  const [stats, setStats] = useState<ServiceStats>({
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0,
    cancelled: 0,
    delivered: 0,
    totalRevenue: 0,
    avgCompletionTime: 0,
  });

  const [formData, setFormData] = useState<Partial<Service>>({
    device_type: 'smartphone',
    priority: 'normal',
    status: 'pending',
  });

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      
      const [servicesData, statsData, techniciansData] = await Promise.all([
        getServices(),
        getServiceStats(),
        getAvailableTechnicians(),
      ]);

      setServices(servicesData);
      setStats(statsData);
      setTechnicians(techniciansData);
      setLastUpdate(new Date());
    } catch (error) {
      console.error('[ServicesClient] Failed to load data:', error);
      toast.error('Gagal memuat data servis');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  useEffect(() => {
    setRealtimeStatus('connecting');

    const channel = supabase
      .channel('services-admin-realtime')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'services' },
        (payload) => {
          const newService = payload.new as any;
          loadData();
          
          if (notificationsEnabled) {
            toast.success('Servis baru ditambahkan', {
              description: `Tracking: ${newService.tracking_number} - ${newService.device_brand} ${newService.device_model}`,
              duration: 5000,
              icon: <BellRing className="h-4 w-4 text-[#00d4aa]" />,
            });

            if ('Notification' in window && Notification.permission === 'granted') {
              new Notification('Servis Baru', {
                body: `${newService.tracking_number}: ${newService.device_brand} ${newService.device_model}`,
                icon: '/icon-512x512.webp',
                tag: newService.id,
              });
            }
          }
        }
      )
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'services' },
        (payload) => {
          const updatedService = payload.new as any;
          const oldService = payload.old as any;
          
          loadData();

          if (selectedService && selectedService.id === updatedService.id) {
            const refreshed = services.find(s => s.id === updatedService.id);
            if (refreshed) {
              setSelectedService({ ...refreshed, ...updatedService });
            }
          }

          if (
            notificationsEnabled &&
            oldService &&
            updatedService &&
            oldService.status !== updatedService.status
          ) {
            const newStatusLabel = STATUS_LABELS[updatedService.status] || updatedService.status;
            const oldStatusLabel = STATUS_LABELS[oldService.status] || oldService.status;

            toast.info('Status servis diperbarui', {
              description: `${updatedService.tracking_number}: ${oldStatusLabel} → ${newStatusLabel}`,
              duration: 5000,
              icon: <Bell className="h-4 w-4 text-blue-500" />,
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
        { event: 'DELETE', schema: 'public', table: 'services' },
        (payload) => {
          const deletedService = payload.old as any;
          loadData();
          
          if (notificationsEnabled) {
            toast.warning('Servis dihapus', {
              description: `Tracking: ${deletedService.tracking_number}`,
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
  }, [supabase, loadData, selectedService, services, notificationsEnabled]);

  useEffect(() => {
    if (!selectedService) return;

    const interval = setInterval(async () => {
      const { data } = await supabase
        .from('services')
        .select(`
          *,
          customers:customer_id (
            id,
            full_name,
            email,
            phone,
            address
          ),
          technicians:technician_id (
            id,
            full_name,
            email,
            phone,
            specialization
          )
        `)
        .eq('id', selectedService.id)
        .maybeSingle();

      if (data) {
        setSelectedService({
          ...data,
          customer_name: data.customers?.full_name,
          customer_email: data.customers?.email,
          customer_phone: data.customers?.phone,
          customer_address: data.customers?.address,
          technician_name: data.technicians?.full_name,
          technician_phone: data.technicians?.phone,
        } as any);
      }
    }, 15000);

    return () => clearInterval(interval);
  }, [selectedService, supabase]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
    toast.success('Data berhasil diperbarui');
  };

  const handleEnableNotifications = async () => {
    if (!('Notification' in window)) {
      toast.error('Browser tidak mendukung notifikasi');
      return;
    }

    if (Notification.permission === 'granted') {
      setNotificationsEnabled(!notificationsEnabled);
      toast.success(notificationsEnabled ? 'Notifikasi dinonaktifkan' : 'Notifikasi diaktifkan');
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
        body: 'Anda akan menerima update servis secara real-time',
        icon: '/icon-512x512.webp',
      });
    } else {
      setNotificationsEnabled(false);
      toast.error('Izin notifikasi ditolak');
    }
  };

  const handleAddService = async () => {
  if (!formData.device_brand || !formData.device_model || !formData.issue_description) {
    toast.error('Mohon lengkapi informasi perangkat dan keluhan');
    return;
  }

  if (!formData.customer_name || !formData.customer_phone) {
    toast.error('Mohon lengkapi informasi customer');
    return;
  }

  try {
    setSubmitting(true);
    
    const newService = await createService({
      device_type: formData.device_type || 'smartphone',
      device_brand: formData.device_brand,
      device_model: formData.device_model,
      device_serial: formData.device_serial,
      issue_description: formData.issue_description,
      priority: formData.priority || 'normal',
      customer_name: formData.customer_name,
      customer_phone: formData.customer_phone,
      customer_email: formData.customer_email,
      customer_address: formData.customer_address,
    });

    toast.success('Service berhasil ditambahkan', {
      description: `Tracking Number: ${newService.tracking_number}`,
      duration: 8000,
    });
    
    setShowAddModal(false);
    setFormData({
      device_type: 'smartphone',
      priority: 'normal',
      status: 'pending',
    });
    await loadData();
  } catch (error) {
    console.error('[ServicesClient] Failed to add service:', error);
    toast.error('Gagal menambahkan service');
  } finally {
    setSubmitting(false);
  }
};

  const handleUpdateService = async () => {
    if (!selectedService) return;

    try {
      setSubmitting(true);
      
      await updateService(selectedService.id, {
        device_type: formData.device_type,
        priority: formData.priority,
        status: formData.status,
        diagnosis: formData.diagnosis,
        spare_parts_cost: formData.spare_parts_cost,
        labor_cost: formData.labor_cost,
        total_cost: formData.total_cost,
        notes: formData.notes,
      });

      toast.success('Service berhasil diupdate');
      setShowEditModal(false);
      setSelectedService(null);
      await loadData();
    } catch (error) {
      console.error('[ServicesClient] Failed to update service:', error);
      toast.error('Gagal mengupdate service');
    } finally {
      setSubmitting(false);
    }
  };
const getDeviceCode = (deviceType: string): string => {
  const codes: Record<string, string> = {
    'smartphone': '11',
    'laptop': '12',
    'desktop': '13',
    'tablet': '14',
    'printer': '15',
    'other': '19',
  };
  return codes[deviceType.toLowerCase()] || '19';
};
  const handleDeleteService = async () => {
    if (!selectedService) return;

    try {
      setDeletingId(selectedService.id);
      await deleteService(selectedService.id);

      toast.success('Service berhasil dihapus');
      setShowDeleteDialog(false);
      setSelectedService(null);
      await loadData();
    } catch (error) {
      console.error('[ServicesClient] Failed to delete service:', error);
      toast.error('Gagal menghapus service');
    } finally {
      setDeletingId(null);
    }
  };

  const handleStatusChange = async (serviceId: string, newStatus: string) => {
    try {
      await updateServiceStatus(serviceId, newStatus);
      toast.success(`Status berhasil diubah menjadi ${newStatus}`);
      await loadData();
    } catch (error) {
      console.error('[ServicesClient] Failed to update status:', error);
      toast.error('Gagal mengubah status');
    }
  };

  const handleAssignTechnician = async (serviceId: string, technicianId: string) => {
    try {
      const technician = technicians.find(t => t.id === technicianId);
      await assignTechnician(serviceId, technicianId);
      toast.success(`Teknisi ${technician?.full_name} berhasil ditugaskan`);
      await loadData();
    } catch (error) {
      console.error('[ServicesClient] Failed to assign technician:', error);
      toast.error('Gagal menugaskan teknisi');
    }
  };

  const filteredServices = useMemo(() => {
    return services.filter(service => {
      const matchesSearch = 
        service.tracking_number?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.customer_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.device_brand?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.device_model?.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus = statusFilter === 'all' || service.status === statusFilter;
      const matchesPriority = priorityFilter === 'all' || service.priority === priorityFilter;
      const matchesTechnician = technicianFilter === 'all' || service.technician_id === technicianFilter;

      let matchesDate = true;
      if (dateFrom) {
        matchesDate = matchesDate && new Date(service.created_at) >= new Date(dateFrom);
      }
      if (dateTo) {
        matchesDate = matchesDate && new Date(service.created_at) <= new Date(dateTo);
      }

      return matchesSearch && matchesStatus && matchesPriority && matchesTechnician && matchesDate;
    }).sort((a, b) => {
      const aVal = a[sortBy as keyof Service] ?? '';
      const bVal = b[sortBy as keyof Service] ?? '';
      if (sortOrder === 'asc') {
        return aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
      } else {
        return aVal > bVal ? -1 : aVal < bVal ? 1 : 0;
      }
    });
  }, [services, searchQuery, statusFilter, priorityFilter, technicianFilter, dateFrom, dateTo, sortBy, sortOrder]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getDeviceIcon = (type: string) => {
    const device = DEVICE_TYPES.find(d => d.value === type);
    return device ? device.icon : Cpu;
  };

  const getStatusConfig = (status: string) => {
    return SERVICE_STATUS.find(s => s.value === status) || SERVICE_STATUS[0];
  };

  const getPriorityConfig = (priority: string) => {
    return PRIORITY_LEVELS.find(p => p.value === priority) || PRIORITY_LEVELS[1];
  };

  const openEditModal = (service: Service) => {
    setSelectedService(service);
    setFormData(service);
    setShowEditModal(true);
  };

  const openDetailModal = (service: Service) => {
    setSelectedService(service);
    setShowDetailModal(true);
  };

  const openDeleteDialog = (service: Service) => {
    setSelectedService(service);
    setShowDeleteDialog(true);
  };

  if (loading && services.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <Skeleton className="h-12 w-64 mb-8" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
          {[1, 2, 3, 4].map(i => (
            <Skeleton key={i} className="h-32 w-full" />
          ))}
        </div>
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <PageHeader
          title="Manajemen Servis"
          description="Kelola permintaan servis, tugaskan teknisi, dan pantau progress"
          icon={<Wrench className="h-6 w-6 text-orange-500" />}
          badge={`${stats.total} servis`}
          badgeVariant="default"
        />

        <div className="flex items-center gap-2 flex-wrap">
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

          <Button onClick={handleRefresh} variant="outline" size="sm" disabled={refreshing}>
            <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button onClick={() => setShowAddModal(true)} size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Tambah Servis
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
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Servis</p>
                  <p className="text-2xl font-bold">{stats.total}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {stats.pending} pending
                  </p>
                </div>
                <Package className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Sedang Dikerjakan</p>
                  <p className="text-2xl font-bold text-indigo-600">{stats.inProgress}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Active servis
                  </p>
                </div>
                <Wrench className="h-8 w-8 text-indigo-500" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Selesai</p>
                  <p className="text-2xl font-bold text-green-600">{stats.completed}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Rata-rata {stats.avgCompletionTime} hari
                  </p>
                </div>
                <CheckCircle2 className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Pendapatan</p>
                  <p className="text-2xl font-bold text-emerald-600">{formatCurrency(stats.totalRevenue)}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Dari servis selesai
                  </p>
                </div>
                <DollarSign className="h-8 w-8 text-emerald-500" />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="lg:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Cari tracking number, customer, atau perangkat..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Status</SelectItem>
                {SERVICE_STATUS.map(status => (
                  <SelectItem key={status.value} value={status.value}>
                    {status.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter Prioritas" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Prioritas</SelectItem>
                {PRIORITY_LEVELS.map(priority => (
                  <SelectItem key={priority.value} value={priority.value}>
                    {priority.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={technicianFilter} onValueChange={setTechnicianFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter Teknisi" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Teknisi</SelectItem>
                {technicians.map(tech => (
                  <SelectItem key={tech.id} value={tech.id}>
                    {tech.full_name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div>
              <Label className="text-xs text-muted-foreground">Dari Tanggal</Label>
              <Input
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">Sampai Tanggal</Label>
              <Input
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="mt-1"
              />
            </div>
            <div className="flex items-end">
              <Button 
                variant="outline" 
                onClick={() => {
                  setSearchQuery('');
                  setStatusFilter('all');
                  setPriorityFilter('all');
                  setTechnicianFilter('all');
                  setDateFrom('');
                  setDateTo('');
                }}
                className="w-full"
              >
                Reset Filter
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Daftar Servis</CardTitle>
              <CardDescription>
                Menampilkan {filteredServices.length} dari {services.length} servis
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Urutkan" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="created_at">Tanggal Dibuat</SelectItem>
                  <SelectItem value="updated_at">Terakhir Update</SelectItem>
                  <SelectItem value="priority">Prioritas</SelectItem>
                  <SelectItem value="total_cost">Biaya</SelectItem>
                </SelectContent>
              </Select>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              >
                <ArrowUpDown className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {filteredServices.length === 0 ? (
            <div className="text-center py-12">
              <Wrench className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">Tidak ada servis ditemukan</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredServices.map((service, i) => {
                const DeviceIcon = getDeviceIcon(service.device_type);
                const statusConfig = getStatusConfig(service.status);
                const priorityConfig = getPriorityConfig(service.priority);
                const StatusIcon = statusConfig.icon;
                const PriorityIcon = priorityConfig.icon;

                return (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.03 }}
                    className="border rounded-lg p-4 hover:bg-accent/50 transition-colors"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center flex-shrink-0">
                          <DeviceIcon className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap mb-1">
                            <span className="font-mono text-sm font-bold">#{service.tracking_number}</span>
                            <Badge className={statusConfig.color}>
                              <StatusIcon className="h-3 w-3 mr-1" />
                              {statusConfig.label}
                            </Badge>
                            <Badge variant="outline" className={priorityConfig.color}>
                              <PriorityIcon className="h-3 w-3 mr-1" />
                              {priorityConfig.label}
                            </Badge>
                          </div>
                          <h3 className="font-semibold text-lg">
                            {service.device_brand} {service.device_model}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {service.customer_name} • {service.device_type}
                          </p>
                          {service.technician_name && (
                            <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                              <User className="h-3 w-3" />
                              {service.technician_name}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-4 flex-shrink-0">
                        <div className="text-right hidden lg:block">
                          {service.total_cost ? (
                            <p className="font-bold">{formatCurrency(service.total_cost)}</p>
                          ) : (
                            <p className="text-sm text-muted-foreground">Belum ada biaya</p>
                          )}
                          <p className="text-xs text-muted-foreground">
                            {format(new Date(service.created_at), 'dd MMM yyyy', { locale: id })}
                          </p>
                        </div>
                        
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-56">
                            <DropdownMenuItem onClick={() => openDetailModal(service)}>
                              <Eye className="h-4 w-4 mr-2" />
                              Lihat Detail
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => openEditModal(service)}>
                              <Edit className="h-4 w-4 mr-2" />
                              Edit Servis
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenu>
                              <DropdownMenuTrigger className="w-full flex items-center justify-between p-2 text-sm cursor-pointer hover:bg-accent rounded-sm">
                                <span className="flex items-center">
                                  <UserPlus className="h-4 w-4 mr-2" />
                                  Tugaskan Teknisi
                                </span>
                                <ChevronDown className="h-4 w-4" />
                              </DropdownMenuTrigger>
                              <DropdownMenuContent>
                                {technicians.length === 0 ? (
                                  <DropdownMenuItem disabled>Tidak ada teknisi tersedia</DropdownMenuItem>
                                ) : (
                                  technicians.map(tech => (
                                    <DropdownMenuItem
                                      key={tech.id}
                                      onClick={() => handleAssignTechnician(service.id, tech.id)}
                                    >
                                      {tech.full_name}
                                    </DropdownMenuItem>
                                  ))
                                )}
                              </DropdownMenuContent>
                            </DropdownMenu>
                            <DropdownMenu>
                              <DropdownMenuTrigger className="w-full flex items-center justify-between p-2 text-sm cursor-pointer hover:bg-accent rounded-sm">
                                <span className="flex items-center">
                                  <Settings className="h-4 w-4 mr-2" />
                                  Ubah Status
                                </span>
                                <ChevronDown className="h-4 w-4" />
                              </DropdownMenuTrigger>
                              <DropdownMenuContent>
                                {SERVICE_STATUS.map(status => (
                                  <DropdownMenuItem
                                    key={status.value}
                                    onClick={() => handleStatusChange(service.id, status.value)}
                                  >
                                    <status.icon className="h-4 w-4 mr-2" />
                                    {status.label}
                                  </DropdownMenuItem>
                                ))}
                              </DropdownMenuContent>
                            </DropdownMenu>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem 
                              onClick={() => openDeleteDialog(service)}
                              className="text-red-600 focus:text-red-600"
                            >
                              <Trash2 className="h-4 w-4 mr-2" />
                              Hapus Servis
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={showAddModal} onOpenChange={setShowAddModal}>
  <DialogContent 
    className="max-w-3xl max-h-[90vh] overflow-y-auto"
    style={{
      background: '#ffffff',
      border: '2px solid #3b82f6',
      boxShadow: '0 25px 80px rgba(59, 130, 246, 0.5)',
    }}
  >
    <DialogHeader>
      <DialogTitle>Tambah Servis Baru</DialogTitle>
      <DialogDescription>
        Masukkan informasi perangkat dan keluhan customer. Tracking number akan di-generate otomatis.
      </DialogDescription>
    </DialogHeader>
    
    <div className="space-y-4 py-4">
      <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
        <div className="flex items-start gap-3">
          <FileText className="h-5 w-5 text-blue-500 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-semibold text-blue-600">Auto-Generate Tracking Number</p>
            <p className="text-xs text-blue-500 mt-1">
              Format: <code className="bg-blue-500/20 px-1.5 py-0.5 rounded">ip{getDeviceCode(formData.device_type || 'smartphone')}{(formData.device_brand || 'brand').toLowerCase().replace(/[^a-z0-9]/g, '')}01</code>
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Contoh: <code className="bg-muted px-1.5 py-0.5 rounded">ip11samsung01</code>, <code className="bg-muted px-1.5 py-0.5 rounded">ip12asus02</code>
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="device_type">Tipe Perangkat</Label>
          <Select
            value={formData.device_type}
            onValueChange={(value) => setFormData({ ...formData, device_type: value })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {DEVICE_TYPES.map(type => (
                <SelectItem key={type.value} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="priority">Prioritas</Label>
          <Select
            value={formData.priority}
            onValueChange={(value: any) => setFormData({ ...formData, priority: value })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {PRIORITY_LEVELS.map(p => (
                <SelectItem key={p.value} value={p.value}>
                  {p.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="device_brand">Merek</Label>
          <Input
            id="device_brand"
            value={formData.device_brand || ''}
            onChange={(e) => setFormData({ ...formData, device_brand: e.target.value })}
            placeholder="Contoh: Samsung, Apple, Asus"
          />
        </div>
        <div>
          <Label htmlFor="device_model">Model</Label>
          <Input
            id="device_model"
            value={formData.device_model || ''}
            onChange={(e) => setFormData({ ...formData, device_model: e.target.value })}
            placeholder="Contoh: Galaxy S21, iPhone 12"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="device_serial">Nomor Seri (Opsional)</Label>
        <Input
          id="device_serial"
          value={formData.device_serial || ''}
          onChange={(e) => setFormData({ ...formData, device_serial: e.target.value })}
          placeholder="IMEI / Serial Number"
        />
      </div>

      <div>
        <Label htmlFor="issue_description">Keluhan / Masalah</Label>
        <Textarea
          id="issue_description"
          value={formData.issue_description || ''}
          onChange={(e) => setFormData({ ...formData, issue_description: e.target.value })}
          placeholder="Deskripsikan masalah yang dialami perangkat..."
          rows={4}
          className="mt-1"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="customer_name">Nama Customer</Label>
          <Input
            id="customer_name"
            value={formData.customer_name || ''}
            onChange={(e) => setFormData({ ...formData, customer_name: e.target.value })}
            placeholder="Nama lengkap customer"
          />
        </div>
        <div>
          <Label htmlFor="customer_phone">Nomor Telepon</Label>
          <Input
            id="customer_phone"
            value={formData.customer_phone || ''}
            onChange={(e) => setFormData({ ...formData, customer_phone: e.target.value })}
            placeholder="08123456789"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="customer_email">Email (Opsional)</Label>
        <Input
          id="customer_email"
          type="email"
          value={formData.customer_email || ''}
          onChange={(e) => setFormData({ ...formData, customer_email: e.target.value })}
          placeholder="customer@email.com"
        />
      </div>

      <div>
        <Label htmlFor="customer_address">Alamat</Label>
        <Textarea
          id="customer_address"
          value={formData.customer_address || ''}
          onChange={(e) => setFormData({ ...formData, customer_address: e.target.value })}
          placeholder="Alamat lengkap customer"
          rows={2}
          className="mt-1"
        />
      </div>
    </div>

    <DialogFooter>
      <Button variant="outline" onClick={() => setShowAddModal(false)} disabled={submitting}>
        Batal
      </Button>
      <Button onClick={handleAddService} disabled={submitting}>
        {submitting ? (
          <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
        ) : (
          <Save className="h-4 w-4 mr-2" />
        )}
        Simpan Servis
      </Button>
    </DialogFooter>
  </DialogContent>
</Dialog>

      <Dialog open={showEditModal} onOpenChange={setShowEditModal}>
  <DialogContent 
    className="max-w-3xl max-h-[90vh] overflow-y-auto"
    style={{
      background: '#ffffff',
      border: '2px solid #3b82f6',
      boxShadow: '0 25px 80px rgba(59, 130, 246, 0.5)',
    }}
  >
          <DialogHeader>
            <DialogTitle>Edit Servis</DialogTitle>
            <DialogDescription>
              Update informasi servis #{selectedService?.tracking_number}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Tipe Perangkat</Label>
                <Select
                  value={formData.device_type}
                  onValueChange={(value) => setFormData({ ...formData, device_type: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {DEVICE_TYPES.map(type => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Prioritas</Label>
                <Select
                  value={formData.priority}
                  onValueChange={(value: any) => setFormData({ ...formData, priority: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {PRIORITY_LEVELS.map(p => (
                      <SelectItem key={p.value} value={p.value}>
                        {p.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Merek</Label>
                <Input
                  value={formData.device_brand || ''}
                  onChange={(e) => setFormData({ ...formData, device_brand: e.target.value })}
                />
              </div>
              <div>
                <Label>Model</Label>
                <Input
                  value={formData.device_model || ''}
                  onChange={(e) => setFormData({ ...formData, device_model: e.target.value })}
                />
              </div>
            </div>

            <div>
              <Label>Keluhan / Masalah</Label>
              <Textarea
                value={formData.issue_description || ''}
                onChange={(e) => setFormData({ ...formData, issue_description: e.target.value })}
                rows={3}
              />
            </div>

            <div>
              <Label>Diagnosa Teknisi</Label>
              <Textarea
                value={formData.diagnosis || ''}
                onChange={(e) => setFormData({ ...formData, diagnosis: e.target.value })}
                placeholder="Hasil diagnosa setelah pengecekan..."
                rows={3}
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label>Biaya Sparepart</Label>
                <Input
                  type="number"
                  value={formData.spare_parts_cost || ''}
                  onChange={(e) => {
                    const spare = parseInt(e.target.value) || 0;
                    const labor = formData.labor_cost || 0;
                    setFormData({ 
                      ...formData, 
                      spare_parts_cost: spare,
                      total_cost: spare + labor
                    });
                  }}
                />
              </div>
              <div>
                <Label>Biaya Jasa</Label>
                <Input
                  type="number"
                  value={formData.labor_cost || ''}
                  onChange={(e) => {
                    const labor = parseInt(e.target.value) || 0;
                    const spare = formData.spare_parts_cost || 0;
                    setFormData({ 
                      ...formData, 
                      labor_cost: labor,
                      total_cost: spare + labor
                    });
                  }}
                />
              </div>
              <div>
                <Label>Total Biaya</Label>
                <Input
                  type="number"
                  value={formData.total_cost || ''}
                  onChange={(e) => setFormData({ ...formData, total_cost: parseInt(e.target.value) || 0 })}
                  className="bg-muted font-bold"
                />
              </div>
            </div>

            <div>
              <Label>Catatan Tambahan</Label>
              <Textarea
                value={formData.notes || ''}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                rows={2}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEditModal(false)} disabled={submitting}>
              Batal
            </Button>
            <Button onClick={handleUpdateService} disabled={submitting}>
              {submitting ? (
                <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <Save className="h-4 w-4 mr-2" />
              )}
              Update Servis
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showDetailModal} onOpenChange={setShowDetailModal}>
  <DialogContent 
    className="max-w-4xl max-h-[90vh] overflow-y-auto"
    style={{
      background: '#ffffff',
      border: '2px solid #3b82f6',
      boxShadow: '0 25px 80px rgba(59, 130, 246, 0.5)',
    }}
  >
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Wrench className="h-5 w-5" />
              Detail Servis #{selectedService?.tracking_number}
            </DialogTitle>
          </DialogHeader>
          
          {selectedService && (
            <div className="space-y-6">
              <Tabs defaultValue="info">
                <TabsList>
                  <TabsTrigger value="info">Informasi</TabsTrigger>
                  <TabsTrigger value="customer">Customer</TabsTrigger>
                  <TabsTrigger value="technical">Teknis</TabsTrigger>
                </TabsList>
                
                <TabsContent value="info" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 border rounded-lg">
                      <p className="text-xs text-muted-foreground">Status</p>
                      {(() => {
                        const config = getStatusConfig(selectedService.status);
                        const Icon = config.icon;
                        return (
                          <Badge className={`${config.color} mt-1`}>
                            <Icon className="h-3 w-3 mr-1" />
                            {config.label}
                          </Badge>
                        );
                      })()}
                    </div>
                    <div className="p-4 border rounded-lg">
                      <p className="text-xs text-muted-foreground">Prioritas</p>
                      {(() => {
                        const config = getPriorityConfig(selectedService.priority);
                        const Icon = config.icon;
                        return (
                          <Badge variant="outline" className={`${config.color} mt-1`}>
                            <Icon className="h-3 w-3 mr-1" />
                            {config.label}
                          </Badge>
                        );
                      })()}
                    </div>
                    <div className="p-4 border rounded-lg">
                      <p className="text-xs text-muted-foreground">Tanggal Masuk</p>
                      <p className="font-medium">
                        {format(new Date(selectedService.created_at), 'dd MMMM yyyy, HH:mm', { locale: id })}
                      </p>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <p className="text-xs text-muted-foreground">Terakhir Update</p>
                      <p className="font-medium">
                        {format(new Date(selectedService.updated_at), 'dd MMMM yyyy, HH:mm', { locale: id })}
                      </p>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="customer" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-muted-foreground">Nama</p>
                      <p className="font-medium">{selectedService.customer_name || '-'}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Telepon</p>
                      <p className="font-medium">{selectedService.customer_phone || '-'}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Email</p>
                      <p className="font-medium">{selectedService.customer_email || '-'}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Alamat</p>
                      <p className="font-medium">{selectedService.customer_address || '-'}</p>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="technical" className="space-y-4">
                  <div>
                    <p className="text-sm font-semibold mb-2">Keluhan</p>
                    <p className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-lg">
                      {selectedService.issue_description}
                    </p>
                  </div>
                  
                  {selectedService.diagnosis && (
                    <div>
                      <p className="text-sm font-semibold mb-2">Diagnosa</p>
                      <p className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-lg">
                        {selectedService.diagnosis}
                      </p>
                    </div>
                  )}

                  {selectedService.total_cost ? (
                    <div className="grid grid-cols-3 gap-4">
                      <div className="p-4 border rounded-lg">
                        <p className="text-xs text-muted-foreground">Sparepart</p>
                        <p className="font-bold">{formatCurrency(selectedService.spare_parts_cost || 0)}</p>
                      </div>
                      <div className="p-4 border rounded-lg">
                        <p className="text-xs text-muted-foreground">Jasa</p>
                        <p className="font-bold">{formatCurrency(selectedService.labor_cost || 0)}</p>
                      </div>
                      <div className="p-4 border rounded-lg bg-emerald-50 dark:bg-emerald-950/20">
                        <p className="text-xs text-muted-foreground">Total</p>
                        <p className="font-bold text-emerald-600">{formatCurrency(selectedService.total_cost)}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 border rounded-lg bg-muted/50 text-center">
                      <p className="text-sm text-muted-foreground">Biaya belum ditentukan</p>
                    </div>
                  )}

                  {selectedService.warranty_period && (
                    <div className="flex items-center gap-2 text-sm">
                      <Shield className="h-4 w-4 text-green-500" />
                      <span>Garansi {selectedService.warranty_period} hari</span>
                    </div>
                  )}
                </TabsContent>
              </Tabs>
            </div>
          )}
        </DialogContent>
      </Dialog>

     <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
  <AlertDialogContent
    style={{
      background: '#ffffff',
      border: '2px solid #ef4444',
      boxShadow: '0 25px 80px rgba(239, 68, 68, 0.4)',
    }}
  >
          <AlertDialogHeader>
            <AlertDialogTitle>Hapus Servis?</AlertDialogTitle>
            <AlertDialogDescription>
              Apakah Anda yakin ingin menghapus servis #{selectedService?.tracking_number}? 
              Tindakan ini tidak dapat dibatalkan dan akan menghapus data secara permanen.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setSelectedService(null)} disabled={!!deletingId}>
              Batal
            </AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDeleteService}
              disabled={!!deletingId}
              className="bg-red-600 hover:bg-red-700"
            >
              {deletingId === selectedService?.id ? (
                <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <Trash2 className="h-4 w-4 mr-2" />
              )}
              Hapus
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}