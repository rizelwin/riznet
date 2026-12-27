'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { toast } from 'sonner';
import { Button } from '@/components/common/Button';
import { Badge } from '@/components/common/Badge';
import { Card } from '@/components/common/Card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  MapPin, Clock, DollarSign, ArrowRight, Users, Heart, Zap,
  GraduationCap, Plane, Coffee, Trophy, Check, ExternalLink,
  Briefcase, Code2, Palette, BarChart3, Headphones, Shield,
  Loader2, Upload, X, Linkedin, Globe, Github, Eye, Building2,
  Calendar, Award
} from 'lucide-react';
import { benefits, values, departments, hiringProcess } from '@/data/careers';
import { fetchJobs, submitApplication, fetchCareerStats, type Job, type CareerStats } from '@/lib/api/careers';

export default function CareersClient() {
  const [activeDepartment, setActiveDepartment] = useState('all');
  const [jobs, setJobs] = useState<Job[]>([]);
  const [stats, setStats] = useState<CareerStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [showApplyDialog, setShowApplyDialog] = useState(false);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    location: '',
    linkedin_url: '',
    portfolio_url: '',
    website_url: '',
    github_url: '',
    cover_letter: '',
    expected_salary: '',
    notice_period: '',
    current_company: '',
    current_position: '',
    years_of_experience: '',
    education: '',
  });

  useEffect(() => {
    loadJobs();
    loadStats();
  }, [activeDepartment]);

  const loadJobs = async () => {
    setLoading(true);
    try {
      const data = await fetchJobs({ department: activeDepartment });
      setJobs(data);
    } catch (error: any) {
      console.error('Failed to load jobs:', error);
      toast.error(error.message || 'Failed to load jobs');
    } finally {
      setLoading(false);
    }
  };

  const loadStats = async () => {
    try {
      const data = await fetchCareerStats();
      setStats(data);
    } catch (error) {
      console.error('Failed to load stats:', error);
    }
  };

  const handleApplyClick = (job: Job) => {
    setSelectedJob(job);
    setShowApplyDialog(true);
  };

  const handleOpenApplication = () => {
    setSelectedJob(null);
    setShowApplyDialog(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowedTypes.includes(file.type)) {
      toast.error('Only PDF, DOC, and DOCX files are allowed');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      toast.error('File size must be less than 10MB');
      return;
    }

    setResumeFile(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.full_name || !formData.email || !formData.phone) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (!resumeFile) {
      toast.error('Please upload your resume');
      return;
    }

    setSubmitting(true);

    try {
      const fd = new FormData();
      fd.append('job_id', selectedJob?.id || '');
      fd.append('applied_position', selectedJob?.title || 'Open Application');
      fd.append('full_name', formData.full_name);
      fd.append('email', formData.email);
      fd.append('phone', formData.phone);
      fd.append('location', formData.location);
      fd.append('linkedin_url', formData.linkedin_url);
      fd.append('portfolio_url', formData.portfolio_url);
      fd.append('website_url', formData.website_url);
      fd.append('github_url', formData.github_url);
      fd.append('cover_letter', formData.cover_letter);
      fd.append('expected_salary', formData.expected_salary);
      fd.append('notice_period', formData.notice_period);
      fd.append('current_company', formData.current_company);
      fd.append('current_position', formData.current_position);
      fd.append('years_of_experience', formData.years_of_experience);
      fd.append('education', formData.education);
      fd.append('resume', resumeFile);

      await submitApplication(fd);

      toast.success('Lamaran Berhasil Terkirim', {
        description: 'Terima kasih atas minat Anda untuk bergabung. Tim rekrutmen kami akan segera meninjau kualifikasi Anda dan memberikan kabar melalui nomor WhatsApp yang tercantum.',
        duration: 6000,
      });

      setShowApplyDialog(false);
      setFormData({
        full_name: '',
        email: '',
        phone: '',
        location: '',
        linkedin_url: '',
        portfolio_url: '',
        website_url: '',
        github_url: '',
        cover_letter: '',
        expected_salary: '',
        notice_period: '',
        current_company: '',
        current_position: '',
        years_of_experience: '',
        education: '',
      });
      setResumeFile(null);
      loadStats();
    } catch (error: any) {
      toast.error(error.message || 'Failed to submit application');
    } finally {
      setSubmitting(false);
    }
  };

  const formatPostedDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Hari ini';
    if (diffDays === 1) return '1 hari lalu';
    if (diffDays < 7) return `${diffDays} hari lalu`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} minggu lalu`;
    return `${Math.floor(diffDays / 30)} bulan lalu`;
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Hero Section - Enterprise Style */}
      <section className="py-24 text-center relative overflow-hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-slate-900 dark:text-white tracking-tight">
            Bangun Masa Depan
            <br />
            Bersama Kami
          </h1>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10 text-lg leading-relaxed">
            Bergabunglah dengan tim profesional yang berdedikasi untuk menciptakan
            produk terbaik. Remote-first, flexible, dan growth-oriented.
          </p>
          <div className="flex flex-wrap justify-center gap-8 mb-10">
            <div className="text-center p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 min-w-[140px]">
              <p className="text-3xl font-bold text-slate-900 dark:text-white">{stats?.active_jobs || '10'}+</p>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">Open Positions</p>
            </div>
            <div className="text-center p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 min-w-[140px]">
              <p className="text-3xl font-bold text-slate-900 dark:text-white">15+</p>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">Countries</p>
            </div>
            <div className="text-center p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 min-w-[140px]">
              <p className="text-3xl font-bold text-slate-900 dark:text-white">100%</p>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">Remote Friendly</p>
            </div>
            <div className="text-center p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 min-w-[140px]">
              <p className="text-3xl font-bold text-slate-900 dark:text-white">4.8★</p>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">Glassdoor Rating</p>
            </div>
          </div>
          <Button 
            size="lg" 
            onClick={() => document.getElementById('positions')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 shadow-sm"
          >
            Lihat Posisi Terbuka <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900 dark:text-white">Nilai-Nilai Kami</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Prinsip yang memandu setiap keputusan dan tindakan kami
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {values.map((value, idx) => (
              <Card key={idx} variant="default" className="p-6 border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 hover:border-slate-300 dark:hover:border-slate-700 transition-all shadow-sm">
                <value.icon className="w-10 h-10 text-slate-700 dark:text-slate-300 mb-4" />
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{value.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">{value.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900 dark:text-white">Benefit untuk Tim Kami</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Kami berkomitmen memberikan yang terbaik untuk kesejahteraan tim
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {benefits.map((benefit, idx) => (
              <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 hover:border-slate-300 dark:hover:border-slate-700 transition-all group shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <benefit.icon className="w-6 h-6 text-slate-700 dark:text-slate-300" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{benefit.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions Section */}
      <section className="py-20 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900" id="positions">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900 dark:text-white">Posisi Terbuka</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Temukan peran yang cocok untuk Anda. {jobs.length} posisi tersedia saat ini.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {departments.map((dept) => (
              <button
                key={dept.id}
                onClick={() => setActiveDepartment(dept.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all border ${
                  activeDepartment === dept.id
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-transparent'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-600'
                }`}
              >
                <dept.icon className="w-4 h-4" />
                {dept.label}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {loading ? (
              <div className="flex items-center justify-center py-12 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-800">
                <Loader2 className="w-8 h-8 animate-spin text-slate-700 dark:text-slate-300" />
              </div>
            ) : jobs.length === 0 ? (
              <div className="text-center py-12 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-800">
                <Briefcase className="w-12 h-12 mx-auto mb-4 text-slate-400" />
                <p className="text-slate-500 dark:text-slate-400">Tidak ada posisi tersedia di departemen ini</p>
              </div>
            ) : (
              jobs.map((job) => (
                <Card key={job.id} variant="default" className="p-6 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700 transition-all group shadow-sm">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-start gap-4 flex-1">
                      {job.image_url ? (
                        <div className="relative w-24 h-24 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 flex-shrink-0 border border-slate-200 dark:border-slate-700">
                          <Image
                            src={job.image_url}
                            alt={job.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div className="w-24 h-24 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center flex-shrink-0 border border-slate-200 dark:border-slate-700">
                          <Briefcase className="w-10 h-10 text-slate-700 dark:text-slate-300" />
                        </div>
                      )}
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-slate-700 dark:group-hover:text-slate-200 transition-colors">
                            {job.title}
                          </h3>
                          {/* FIX: Removed invalid variant="secondary", relying on className for Enterprise styling */}
                          <Badge className="border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                            {job.department}
                          </Badge>
                          {job.is_featured && (
                            <Badge className="bg-yellow-50 dark:bg-yellow-950/30 text-yellow-700 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800">
                              <Award className="w-3 h-3 mr-1" />
                              Featured
                            </Badge>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600 dark:text-slate-400 mb-3">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" /> {job.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" /> {job.type}
                          </span>
                          <span className="flex items-center gap-1">
                            <DollarSign className="w-4 h-4" /> {job.salary_display}
                          </span>
                          <span className="text-xs text-slate-500 dark:text-slate-500">Posted {formatPostedDate(job.posted_at)}</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {job.tags.map((tag, i) => (
                            <span key={i} className="px-2 py-0.5 text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-md border border-slate-200 dark:border-slate-700">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <Button variant="outline" className="flex-shrink-0 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800" onClick={() => handleApplyClick(job)}>
                      Apply Now <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </Card>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Hiring Process Section */}
      <section className="py-20 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900 dark:text-white">Proses Rekrutmen</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Proses yang transparan dan efisien. Rata-rata 2-3 minggu dari apply hingga offer.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {hiringProcess.map((step, idx) => (
              <div key={idx} className="relative">
                <Card variant="default" className="p-5 h-full border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
                  <div className="text-4xl font-bold text-slate-200 dark:text-slate-800 mb-2">{step.step}</div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">{step.title}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{step.desc}</p>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl p-12 text-center max-w-4xl mx-auto shadow-sm">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900 dark:text-white">
              Tidak Menemukan Posisi yang Cocok?
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-8 max-w-xl mx-auto text-lg">
              Kami selalu terbuka untuk talenta luar biasa. Kirim CV Anda dan kami akan
              menghubungi jika ada posisi yang sesuai.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="px-8 bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100" onClick={handleOpenApplication}>
                Kirim Open Application <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button variant="outline" size="lg" className="px-8 border-slate-200 dark:border-slate-700" onClick={() => window.open('mailto:hr@riznetofficial.com')}>
                Hubungi HR
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Application Dialog - Enterprise Style */}
      <Dialog open={showApplyDialog} onOpenChange={setShowApplyDialog}>
        <DialogContent className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-slate-900 dark:text-white">
              <Briefcase className="w-5 h-5 text-slate-700 dark:text-slate-300" />
              {selectedJob ? `Apply: ${selectedJob.title}` : 'Open Application'}
            </DialogTitle>
            <DialogDescription className="text-slate-600 dark:text-slate-400">
              Lengkapi form di bawah untuk melamar posisi ini. Pastikan data yang Anda isi akurat.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider border-b border-slate-200 dark:border-slate-800 pb-2">Informasi Pribadi</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-slate-700 dark:text-slate-300">Nama Lengkap *</Label>
                  <Input
                    value={formData.full_name}
                    onChange={(e) => setFormData(prev => ({ ...prev, full_name: e.target.value }))}
                    placeholder="Riz Gates"
                    className="bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 mt-1"
                    required
                  />
                </div>
                <div>
                  <Label className="text-slate-700 dark:text-slate-300">Email *</Label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="riz@example.com"
                    className="bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 mt-1"
                    required
                  />
                </div>
                <div>
                  <Label className="text-slate-700 dark:text-slate-300">Nomor Telepon *</Label>
                  <Input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                    placeholder="+62"
                    className="bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 mt-1"
                    required
                  />
                </div>
                <div>
                  <Label className="text-slate-700 dark:text-slate-300">Lokasi</Label>
                  <Input
                    value={formData.location}
                    onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                    placeholder="Jakarta, Indonesia"
                    className="bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 mt-1"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider border-b border-slate-200 dark:border-slate-800 pb-2">Link Profesional</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-slate-700 dark:text-slate-300 flex items-center gap-2"><Linkedin className="w-4 h-4" /> LinkedIn</Label>
                  <Input
                    type="url"
                    value={formData.linkedin_url}
                    onChange={(e) => setFormData(prev => ({ ...prev, linkedin_url: e.target.value }))}
                    placeholder="https://linkedin.com/in/username"
                    className="bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 mt-1"
                  />
                </div>
                <div>
                  <Label className="text-slate-700 dark:text-slate-300 flex items-center gap-2"><Globe className="w-4 h-4" /> Portfolio/Website</Label>
                  <Input
                    type="url"
                    value={formData.portfolio_url}
                    onChange={(e) => setFormData(prev => ({ ...prev, portfolio_url: e.target.value }))}
                    placeholder="https://portfolio.com"
                    className="bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 mt-1"
                  />
                </div>
                <div>
                  <Label className="text-slate-700 dark:text-slate-300 flex items-center gap-2"><Github className="w-4 h-4" /> GitHub</Label>
                  <Input
                    type="url"
                    value={formData.github_url}
                    onChange={(e) => setFormData(prev => ({ ...prev, github_url: e.target.value }))}
                    placeholder="https://github.com/username"
                    className="bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 mt-1"
                  />
                </div>
                <div>
                  <Label className="text-slate-700 dark:text-slate-300">Website Pribadi</Label>
                  <Input
                    type="url"
                    value={formData.website_url}
                    onChange={(e) => setFormData(prev => ({ ...prev, website_url: e.target.value }))}
                    placeholder="https://mysite.com"
                    className="bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 mt-1"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider border-b border-slate-200 dark:border-slate-800 pb-2">Pengalaman Kerja</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-slate-700 dark:text-slate-300 flex items-center gap-2"><Building2 className="w-4 h-4" /> Perusahaan Saat Ini</Label>
                  <Input
                    value={formData.current_company}
                    onChange={(e) => setFormData(prev => ({ ...prev, current_company: e.target.value }))}
                    placeholder="PT Example Corp"
                    className="bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 mt-1"
                  />
                </div>
                <div>
                  <Label className="text-slate-700 dark:text-slate-300">Posisi Saat Ini</Label>
                  <Input
                    value={formData.current_position}
                    onChange={(e) => setFormData(prev => ({ ...prev, current_position: e.target.value }))}
                    placeholder="Senior Developer"
                    className="bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 mt-1"
                  />
                </div>
                <div>
                  <Label className="text-slate-700 dark:text-slate-300 flex items-center gap-2"><Calendar className="w-4 h-4" /> Tahun Pengalaman</Label>
                  <Input
                    type="number"
                    value={formData.years_of_experience}
                    onChange={(e) => setFormData(prev => ({ ...prev, years_of_experience: e.target.value }))}
                    placeholder="5"
                    min="0"
                    max="50"
                    className="bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 mt-1"
                  />
                </div>
                <div>
                  <Label className="text-slate-700 dark:text-slate-300 flex items-center gap-2"><GraduationCap className="w-4 h-4" /> Pendidikan Terakhir</Label>
                  <Input
                    value={formData.education}
                    onChange={(e) => setFormData(prev => ({ ...prev, education: e.target.value }))}
                    placeholder="S1 Teknik Informatika"
                    className="bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 mt-1"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider border-b border-slate-200 dark:border-slate-800 pb-2">Informasi Tambahan</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-slate-700 dark:text-slate-300">Expected Salary</Label>
                  <Input
                    value={formData.expected_salary}
                    onChange={(e) => setFormData(prev => ({ ...prev, expected_salary: e.target.value }))}
                    placeholder="Rp 20-25jt"
                    className="bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 mt-1"
                  />
                </div>
                <div>
                  <Label className="text-slate-700 dark:text-slate-300">Notice Period</Label>
                  <Input
                    value={formData.notice_period}
                    onChange={(e) => setFormData(prev => ({ ...prev, notice_period: e.target.value }))}
                    placeholder="1 bulan"
                    className="bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 mt-1"
                  />
                </div>
              </div>
              <div>
                <Label className="text-slate-700 dark:text-slate-300">Cover Letter</Label>
                <Textarea
                  value={formData.cover_letter}
                  onChange={(e) => setFormData(prev => ({ ...prev, cover_letter: e.target.value }))}
                  placeholder="Ceritakan mengapa Anda cocok untuk posisi ini..."
                  rows={5}
                  className="bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 mt-1 resize-none"
                />
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider border-b border-slate-200 dark:border-slate-800 pb-2">Upload Resume *</h3>
              <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-lg p-6 text-center hover:border-slate-400 dark:hover:border-slate-600 transition-colors bg-slate-50 dark:bg-slate-800/30">
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                  className="hidden"
                  id="resume-upload"
                  required
                />
                <label htmlFor="resume-upload" className="cursor-pointer block">
                  {resumeFile ? (
                    <div className="flex items-center justify-center gap-3">
                      <Check className="w-6 h-6 text-green-600 dark:text-green-400" />
                      <div className="text-left">
                        <p className="text-sm font-medium text-slate-900 dark:text-white">{resumeFile.name}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{(resumeFile.size / 1024 / 1024).toFixed(2)} MB</p>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          setResumeFile(null);
                        }}
                        className="ml-2 text-slate-500 hover:text-red-500"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <Upload className="w-10 h-10 text-slate-400 mx-auto mb-3" />
                      <p className="text-sm text-slate-700 dark:text-slate-300 mb-1">Klik untuk upload resume</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">PDF, DOC, atau DOCX (max 10MB)</p>
                    </>
                  )}
                </label>
              </div>
            </div>

            <DialogFooter className="flex gap-2 pt-4 border-t border-slate-200 dark:border-slate-800">
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowApplyDialog(false)}
                className="border-slate-200 dark:border-slate-700"
                disabled={submitting}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={submitting || !resumeFile}
                className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <ArrowRight className="w-4 h-4 mr-2" />
                    Submit Application
                  </>
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}