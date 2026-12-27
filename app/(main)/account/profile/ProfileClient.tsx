'use client';

import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Camera, 
  Loader2, 
  Check, 
  Trash2, 
  RefreshCw, 
  Shield, 
  Globe, 
  Upload, 
  X,
  AlertCircle,
  CheckCircle2,
  Sparkles,
  Image as ImageIcon,
  ZoomIn,
  Download,
  Edit3,
  Save,
  Undo2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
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
import { useAuth } from '@/hooks/useAuth';
import { 
  getProfile, 
  updateProfile, 
  uploadAvatar, 
  deleteAvatar,
  syncProviderAvatar,
} from '@/lib/api/settings';
import AccountLayout from '@/components/account/AccountLayout';

const MAX_AVATAR_SIZE = 2 * 1024 * 1024;
const MAX_BIO_LENGTH = 160;
const MAX_NAME_LENGTH = 100;
const MAX_WEBSITE_LENGTH = 200;

const PROVIDER_INFO: Record<string, { 
  name: string; 
  color: string; 
  bgColor: string;
  icon: any;
  description: string;
}> = {
  google: { 
    name: 'Google', 
    color: 'text-red-500',
    bgColor: 'bg-red-500/10 border-red-500/20',
    icon: Globe,
    description: 'Login dengan akun Google',
  },
  facebook: { 
    name: 'Facebook', 
    color: 'text-blue-500',
    bgColor: 'bg-blue-500/10 border-blue-500/20',
    icon: Globe,
    description: 'Login dengan akun Facebook',
  },
  github: { 
    name: 'GitHub', 
    color: 'text-gray-500',
    bgColor: 'bg-gray-500/10 border-gray-500/20',
    icon: Globe,
    description: 'Login dengan akun GitHub',
  },
  email: { 
    name: 'Email', 
    color: 'text-green-500',
    bgColor: 'bg-green-500/10 border-green-500/20',
    icon: Shield,
    description: 'Login dengan email',
  },
};

interface ProfileFormData {
  full_name: string;
  phone: string;
  bio: string;
  website: string;
  location: string;
}

interface FormErrors {
  full_name?: string;
  phone?: string;
  website?: string;
}

