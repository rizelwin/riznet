-- Enable RLS untuk semua tabel
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE page_feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- Profiles: Users can read own, admins can read all
CREATE POLICY "Users can view own profile"
ON profiles FOR SELECT
TO authenticated
USING (auth.uid() = id);

CREATE POLICY "Admins can view all profiles"
ON profiles FOR SELECT
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM profiles p
    WHERE p.id = auth.uid() 
    AND (p.role = 'admin' OR p.role = 'super_admin')
  )
);

-- Service bookings: Users can view own, admins can view all
CREATE POLICY "Users can view own service bookings"
ON service_bookings FOR SELECT
TO authenticated
USING (
  user_id = auth.uid() 
  OR EXISTS (
    SELECT 1 FROM profiles p
    WHERE p.id = auth.uid() 
    AND (p.role = 'admin' OR p.role = 'super_admin')
  )
);

CREATE POLICY "Anyone can create service bookings"
ON service_bookings FOR INSERT
TO authenticated
WITH CHECK (true);

-- Reviews: Public read, authenticated insert
CREATE POLICY "Reviews are viewable by everyone"
ON reviews FOR SELECT
USING (is_deleted = false);

CREATE POLICY "Authenticated users can create reviews"
ON reviews FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

-- Comments: Public read approved, authenticated insert
CREATE POLICY "Approved comments are viewable by everyone"
ON comments FOR SELECT
USING (is_approved = true AND is_deleted = false AND is_spam = false);

CREATE POLICY "Authenticated users can create comments"
ON comments FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

-- Subscribers: Public insert, admin read
CREATE POLICY "Anyone can subscribe"
ON subscribers FOR INSERT
TO anon, authenticated
WITH CHECK (true);

CREATE POLICY "Admins can view all subscribers"
ON subscribers FOR SELECT
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM profiles p
    WHERE p.id = auth.uid() 
    AND (p.role = 'admin' OR p.role = 'super_admin')
  )
);

-- Feedback: Authenticated insert
CREATE POLICY "Authenticated users can create feedback"
ON page_feedback FOR INSERT
TO authenticated
WITH CHECK (true);

-- Notifications: Users can view own
CREATE POLICY "Users can view own notifications"
ON notifications FOR SELECT
TO authenticated
USING (target_user_id = auth.uid());

CREATE POLICY "Users can update own notifications"
ON notifications FOR UPDATE
TO authenticated
USING (target_user_id = auth.uid());