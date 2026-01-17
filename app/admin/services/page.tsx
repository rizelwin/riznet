// app/admin/services/page.tsx
'use client';

import { useEffect, useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Loader2,
  Phone,
  Laptop,
  Monitor,
  Pencil,
  Save,
  X,
  Plus,
} from 'lucide-react';
import { toast } from 'sonner';

interface Service {
  id: string;
  name: string;
  contact: string;
  device: string;
  issue: string;
  status: 'received' | 'checking' | 'repair' | 'done';
  created_at: string;
}

const STATUS_LABELS = {
  received: { label: 'Received', color: 'bg-blue-500/20 text-blue-500' },
  checking: { label: 'Diagnosing', color: 'bg-yellow-500/20 text-yellow-500' },
  repair: { label: 'Repairing', color: 'bg-orange-500/20 text-orange-500' },
  done: { label: 'Completed', color: 'bg-green-500/20 text-green-500' },
};

const getDeviceIcon = (device: string) => {
  const lower = device.toLowerCase();
  if (lower.includes('phone') || lower.includes('hp') || lower.includes('handphone')) return <Phone className="h-4 w-4" />;
  if (lower.includes('laptop') || lower.includes('notebook')) return <Laptop className="h-4 w-4" />;
  return <Monitor className="h-4 w-4" />;
};

const formatServiceId = (id: string) => {
  return id.length > 8 ? `${id.substring(0, 8)}...` : id;
};

