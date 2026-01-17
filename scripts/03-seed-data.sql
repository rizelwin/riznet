-- Insert sample articles
INSERT INTO public.articles (slug, title, excerpt, content, category, tags, status, published_at, views) VALUES
('cara-merawat-laptop-agar-awet', 'Cara Merawat Laptop Agar Awet dan Tahan Lama', 'Tips dan trik merawat laptop agar tetap awet dan performa optimal', 'Konten artikel lengkap tentang cara merawat laptop...', 'Tips', ARRAY['laptop', 'maintenance', 'tips'], 'published', NOW(), 1250),
('perbedaan-ssd-dan-hdd', 'Perbedaan SSD dan HDD: Mana yang Lebih Baik?', 'Panduan lengkap memilih storage yang tepat untuk kebutuhan Anda', 'Konten artikel lengkap tentang perbedaan SSD dan HDD...', 'Hardware', ARRAY['ssd', 'hdd', 'storage'], 'published', NOW(), 980),
('cara-membersihkan-laptop-dengan-benar', 'Cara Membersihkan Laptop dengan Benar dan Aman', 'Langkah-langkah membersihkan laptop tanpa merusak komponen', 'Konten artikel lengkap tentang cara membersihkan laptop...', 'Tips', ARRAY['cleaning', 'maintenance'], 'published', NOW(), 750);

-- Insert sample testimonials
INSERT INTO public.testimonials (author_name, author_title, content, rating, featured, status) VALUES
('Ahmad Fauzi', 'Mahasiswa', 'Service laptop sangat cepat dan profesional. Laptop saya yang mati total bisa hidup lagi dalam 2 hari!', 5, true, 'approved'),
('Siti Nurhaliza', 'Karyawan Swasta', 'Harga terjangkau, pelayanan ramah, hasil memuaskan. Sangat recommended!', 5, true, 'approved'),
('Budi Santoso', 'Pengusaha', 'Teknisi sangat ahli dan menjelaskan dengan detail masalah laptop saya. Terima kasih Riz.Net!', 5, false, 'approved');

-- Insert sample reviews
INSERT INTO public.reviews (author_name, author_email, rating, service_type, content, status) VALUES
('Rizki Pratama', 'rizki@example.com', 5, 'Perbaikan Laptop', 'Laptop saya yang overheat sekarang dingin lagi. Terima kasih!', 'approved'),
('Maya Sari', 'maya@example.com', 5, 'Upgrade SSD', 'Laptop jadi super cepat setelah upgrade SSD. Mantap!', 'approved'),
('Doni Hermawan', 'doni@example.com', 4, 'Install Ulang Windows', 'Pelayanan bagus, cuma agak lama prosesnya.', 'approved');
