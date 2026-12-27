'use client';

import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import {
  Briefcase, Plus, Edit2, Trash2, Eye, EyeOff, Award,
  Loader2, Search, Filter, MoreVertical, X, Check, Upload, Image as ImageIcon,
  FileText, Download, Mail, Phone, MapPin, Calendar, Building2, DollarSign
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/hooks/useAuth';
import {
  fetchJobs,
  createJob,
  updateJob,
  deleteJob,
  toggleJobStatus,
  fetchApplications,
  updateApplicationStatus,
  type Job,
  type JobApplication,
} from '@/lib/api/careers';

export default function CareersAdminClient() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [activeTab, setActiveTab] = useState('jobs');
  
  const [jobs, setJobs] = useState<Job[]>([]);
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDepartment, setFilterDepartment] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  
  const [showJobFormDialog, setShowJobFormDialog] = useState(false);
  const [editingJob, setEditingJob] = useState<Job | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const [showApplicationDialog, setShowApplicationDialog] = useState(false);
  const [selectedApplication, setSelectedApplication] = useState<JobApplication | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    department: '',
    location: '',
    type: 'Full-time',
    salary_min: '',
    salary_max: '',
    salary_display: '',
    description: '',
    requirements: '',
    responsibilities: '',
    tags: '',
    experience_level: 'mid',
    is_remote: true,
    is_featured: false,
  });

  useEffect(() => {
    if (!authLoading && (!user || (user.role !== 'admin' && user.role !== 'super_admin'))) {
      router.push('/');
      toast.error('Admin access required');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user && (user.role === 'admin' || user.role === 'super_admin')) {
      if (activeTab === 'jobs') {
        loadJobs();
      } else {
        loadApplications();
      }
    }
  }, [user, activeTab, filterDepartment, filterStatus]);

  const loadJobs = async () => {
    setLoading(true);
    try {
      const data = await fetchJobs({ department: filterDepartment });
      setJobs(data);
    } catch (error: any) {
      toast.error(error.message || 'Failed to load jobs');
    } finally {
      setLoading(false);
    }
  };

  const loadApplications = async () => {
    setLoading(true);
    try {
      const data = await fetchApplications({ status: filterStatus });
      setApplications(data);
    } catch (error: any) {
      toast.error(error.message || 'Failed to load applications');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateJob = () => {
    setEditingJob(null);
    setFormData({
      title: '',
      department: '',
      location: '',
      type: 'Full-time',
      salary_min: '',
      salary_max: '',
      salary_display: '',
      description: '',
      requirements: '',
      responsibilities: '',
      tags: '',
      experience_level: 'mid',
      is_remote: true,
      is_featured: false,
    });
    setImageFile(null);
    setImagePreview(null);
    setShowJobFormDialog(true);
  };

  const handleEditJob = (job: Job) => {
    setEditingJob(job);
    setFormData({
      title: job.title,
      department: job.department,
      location: job.location,
      type: job.type,
      salary_min: job.salary_min?.toString() || '',
      salary_max: job.salary_max?.toString() || '',
      salary_display: job.salary_display,
      description: job.description,
      requirements: job.requirements.join('\n'),
      responsibilities: job.responsibilities.join('\n'),
      tags: job.tags.join(', '),
      experience_level: job.experience_level,
      is_remote: job.is_remote,
      is_featured: job.is_featured,
    });
    setImageFile(null);
    setImagePreview(job.image_url);
    setShowJobFormDialog(true);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      toast.error('Only JPG, PNG, and WebP images are allowed');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image size must be less than 5MB');
      return;
    }

    setImageFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmitJob = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const fd = new FormData();
      fd.append('title', formData.title);
      fd.append('department', formData.department);
      fd.append('location', formData.location);
      fd.append('type', formData.type);
      fd.append('salary_min', formData.salary_min);
      fd.append('salary_max', formData.salary_max);
      fd.append('salary_display', formData.salary_display);
      fd.append('description', formData.description);
      fd.append('requirements', formData.requirements);
      fd.append('responsibilities', formData.responsibilities);
      fd.append('tags', formData.tags);
      fd.append('experience_level', formData.experience_level);
      fd.append('is_remote', formData.is_remote.toString());
      fd.append('is_featured', formData.is_featured.toString());

      if (imageFile) {
        fd.append('image', imageFile);
      }

      if (editingJob) {
        await updateJob(editingJob.id, fd);
        toast.success('Job updated successfully');
      } else {
        await createJob(fd);
        toast.success('Job created successfully');
      }

      setShowJobFormDialog(false);
      loadJobs();
    } catch (error: any) {
      toast.error(error.message || 'Failed to save job');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteJob = async (id: string) => {
    if (!confirm('Are you sure you want to delete this job?')) return;

    try {
      await deleteJob(id);
      toast.success('Job deleted successfully');
      loadJobs();
    } catch (error: any) {
      toast.error(error.message || 'Failed to delete job');
    }
  };

  const handleToggleJobStatus = async (id: string, currentStatus: boolean) => {
    try {
      await toggleJobStatus(id, !currentStatus);
      toast.success(`Job ${!currentStatus ? 'activated' : 'deactivated'}`);
      loadJobs();
    } catch (error: any) {
      toast.error(error.message || 'Failed to toggle status');
    }
  };

  const handleViewApplication = (app: JobApplication) => {
    setSelectedApplication(app);
    setShowApplicationDialog(true);
  };

  const handleUpdateApplicationStatus = async (id: string, status: string) => {
    try {
      await updateApplicationStatus(id, { status });
      toast.success('Application status updated');
      loadApplications();
    } catch (error: any) {
      toast.error(error.message || 'Failed to update status');
    }
  };

  const filteredJobs = jobs.filter(job =>
    job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (authLoading || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-8 h-8 animate-spin text-[#00d4aa]" />
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-zinc-100">Manage Careers</h1>
          <p className="text-zinc-400 mt-1">Create and manage job postings and applications</p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="bg-zinc-900 border-zinc-800">
          <TabsTrigger value="jobs">Jobs</TabsTrigger>
          <TabsTrigger value="applications">Applications</TabsTrigger>
        </TabsList>

        <TabsContent value="jobs" className="space-y-4">
          <Card className="bg-zinc-900/40 border-zinc-800/60">
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <Input
                    placeholder="Search jobs..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 bg-zinc-950/50 border-zinc-800"
                  />
                </div>
                <Select value={filterDepartment} onValueChange={setFilterDepartment}>
                  <SelectTrigger className="w-full md:w-48 bg-zinc-950/50 border-zinc-800">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Departments</SelectItem>
                    <SelectItem value="engineering">Engineering</SelectItem>
                    <SelectItem value="design">Design</SelectItem>
                    <SelectItem value="marketing">Marketing</SelectItem>
                    <SelectItem value="support">Support</SelectItem>
                  </SelectContent>
                </Select>
                <Button onClick={handleCreateJob} className="bg-[#00d4aa] hover:bg-[#00b894]">
                  <Plus className="w-4 h-4 mr-2" />
                  Add New Job
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-zinc-900/40 border-zinc-800/60">
            <CardContent className="p-0">
              {loading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="w-8 h-8 animate-spin text-[#00d4aa]" />
                </div>
              ) : filteredJobs.length === 0 ? (
                <div className="text-center py-12">
                  <Briefcase className="w-12 h-12 mx-auto mb-4 text-zinc-600" />
                  <p className="text-zinc-500">No jobs found</p>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow className="border-zinc-800">
                      <TableHead className="text-zinc-300">Image</TableHead>
                      <TableHead className="text-zinc-300">Title</TableHead>
                      <TableHead className="text-zinc-300">Department</TableHead>
                      <TableHead className="text-zinc-300">Location</TableHead>
                      <TableHead className="text-zinc-300">Type</TableHead>
                      <TableHead className="text-zinc-300">Status</TableHead>
                      <TableHead className="text-zinc-300">Applications</TableHead>
                      <TableHead className="text-zinc-300">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredJobs.map((job) => (
                      <TableRow key={job.id} className="border-zinc-800">
                        <TableCell>
                          {job.image_url ? (
                            <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-zinc-800">
                              <Image
                                src={job.image_url}
                                alt={job.title}
                                fill
                                className="object-cover"
                              />
                            </div>
                          ) : (
                            <div className="w-16 h-16 rounded-lg bg-zinc-800 flex items-center justify-center">
                              <ImageIcon className="w-6 h-6 text-zinc-600" />
                            </div>
                          )}
                        </TableCell>
                        <TableCell className="font-medium text-zinc-200">
                          <div className="flex items-center gap-2">
                            {job.title}
                            {job.is_featured && (
                              <Award className="w-4 h-4 text-yellow-400" />
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="border-zinc-700">
                            {job.department}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-zinc-400">{job.location}</TableCell>
                        <TableCell className="text-zinc-400">{job.type}</TableCell>
                        <TableCell>
                          <Badge
                            className={
                              job.is_active
                                ? 'bg-green-500/10 text-green-400 border-green-500/20'
                                : 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20'
                            }
                          >
                            {job.is_active ? 'Active' : 'Inactive'}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-zinc-400">{job.applications_count}</TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="bg-zinc-900 border-zinc-800">
                              <DropdownMenuItem onClick={() => handleEditJob(job)}>
                                <Edit2 className="w-4 h-4 mr-2" />
                                Edit
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleToggleJobStatus(job.id, job.is_active)}>
                                {job.is_active ? (
                                  <>
                                    <EyeOff className="w-4 h-4 mr-2" />
                                    Deactivate
                                  </>
                                ) : (
                                  <>
                                    <Eye className="w-4 h-4 mr-2" />
                                    Activate
                                  </>
                                )}
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => handleDeleteJob(job.id)}
                                className="text-red-400"
                              >
                                <Trash2 className="w-4 h-4 mr-2" />
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="applications" className="space-y-4">
          <Card className="bg-zinc-900/40 border-zinc-800/60">
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-3">
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-full md:w-48 bg-zinc-950/50 border-zinc-800">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="reviewing">Reviewing</SelectItem>
                    <SelectItem value="shortlisted">Shortlisted</SelectItem>
                    <SelectItem value="interview">Interview</SelectItem>
                    <SelectItem value="offered">Offered</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-zinc-900/40 border-zinc-800/60">
            <CardContent className="p-0">
              {loading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="w-8 h-8 animate-spin text-[#00d4aa]" />
                </div>
              ) : applications.length === 0 ? (
                <div className="text-center py-12">
                  <FileText className="w-12 h-12 mx-auto mb-4 text-zinc-600" />
                  <p className="text-zinc-500">No applications found</p>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow className="border-zinc-800">
                      <TableHead className="text-zinc-300">Name</TableHead>
                      <TableHead className="text-zinc-300">Position</TableHead>
                      <TableHead className="text-zinc-300">Email</TableHead>
                      <TableHead className="text-zinc-300">Phone</TableHead>
                      <TableHead className="text-zinc-300">Status</TableHead>
                      <TableHead className="text-zinc-300">Applied</TableHead>
                      <TableHead className="text-zinc-300">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {applications.map((app) => (
                      <TableRow key={app.id} className="border-zinc-800">
                        <TableCell className="font-medium text-zinc-200">{app.full_name}</TableCell>
                        <TableCell className="text-zinc-400">{app.applied_position || 'Open Application'}</TableCell>
                        <TableCell className="text-zinc-400">{app.email}</TableCell>
                        <TableCell className="text-zinc-400">{app.phone}</TableCell>
                        <TableCell>
                          <Badge
                            className={
                              app.status === 'pending' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' :
                              app.status === 'reviewing' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                              app.status === 'shortlisted' ? 'bg-purple-500/10 text-purple-400 border-purple-500/20' :
                              app.status === 'interview' ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' :
                              app.status === 'offered' ? 'bg-green-500/10 text-green-400 border-green-500/20' :
                              'bg-red-500/10 text-red-400 border-red-500/20'
                            }
                          >
                            {app.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-zinc-400">
                          {new Date(app.created_at).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="bg-zinc-900 border-zinc-800">
                              <DropdownMenuItem onClick={() => handleViewApplication(app)}>
                                <Eye className="w-4 h-4 mr-2" />
                                View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleUpdateApplicationStatus(app.id, 'reviewing')}>
                                <Check className="w-4 h-4 mr-2" />
                                Mark as Reviewing
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleUpdateApplicationStatus(app.id, 'shortlisted')}>
                                <Check className="w-4 h-4 mr-2" />
                                Shortlist
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleUpdateApplicationStatus(app.id, 'rejected')}>
                                <X className="w-4 h-4 mr-2" />
                                Reject
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={showJobFormDialog} onOpenChange={setShowJobFormDialog}>
        <DialogContent className="bg-zinc-900 border-zinc-800 text-zinc-100 max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-[#00d4aa]">
              {editingJob ? 'Edit Job' : 'Create New Job'}
            </DialogTitle>
            <DialogDescription className="text-zinc-400">
              Fill in the details for this job posting
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmitJob} className="space-y-4">
            <div>
              <Label>Job Image</Label>
              <div className="mt-2 border-2 border-dashed border-zinc-700 rounded-lg p-6 text-center hover:border-[#00d4aa]/50 transition-colors">
                <input
                  type="file"
                  accept="image/jpeg,image/jpg,image/png,image/webp"
                  onChange={handleImageChange}
                  className="hidden"
                  id="job-image-upload"
                />
                <label htmlFor="job-image-upload" className="cursor-pointer">
                  {imagePreview ? (
                    <div className="relative">
                      <div className="relative w-full h-48 rounded-lg overflow-hidden bg-zinc-800">
                        <Image
                          src={imagePreview}
                          alt="Job preview"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          setImageFile(null);
                          setImagePreview(null);
                        }}
                        className="absolute top-2 right-2 p-1 bg-red-500/80 hover:bg-red-500 rounded-full text-white"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <Upload className="w-10 h-10 text-zinc-500 mx-auto mb-3" />
                      <p className="text-sm text-zinc-300 mb-1">Click to upload job image</p>
                      <p className="text-xs text-zinc-500">JPG, PNG, or WebP (max 5MB)</p>
                    </>
                  )}
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Job Title *</Label>
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Senior Frontend Engineer"
                  required
                  className="bg-zinc-950/50 border-zinc-800 mt-1"
                />
              </div>
              <div>
                <Label>Department *</Label>
                <Select
                  value={formData.department}
                  onValueChange={(v) => setFormData(prev => ({ ...prev, department: v }))}
                >
                  <SelectTrigger className="bg-zinc-950/50 border-zinc-800 mt-1">
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="engineering">Engineering</SelectItem>
                    <SelectItem value="design">Design</SelectItem>
                    <SelectItem value="marketing">Marketing</SelectItem>
                    <SelectItem value="support">Support</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Location</Label>
                <Input
                  value={formData.location}
                  onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                  placeholder="Remote (Indonesia)"
                  className="bg-zinc-950/50 border-zinc-800 mt-1"
                />
              </div>
              <div>
                <Label>Job Type</Label>
                <Select
                  value={formData.type}
                  onValueChange={(v) => setFormData(prev => ({ ...prev, type: v }))}
                >
                  <SelectTrigger className="bg-zinc-950/50 border-zinc-800 mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Full-time">Full-time</SelectItem>
                    <SelectItem value="Part-time">Part-time</SelectItem>
                    <SelectItem value="Contract">Contract</SelectItem>
                    <SelectItem value="Internship">Internship</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Min Salary (IDR)</Label>
                <Input
                  type="number"
                  value={formData.salary_min}
                  onChange={(e) => setFormData(prev => ({ ...prev, salary_min: e.target.value }))}
                  placeholder="20000000"
                  className="bg-zinc-950/50 border-zinc-800 mt-1"
                />
              </div>
              <div>
                <Label>Max Salary (IDR)</Label>
                <Input
                  type="number"
                  value={formData.salary_max}
                  onChange={(e) => setFormData(prev => ({ ...prev, salary_max: e.target.value }))}
                  placeholder="35000000"
                  className="bg-zinc-950/50 border-zinc-800 mt-1"
                />
              </div>
              <div>
                <Label>Salary Display</Label>
                <Input
                  value={formData.salary_display}
                  onChange={(e) => setFormData(prev => ({ ...prev, salary_display: e.target.value }))}
                  placeholder="Rp 20-35jt"
                  className="bg-zinc-950/50 border-zinc-800 mt-1"
                />
              </div>
              <div>
                <Label>Experience Level</Label>
                <Select
                  value={formData.experience_level}
                  onValueChange={(v) => setFormData(prev => ({ ...prev, experience_level: v }))}
                >
                  <SelectTrigger className="bg-zinc-950/50 border-zinc-800 mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="junior">Junior</SelectItem>
                    <SelectItem value="mid">Mid</SelectItem>
                    <SelectItem value="senior">Senior</SelectItem>
                    <SelectItem value="lead">Lead</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label>Description *</Label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Job description..."
                rows={4}
                required
                className="bg-zinc-950/50 border-zinc-800 mt-1 resize-none"
              />
            </div>

            <div>
              <Label>Requirements (one per line)</Label>
              <Textarea
                value={formData.requirements}
                onChange={(e) => setFormData(prev => ({ ...prev, requirements: e.target.value }))}
                placeholder={"5+ years experience\nExpert in React\nStrong TypeScript skills"}
                rows={4}
                className="bg-zinc-950/50 border-zinc-800 mt-1 resize-none"
              />
            </div>

            <div>
              <Label>Responsibilities (one per line)</Label>
              <Textarea
                value={formData.responsibilities}
                onChange={(e) => setFormData(prev => ({ ...prev, responsibilities: e.target.value }))}
                placeholder={"Build frontend features\nCollaborate with designers\nWrite clean code"}
                rows={4}
                className="bg-zinc-950/50 border-zinc-800 mt-1 resize-none"
              />
            </div>

            <div>
              <Label>Tags (comma separated)</Label>
              <Input
                value={formData.tags}
                onChange={(e) => setFormData(prev => ({ ...prev, tags: e.target.value }))}
                placeholder="React, Next.js, TypeScript"
                className="bg-zinc-950/50 border-zinc-800 mt-1"
              />
            </div>

            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.is_remote}
                  onChange={(e) => setFormData(prev => ({ ...prev, is_remote: e.target.checked }))}
                  className="w-4 h-4 rounded border-zinc-700 bg-zinc-950"
                />
                <span className="text-sm text-zinc-300">Remote Friendly</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.is_featured}
                  onChange={(e) => setFormData(prev => ({ ...prev, is_featured: e.target.checked }))}
                  className="w-4 h-4 rounded border-zinc-700 bg-zinc-950"
                />
                <span className="text-sm text-zinc-300">Featured Job</span>
              </label>
            </div>

            <DialogFooter className="flex gap-2 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowJobFormDialog(false)}
                disabled={submitting}
                className="border-zinc-700"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={submitting}
                className="bg-[#00d4aa] hover:bg-[#00b894]"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Check className="w-4 h-4 mr-2" />
                    {editingJob ? 'Update Job' : 'Create Job'}
                  </>
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={showApplicationDialog} onOpenChange={setShowApplicationDialog}>
        <DialogContent className="bg-zinc-900 border-zinc-800 text-zinc-100 max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-[#00d4aa]">
              Application Details
            </DialogTitle>
            <DialogDescription className="text-zinc-400">
              Complete information about this application
            </DialogDescription>
          </DialogHeader>

          {selectedApplication && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <p className="text-xs text-zinc-500 mb-1">Full Name</p>
                  <p className="text-sm text-zinc-200">{selectedApplication.full_name}</p>
                </div>
                <div className="p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <p className="text-xs text-zinc-500 mb-1">Email</p>
                  <p className="text-sm text-zinc-200">{selectedApplication.email}</p>
                </div>
                <div className="p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <p className="text-xs text-zinc-500 mb-1">Phone</p>
                  <p className="text-sm text-zinc-200">{selectedApplication.phone}</p>
                </div>
                <div className="p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <p className="text-xs text-zinc-500 mb-1">Location</p>
                  <p className="text-sm text-zinc-200">{selectedApplication.location || 'Not provided'}</p>
                </div>
                <div className="p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <p className="text-xs text-zinc-500 mb-1">Position</p>
                  <p className="text-sm text-zinc-200">{selectedApplication.applied_position || 'Open Application'}</p>
                </div>
                <div className="p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <p className="text-xs text-zinc-500 mb-1">Years of Experience</p>
                  <p className="text-sm text-zinc-200">{selectedApplication.years_of_experience || 'Not specified'}</p>
                </div>
                <div className="p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <p className="text-xs text-zinc-500 mb-1">Current Company</p>
                  <p className="text-sm text-zinc-200">{selectedApplication.current_company || 'Not provided'}</p>
                </div>
                <div className="p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <p className="text-xs text-zinc-500 mb-1">Current Position</p>
                  <p className="text-sm text-zinc-200">{selectedApplication.current_position || 'Not provided'}</p>
                </div>
                <div className="p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <p className="text-xs text-zinc-500 mb-1">Education</p>
                  <p className="text-sm text-zinc-200">{selectedApplication.education || 'Not provided'}</p>
                </div>
                <div className="p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <p className="text-xs text-zinc-500 mb-1">Expected Salary</p>
                  <p className="text-sm text-zinc-200">{selectedApplication.expected_salary || 'Not specified'}</p>
                </div>
                <div className="p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <p className="text-xs text-zinc-500 mb-1">Notice Period</p>
                  <p className="text-sm text-zinc-200">{selectedApplication.notice_period || 'Not specified'}</p>
                </div>
                <div className="p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <p className="text-xs text-zinc-500 mb-1">Applied Date</p>
                  <p className="text-sm text-zinc-200">{new Date(selectedApplication.created_at).toLocaleString()}</p>
                </div>
              </div>

              {selectedApplication.linkedin_url && (
                <div className="p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <p className="text-xs text-zinc-500 mb-1">LinkedIn</p>
                  <a href={selectedApplication.linkedin_url} target="_blank" rel="noopener noreferrer" className="text-sm text-[#00d4aa] hover:underline">
                    {selectedApplication.linkedin_url}
                  </a>
                </div>
              )}

              {selectedApplication.portfolio_url && (
                <div className="p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <p className="text-xs text-zinc-500 mb-1">Portfolio</p>
                  <a href={selectedApplication.portfolio_url} target="_blank" rel="noopener noreferrer" className="text-sm text-[#00d4aa] hover:underline">
                    {selectedApplication.portfolio_url}
                  </a>
                </div>
              )}

              {selectedApplication.github_url && (
                <div className="p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <p className="text-xs text-zinc-500 mb-1">GitHub</p>
                  <a href={selectedApplication.github_url} target="_blank" rel="noopener noreferrer" className="text-sm text-[#00d4aa] hover:underline">
                    {selectedApplication.github_url}
                  </a>
                </div>
              )}

              {selectedApplication.cover_letter && (
                <div className="p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <p className="text-xs text-zinc-500 mb-2">Cover Letter</p>
                  <p className="text-sm text-zinc-200 whitespace-pre-wrap">{selectedApplication.cover_letter}</p>
                </div>
              )}

              <div className="p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                <p className="text-xs text-zinc-500 mb-2">Resume</p>
                <a
                  href={selectedApplication.resume_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#00d4aa] hover:bg-[#00b894] text-black rounded-lg transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </a>
              </div>

              <DialogFooter className="flex gap-2 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setShowApplicationDialog(false)}
                  className="border-zinc-700"
                >
                  Close
                </Button>
                <Button
                  onClick={() => handleUpdateApplicationStatus(selectedApplication.id, 'shortlisted')}
                  className="bg-green-600 hover:bg-green-700"
                >
                  <Check className="w-4 h-4 mr-2" />
                  Shortlist
                </Button>
                <Button
                  onClick={() => handleUpdateApplicationStatus(selectedApplication.id, 'rejected')}
                  variant="destructive"
                >
                  <X className="w-4 h-4 mr-2" />
                  Reject
                </Button>
              </DialogFooter>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}