export default function ProfileClient() {
  const { user, profile, refreshProfile, syncAvatarFromProvider: syncFromHook } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dropZoneRef = useRef<HTMLDivElement>(null);

  const [loading, setLoading] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [syncingAvatar, setSyncingAvatar] = useState(false);
  const [deletingAvatar, setDeletingAvatar] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  
  const [formData, setFormData] = useState<ProfileFormData>({
    full_name: '',
    phone: '',
    bio: '',
    website: '',
    location: '',
  });
  
  const [originalData, setOriginalData] = useState<ProfileFormData>({
    full_name: '',
    phone: '',
    bio: '',
    website: '',
    location: '',
  });
  
  const [errors, setErrors] = useState<FormErrors>({});
  const [avatarUrl, setAvatarUrl] = useState('');
  const [providerAvatarUrl, setProviderAvatarUrl] = useState<string | null>(null);
  const [authProvider, setAuthProvider] = useState<string | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [hasCustomAvatar, setHasCustomAvatar] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  const currentEmail = user?.email || '';

  const providerBadge = useMemo(() => {
    return authProvider ? PROVIDER_INFO[authProvider] : null;
  }, [authProvider]);

  const profileCompletion = useMemo(() => {
    const fields = [
      formData.full_name,
      formData.phone,
      formData.location,
      formData.bio,
      avatarUrl,
    ];
    const filled = fields.filter(f => f && f.trim().length > 0).length;
    return Math.round((filled / fields.length) * 100);
  }, [formData, avatarUrl]);

  useEffect(() => {
    if (user) {
      loadProfile();
    }
  }, [user]);

  useEffect(() => {
    const hasChanges = JSON.stringify(formData) !== JSON.stringify(originalData);
    setHasUnsavedChanges(hasChanges);
  }, [formData, originalData]);

  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (hasUnsavedChanges) {
        e.preventDefault();
        e.returnValue = '';
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [hasUnsavedChanges]);

  const loadProfile = async () => {
    try {
      const data = await getProfile();
      const profileData = {
        full_name: data.full_name || '',
        phone: data.phone || '',
        bio: data.bio || '',
        website: data.website || '',
        location: data.location || '',
      };
      
      setFormData(profileData);
      setOriginalData(profileData);
      setAvatarUrl(data.avatar_url || '');
      setProviderAvatarUrl(data.provider_avatar_url || null);
      setAuthProvider(data.auth_provider || null);
      setHasCustomAvatar(
        !!data.avatar_url && 
        data.avatar_url !== data.provider_avatar_url &&
        data.avatar_url.includes('/user-data/')
      );
      setLastSaved(new Date(data.updated_at || Date.now()));
    } catch (error) {
      console.error('Failed to load profile:', error);
      toast.error('Gagal memuat profile', {
        description: 'Silakan refresh halaman',
      });
    }
  };

  const validateForm = useCallback((): boolean => {
    const newErrors: FormErrors = {};

    if (formData.full_name && formData.full_name.length > MAX_NAME_LENGTH) {
      newErrors.full_name = `Nama maksimal ${MAX_NAME_LENGTH} karakter`;
    }

    if (formData.phone && !/^\+?[1-9]\d{1,14}$/.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Format nomor telepon tidak valid';
    }

    if (formData.website) {
      try {
        new URL(formData.website);
      } catch {
        newErrors.website = 'URL website tidak valid';
      }
    }

    if (formData.website && formData.website.length > MAX_WEBSITE_LENGTH) {
      newErrors.website = `URL maksimal ${MAX_WEBSITE_LENGTH} karakter`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  const compressImage = useCallback(async (file: File): Promise<Blob> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const MAX_SIZE = 800;
          
          let width = img.width;
          let height = img.height;
          
          if (width > height) {
            if (width > MAX_SIZE) {
              height = height * (MAX_SIZE / width);
              width = MAX_SIZE;
            }
          } else {
            if (height > MAX_SIZE) {
              width = width * (MAX_SIZE / height);
              height = MAX_SIZE;
            }
          }
          
          canvas.width = width;
          canvas.height = height;
          
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            reject(new Error('Canvas context not available'));
            return;
          }
          
          ctx.drawImage(img, 0, 0, width, height);
          
          canvas.toBlob(
            (blob) => {
              if (blob) {
                resolve(blob);
              } else {
                reject(new Error('Image compression failed'));
              }
            },
            'image/webp',
            0.85
          );
        };
        img.onerror = reject;
        img.src = e.target?.result as string;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }, []);

  const handleAvatarSelect = useCallback(async (file: File) => {
    if (file.size > MAX_AVATAR_SIZE) {
      toast.error('File terlalu besar', { 
        description: 'Maksimal 2MB',
      });
      return;
    }

    if (!file.type.startsWith('image/')) {
      toast.error('File tidak valid', { 
        description: 'Hanya menerima file gambar',
      });
      return;
    }

    try {
      setUploadProgress(10);
      
      const compressedBlob = await compressImage(file);
      setUploadProgress(50);
      
      const compressedFile = new File(
        [compressedBlob], 
        file.name.replace(/\.[^/.]+$/, '.webp'),
        { type: 'image/webp' }
      );
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string);
        setUploadProgress(100);
        
        setTimeout(() => setUploadProgress(0), 1000);
      };
      reader.readAsDataURL(compressedFile);
      
      toast.success('Gambar dikompresi', {
        description: `Ukuran: ${(compressedFile.size / 1024).toFixed(1)} KB`,
      });
    } catch (error) {
      console.error('Compression error:', error);
      const reader = new FileReader();
      reader.onloadend = () => setAvatarPreview(reader.result as string);
      reader.readAsDataURL(file);
      setUploadProgress(0);
    }
  }, [compressImage]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleAvatarSelect(file);
    }
  }, [handleAvatarSelect]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleAvatarSelect(file);
    }
  }, [handleAvatarSelect]);

  const handleAvatarUpload = async () => {
    const file = fileInputRef.current?.files?.[0];
    if (!file && !avatarPreview) return;

    setUploadingAvatar(true);
    setUploadProgress(0);
    
    try {
      let fileToUpload = file;
      
      if (avatarPreview && !file) {
        const response = await fetch(avatarPreview);
        const blob = await response.blob();
        fileToUpload = new File([blob], 'avatar.webp', { type: 'image/webp' });
      }
      
      if (!fileToUpload) {
        throw new Error('No file to upload');
      }

      setUploadProgress(20);
      
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);

      const data = await uploadAvatar(fileToUpload);
      
      clearInterval(progressInterval);
      setUploadProgress(100);
      
      setAvatarUrl(data.avatar_url);
      setAvatarPreview(null);
      setHasCustomAvatar(true);
      
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      
      await refreshProfile();
      
      toast.success('Avatar berhasil diupload', {
        description: 'Foto profil Anda telah diperbarui',
        icon: <CheckCircle2 className="w-4 h-4 text-green-500" />,
      });
      
      setTimeout(() => setUploadProgress(0), 1000);
    } catch (error: any) {
      setUploadProgress(0);
      toast.error('Gagal upload avatar', {
        description: error.message || 'Terjadi kesalahan',
        action: {
          label: 'Coba Lagi',
          onClick: () => handleAvatarUpload(),
        },
      });
    } finally {
      setUploadingAvatar(false);
    }
  };

  const handleDeleteAvatar = async () => {
    setDeletingAvatar(true);
    try {
      const data = await deleteAvatar();
      setAvatarUrl(data.avatar_url || '');
      setHasCustomAvatar(false);
      setAvatarPreview(null);
      
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      
      await refreshProfile();
      
      toast.success('Avatar custom dihapus', {
        description: data.avatar_url 
          ? 'Kembali menggunakan foto dari provider'
          : 'Tidak ada foto profil',
      });
      
      setShowDeleteDialog(false);
    } catch (error: any) {
      toast.error('Gagal hapus avatar', {
        description: error.message || 'Terjadi kesalahan',
      });
    } finally {
      setDeletingAvatar(false);
    }
  };

  const handleSyncProviderAvatar = async () => {
    setSyncingAvatar(true);
    try {
      const data = await syncProviderAvatar();
      setAvatarUrl(data.avatar_url);
      setProviderAvatarUrl(data.avatar_url);
      setAuthProvider(data.provider);
      setHasCustomAvatar(false);
      
      await refreshProfile();
      
      toast.success('Avatar disinkronkan', {
        description: `Foto dari ${PROVIDER_INFO[data.provider]?.name || data.provider}`,
        icon: <Sparkles className="w-4 h-4 text-blue-500" />,
      });
    } catch (error: any) {
      toast.error('Gagal sinkronisasi', {
        description: error.message || 'Tidak ada foto dari provider',
      });
    } finally {
      setSyncingAvatar(false);
    }
  };

  const handleUpdateProfile = async () => {
    if (!validateForm()) {
      toast.error('Validasi gagal', {
        description: 'Periksa field yang error',
      });
      return;
    }

    setLoading(true);
    try {
      await updateProfile({
        full_name: formData.full_name,
        phone: formData.phone,
        bio: formData.bio,
        website: formData.website,
        location: formData.location,
      });
      
      setOriginalData(formData);
      setHasUnsavedChanges(false);
      setLastSaved(new Date());
      
      await refreshProfile();
      
      toast.success('Profile berhasil diupdate', {
        description: 'Perubahan telah disimpan',
        icon: <CheckCircle2 className="w-4 h-4 text-green-500" />,
      });
    } catch (error: any) {
      toast.error('Gagal update profile', {
        description: error.message || 'Terjadi kesalahan',
        action: {
          label: 'Coba Lagi',
          onClick: () => handleUpdateProfile(),
        },
      });
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData(originalData);
    setErrors({});
    toast.info('Perubahan dibatalkan');
  };

  const handleInputChange = (field: keyof ProfileFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const isProcessing = uploadingAvatar || deletingAvatar || syncingAvatar || loading;

  return (
    <AccountLayout title="Profile" description="Update your public profile and contact info">
      <div className="space-y-6">
        <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-medium text-zinc-200">Profile Completion</h3>
                <p className="text-xs text-zinc-500 mt-0.5">
                  {profileCompletion}% lengkap
                </p>
              </div>
              <Badge 
                className={
                  profileCompletion === 100 
                    ? 'bg-green-500/10 text-green-500 border-green-500/20'
                    : profileCompletion >= 50
                    ? 'bg-blue-500/10 text-blue-500 border-blue-500/20'
                    : 'bg-orange-500/10 text-orange-500 border-orange-500/20'
                }
              >
                {profileCompletion === 100 ? (
                  <>
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                    Complete
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3 h-3 mr-1" />
                    {profileCompletion}%
                  </>
                )}
              </Badge>
            </div>
            <Progress value={profileCompletion} className="h-2" />
          </CardContent>
        </Card>

        <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
          <CardContent className="p-6 space-y-6">
            <div className="flex items-start gap-6">
              <div className="relative group">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <Avatar className="w-24 h-24 ring-2 ring-zinc-800 cursor-pointer" onClick={() => setShowPreviewModal(true)}>
                    <AvatarImage 
                      src={avatarPreview || avatarUrl} 
                      alt={formData.full_name || 'User'} 
                    />
                    <AvatarFallback className="text-3xl bg-gradient-to-br from-[#00d4aa] to-[#00b894] text-white">
                      {formData.full_name?.charAt(0) || 'U'}
                    </AvatarFallback>
                  </Avatar>
                </motion.div>
                
                <div
                  ref={dropZoneRef}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-all rounded-full cursor-pointer ${
                    isDragOver ? 'opacity-100 ring-4 ring-[#00d4aa]/50' : ''
                  }`}
                >
                  {isDragOver ? (
                    <Upload className="w-6 h-6 text-[#00d4aa] animate-bounce" />
                  ) : (
                    <Camera className="w-6 h-6 text-white" />
                  )}
                </div>
                
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  onChange={handleFileInput}
                  className="hidden"
                />
              </div>
              
              <div className="flex-1 space-y-3">
                <div>
                  <h3 className="font-medium text-zinc-200 mb-1">Profile Photo</h3>
                  <p className="text-xs text-zinc-500">
                    JPG, PNG, WebP, or GIF. Max 2MB. Drag & drop supported.
                  </p>
                </div>

                {providerBadge && (
                  <Badge className={`${providerBadge.bgColor} ${providerBadge.color}`}>
                    <providerBadge.icon className="w-3 h-3 mr-1" />
                    via {providerBadge.name}
                  </Badge>
                )}

                {hasCustomAvatar && (
                  <Badge className="bg-[#00d4aa]/10 text-[#00d4aa] border-[#00d4aa]/20">
                    <Check className="w-3 h-3 mr-1" />
                    Custom Avatar
                  </Badge>
                )}

                {uploadProgress > 0 && (
                  <div className="space-y-1">
                    <Progress value={uploadProgress} className="h-1.5" />
                    <p className="text-xs text-zinc-500">
                      {uploadProgress < 100 ? 'Mengompresi gambar...' : 'Selesai!'}
                    </p>
                  </div>
                )}

                <AnimatePresence mode="wait">
                  {avatarPreview ? (
                    <motion.div
                      key="preview"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex gap-2"
                    >
                      <Button
                        onClick={handleAvatarUpload}
                        disabled={uploadingAvatar}
                        className="bg-[#00d4aa] hover:bg-[#00b894] text-white h-8 text-xs"
                      >
                        {uploadingAvatar ? (
                          <Loader2 className="w-3 h-3 mr-1 animate-spin" />
                        ) : (
                          <Check className="w-3 h-3 mr-1" />
                        )}
                        {uploadingAvatar ? 'Uploading...' : 'Save Avatar'}
                      </Button>
                      <Button 
                        variant="ghost" 
                        onClick={() => {
                          setAvatarPreview(null);
                          if (fileInputRef.current) {
                            fileInputRef.current.value = '';
                          }
                        }} 
                        className="h-8 text-xs text-zinc-400"
                        disabled={uploadingAvatar}
                      >
                        <X className="w-3 h-3 mr-1" />
                        Cancel
                      </Button>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="actions"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex flex-wrap gap-2"
                    >
                      <Button
                        onClick={() => fileInputRef.current?.click()}
                        variant="outline"
                        className="h-8 text-xs border-zinc-700"
                        disabled={isProcessing}
                      >
                        <Camera className="w-3 h-3 mr-1" />
                        Upload New
                      </Button>
                      
                      {hasCustomAvatar && (
                        <Button
                          onClick={() => setShowDeleteDialog(true)}
                          variant="outline"
                          className="h-8 text-xs border-red-500/30 text-red-400 hover:bg-red-500/10"
                          disabled={isProcessing}
                        >
                          {deletingAvatar ? (
                            <Loader2 className="w-3 h-3 mr-1 animate-spin" />
                          ) : (
                            <Trash2 className="w-3 h-3 mr-1" />
                          )}
                          {deletingAvatar ? 'Deleting...' : 'Delete'}
                        </Button>
                      )}

                      {providerAvatarUrl && !hasCustomAvatar && (
                        <Button
                          onClick={handleSyncProviderAvatar}
                          variant="outline"
                          className="h-8 text-xs border-blue-500/30 text-blue-400 hover:bg-blue-500/10"
                          disabled={isProcessing}
                        >
                          {syncingAvatar ? (
                            <Loader2 className="w-3 h-3 mr-1 animate-spin" />
                          ) : (
                            <RefreshCw className="w-3 h-3 mr-1" />
                          )}
                          {syncingAvatar ? 'Syncing...' : 'Refresh from Provider'}
                        </Button>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-zinc-300 text-xs">
                  Full Name
                  <span className="text-zinc-600 ml-1">({formData.full_name.length}/{MAX_NAME_LENGTH})</span>
                </Label>
                <Input
                  value={formData.full_name}
                  onChange={(e) => handleInputChange('full_name', e.target.value)}
                  maxLength={MAX_NAME_LENGTH}
                  className={`bg-zinc-950/50 border-zinc-800 focus:border-[#00d4aa]/50 ${
                    errors.full_name ? 'border-red-500/50' : ''
                  }`}
                  placeholder="Your full name"
                />
                {errors.full_name && (
                  <p className="text-xs text-red-400 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.full_name}
                  </p>
                )}
              </div>
              
              <div className="space-y-2">
                <Label className="text-zinc-300 text-xs">Email</Label>
                <Input
                  value={currentEmail}
                  disabled
                  className="bg-zinc-950/50 border-zinc-800 opacity-50 cursor-not-allowed"
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-zinc-300 text-xs">Phone</Label>
                <Input
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  placeholder="+62"
                  className={`bg-zinc-950/50 border-zinc-800 focus:border-[#00d4aa]/50 ${
                    errors.phone ? 'border-red-500/50' : ''
                  }`}
                />
                {errors.phone && (
                  <p className="text-xs text-red-400 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.phone}
                  </p>
                )}
              </div>
              
              <div className="space-y-2">
                <Label className="text-zinc-300 text-xs">Location</Label>
                <Input
                  value={formData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  placeholder="Jakarta"
                  className="bg-zinc-950/50 border-zinc-800 focus:border-[#00d4aa]/50"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-zinc-300 text-xs">
                Website
                {formData.website && (
                  <span className="text-zinc-600 ml-1">({formData.website.length}/{MAX_WEBSITE_LENGTH})</span>
                )}
              </Label>
              <Input
                value={formData.website}
                onChange={(e) => handleInputChange('website', e.target.value)}
                maxLength={MAX_WEBSITE_LENGTH}
                placeholder="https://"
                className={`bg-zinc-950/50 border-zinc-800 focus:border-[#00d4aa]/50 ${
                  errors.website ? 'border-red-500/50' : ''
                }`}
              />
              {errors.website && (
                <p className="text-xs text-red-400 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {errors.website}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label className="text-zinc-300 text-xs">
                Bio
                <span className="text-zinc-600 ml-1">({formData.bio.length}/{MAX_BIO_LENGTH})</span>
              </Label>
              <textarea
                value={formData.bio}
                onChange={(e) => handleInputChange('bio', e.target.value)}
                rows={3}
                maxLength={MAX_BIO_LENGTH}
                className="w-full px-3 py-2 rounded-md bg-zinc-950/50 border border-zinc-800 text-sm resize-none focus:outline-none focus:ring-1 focus:ring-[#00d4aa]/50"
                placeholder="Tell us about yourself..."
              />
              <div className="flex justify-between items-center">
                <p className="text-[10px] text-zinc-600">
                  {MAX_BIO_LENGTH - formData.bio.length} karakter tersisa
                </p>
                <p className="text-[10px] text-zinc-600">
                  {formData.bio.length}/{MAX_BIO_LENGTH}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-zinc-800/60">
              <div className="flex items-center gap-2">
                {hasUnsavedChanges && (
                  <Badge className="bg-orange-500/10 text-orange-500 border-orange-500/20">
                    <Edit3 className="w-3 h-3 mr-1" />
                    Unsaved Changes
                  </Badge>
                )}
                {lastSaved && !hasUnsavedChanges && (
                  <p className="text-xs text-zinc-500">
                    Last saved: {lastSaved.toLocaleTimeString('id-ID')}
                  </p>
                )}
              </div>
              
              <div className="flex gap-2">
                {hasUnsavedChanges && (
                  <Button
                    variant="outline"
                    onClick={handleReset}
                    disabled={isProcessing}
                    className="border-zinc-700"
                  >
                    <Undo2 className="w-4 h-4 mr-2" />
                    Reset
                  </Button>
                )}
                <Button 
                  onClick={handleUpdateProfile} 
                  disabled={isProcessing || !hasUnsavedChanges}
                  className="bg-[#00d4aa] hover:bg-[#00b894] text-white"
                >
                  {loading ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <Save className="w-4 h-4 mr-2" />
                  )}
                  {loading ? 'Saving...' : 'Save Changes'}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Hapus Avatar Custom?</AlertDialogTitle>
            <AlertDialogDescription>
              Foto profil custom akan dihapus permanen. Avatar akan kembali ke foto dari provider 
              ({PROVIDER_INFO[authProvider || 'email']?.name || 'provider'}) jika ada.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deletingAvatar}>
              Batal
            </AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDeleteAvatar}
              disabled={deletingAvatar}
              className="bg-red-600 hover:bg-red-700"
            >
              {deletingAvatar ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Trash2 className="w-4 h-4 mr-2" />
              )}
              {deletingAvatar ? 'Menghapus...' : 'Hapus Avatar'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Dialog open={showPreviewModal} onOpenChange={setShowPreviewModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <ZoomIn className="w-5 h-5" />
              Preview Avatar
            </DialogTitle>
            <DialogDescription>
              {formData.full_name || 'User'}
            </DialogDescription>
          </DialogHeader>
          
          <div className="flex flex-col items-center gap-4 py-4">
            <Avatar className="w-48 h-48 ring-4 ring-zinc-800">
              <AvatarImage 
                src={avatarPreview || avatarUrl} 
                alt={formData.full_name || 'User'} 
              />
              <AvatarFallback className="text-6xl bg-gradient-to-br from-[#00d4aa] to-[#00b894] text-white">
                {formData.full_name?.charAt(0) || 'U'}
              </AvatarFallback>
            </Avatar>
            
            <div className="text-center space-y-1">
              <p className="font-medium text-zinc-200">
                {formData.full_name || 'User'}
              </p>
              <p className="text-sm text-zinc-500">
                {currentEmail}
              </p>
              {providerBadge && (
                <Badge className={`${providerBadge.bgColor} ${providerBadge.color} mt-2`}>
                  via {providerBadge.name}
                </Badge>
              )}
            </div>
            
            {avatarUrl && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  window.open(avatarUrl, '_blank');
                }}
                className="border-zinc-700"
              >
                <Download className="w-4 h-4 mr-2" />
                Download Avatar
              </Button>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </AccountLayout>
  );
}