export default function AdminServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Partial<Service>>({});

  // 🔒 Memoize fetch function to avoid unnecessary re-renders
  const fetchServices = useCallback(async () => {
    try {
      const res = await fetch('/api/services');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setServices(Array.isArray(data.services) ? data.services : []);
    } catch (error) {
      console.error('Failed to fetch services:', error);
      toast.error('Failed to load services. Please check the API.');
      setServices([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchServices();
  }, [fetchServices]);

  const startEdit = (service: Service) => {
    setEditingId(service.id);
    setForm({ ...service });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm({});
  };

  const saveEdit = async () => {
    if (!editingId) return;

    const { name, contact, device, issue, status } = form;
    if (!name?.trim() || !contact?.trim() || !device?.trim() || !issue?.trim() || !status) {
      toast.error('All fields are required.');
      return;
    }

    try {
      const res = await fetch(`/api/services/${editingId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          contact: contact.trim(),
          device: device.trim(),
          issue: issue.trim(),
          status,
        }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || 'Update failed');
      }

      setServices((prev) =>
        prev.map((s) => (s.id === editingId ? { ...s, ...form } as Service : s))
      );

      toast.success('Service updated successfully.');
      cancelEdit();
    } catch (err: any) {
      toast.error(err.message || 'Failed to update service.');
    }
  };

  const addNewCustomer = async () => {
    const { name, contact, device, issue } = form;
    if (!name?.trim() || !contact?.trim() || !device?.trim() || !issue?.trim()) {
      toast.error('Please fill in all fields.');
      return;
    }

    try {
      const payload = {
        name: name.trim(),
        contact: contact.trim(),
        device: device.trim(),
        issue: issue.trim(),
      };

      const res = await fetch('/api/services', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || 'Submission failed');
      }

      const result = await res.json();
      const newService = result.service as Service;

      setServices((prev) => [newService, ...prev]);
      setForm({});
      toast.success(`Customer added! ID: ${formatServiceId(newService.id)}`);
    } catch (err: any) {
      toast.error(err.message || 'Failed to add customer.');
    }
  };

  const updateStatus = async (id: string, status: Service['status']) => {
    try {
      const res = await fetch(`/api/services/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || 'Status update failed');
      }

      setServices((prev) =>
        prev.map((s) => (s.id === id ? { ...s, status } : s))
      );
      toast.success('Status updated successfully.');
    } catch (err: any) {
      toast.error(err.message || 'Failed to update status.');
    }
  };

  // 🛑 Cleanup on unmount (prevent state updates after unmount)
  useEffect(() => {
    return () => {
      // Optional: abort any pending requests if using AbortController
    };
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="container py-8 space-y-6">
      <header>
        <h1 className="text-2xl font-bold">Admin Services</h1>
        <p className="text-muted-foreground">
          Add new customers, edit data, and manage repair progress
        </p>
      </header>

      {/* Add New Customer Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Add New Customer
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Input
            placeholder="Customer name"
            value={form.name || ''}
            onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
          />
          <Input
            placeholder="Contact (e.g. +6282257660240)"
            value={form.contact || ''}
            onChange={(e) => setForm((prev) => ({ ...prev, contact: e.target.value }))}
          />
          <Input
            placeholder="Device (e.g. HP Xiaomi Redmi Note 12)"
            value={form.device || ''}
            onChange={(e) => setForm((prev) => ({ ...prev, device: e.target.value }))}
          />
          <Textarea
            placeholder="Issue description"
            value={form.issue || ''}
            onChange={(e) => setForm((prev) => ({ ...prev, issue: e.target.value }))}
          />
          <Button
            onClick={addNewCustomer}
            className="w-full"
            disabled={!form.name || !form.contact || !form.device || !form.issue}
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Service
          </Button>
        </CardContent>
      </Card>

      {/* Existing Services List */}
      {services.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center text-muted-foreground">
            No services found. Add a new customer above.
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {services.map((service) => {
            const isEditing = editingId === service.id;
            return (
              <Card key={service.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        {getDeviceIcon(service.device)}
                        {isEditing ? (
                          <Input
                            value={form.name || ''}
                            onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                            className="w-48"
                          />
                        ) : (
                          <span>{service.name}</span>
                        )}
                      </CardTitle>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {isEditing ? (
                          <Input
                            value={form.contact || ''}
                            onChange={(e) => setForm((prev) => ({ ...prev, contact: e.target.value }))}
                            className="w-40"
                          />
                        ) : (
                          service.contact
                        )}
                        {' • '}
                        {new Date(service.created_at).toLocaleDateString('en-US')}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        ID: {formatServiceId(service.id)}
                      </p>
                    </div>
                    <Badge className={STATUS_LABELS[service.status].color}>
                      {STATUS_LABELS[service.status].label}
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="space-y-3">
                  <div>
                    <strong>Device</strong>
                    {isEditing ? (
                      <Input
                        value={form.device || ''}
                        onChange={(e) => setForm((prev) => ({ ...prev, device: e.target.value }))}
                      />
                    ) : (
                      <p>{service.device}</p>
                    )}
                  </div>

                  <div>
                    <strong>Issue</strong>
                    {isEditing ? (
                      <Textarea
                        value={form.issue || ''}
                        onChange={(e) => setForm((prev) => ({ ...prev, issue: e.target.value }))}
                        rows={2}
                      />
                    ) : (
                      <p>{service.issue}</p>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {(['received', 'checking', 'repair', 'done'] as const).map((status) => (
                      <Button
                        key={status}
                        size="sm"
                        variant={service.status === status ? 'default' : 'outline'}
                        disabled={service.status === status}
                        onClick={() => updateStatus(service.id, status)}
                      >
                        {STATUS_LABELS[status].label}
                      </Button>
                    ))}
                  </div>

                  <div className="flex gap-2 pt-2">
                    {!isEditing ? (
                      <Button size="sm" variant="outline" onClick={() => startEdit(service)}>
                        <Pencil className="mr-1 h-4 w-4" />
                        Edit
                      </Button>
                    ) : (
                      <>
                        <Button size="sm" onClick={saveEdit}>
                          <Save className="mr-1 h-4 w-4" />
                          Save
                        </Button>
                        <Button size="sm" variant="outline" onClick={cancelEdit}>
                          <X className="mr-1 h-4 w-4" />
                          Cancel
                        </Button>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}