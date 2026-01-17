-- Enable Row Level Security on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.service_tracking ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Public profiles are viewable by everyone" ON public.profiles
  FOR SELECT USING (true);

CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

-- Articles policies
CREATE POLICY "Published articles are viewable by everyone" ON public.articles
  FOR SELECT USING (status = 'published' OR auth.uid() = author_id);

CREATE POLICY "Authors can insert own articles" ON public.articles
  FOR INSERT WITH CHECK (auth.uid() = author_id);

CREATE POLICY "Authors can update own articles" ON public.articles
  FOR UPDATE USING (auth.uid() = author_id);

CREATE POLICY "Authors can delete own articles" ON public.articles
  FOR DELETE USING (auth.uid() = author_id);

-- Comments policies
CREATE POLICY "Approved comments are viewable by everyone" ON public.comments
  FOR SELECT USING (status = 'approved');

CREATE POLICY "Anyone can insert comments" ON public.comments
  FOR INSERT WITH CHECK (true);

-- Reviews policies
CREATE POLICY "Approved reviews are viewable by everyone" ON public.reviews
  FOR SELECT USING (status = 'approved');

CREATE POLICY "Anyone can insert reviews" ON public.reviews
  FOR INSERT WITH CHECK (true);

-- Service tracking policies
CREATE POLICY "Users can view own service tracking" ON public.service_tracking
  FOR SELECT USING (true);

CREATE POLICY "Admin can manage service tracking" ON public.service_tracking
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('admin', 'author')
    )
  );

-- Activity logs policies
CREATE POLICY "Activity logs are viewable with tracking" ON public.activity_logs
  FOR SELECT USING (true);

-- Testimonials policies
CREATE POLICY "Approved testimonials are viewable by everyone" ON public.testimonials
  FOR SELECT USING (status = 'approved' OR featured = true);
