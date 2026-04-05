-- SignBridge Demo Seed Data
-- Run AFTER schema.sql

-- NOTE: In a real app, user records must first be created via Supabase Auth.
-- These profile records use placeholder UUIDs for demo purposes.

-- Insert demo profiles
INSERT INTO profiles (id, full_name, email, role, school_name, created_at) VALUES
  ('00000000-0000-0000-0000-000000000001', 'Admin SignBridge', 'admin@signbridge.id', 'admin', 'SLB Pusat', '2024-01-01T00:00:00Z'),
  ('00000000-0000-0000-0000-000000000002', 'Ibu Sari Dewi', 'sari@signbridge.id', 'teacher', 'SLB Negeri 1 Jakarta', '2024-01-05T00:00:00Z'),
  ('00000000-0000-0000-0000-000000000003', 'Pak Budi Santoso', 'budi@signbridge.id', 'teacher', 'SLB Negeri 2 Bandung', '2024-01-06T00:00:00Z'),
  ('00000000-0000-0000-0000-000000000004', 'Andi Pratama', 'andi@signbridge.id', 'student', 'SLB Negeri 1 Jakarta', '2024-02-01T00:00:00Z'),
  ('00000000-0000-0000-0000-000000000005', 'Bela Nuraini', 'bela@signbridge.id', 'student', 'SLB Negeri 1 Jakarta', '2024-02-02T00:00:00Z'),
  ('00000000-0000-0000-0000-000000000006', 'Citra Lestari', 'citra@signbridge.id', 'student', 'SLB Negeri 2 Bandung', '2024-02-03T00:00:00Z'),
  ('00000000-0000-0000-0000-000000000007', 'Dian Permana', 'dian@signbridge.id', 'student', 'SLB Negeri 2 Bandung', '2024-02-04T00:00:00Z')
ON CONFLICT DO NOTHING;

-- Insert demo lessons
INSERT INTO lessons (id, teacher_id, title, description, subject, class_level, transcript, ai_summary, created_at) VALUES
  ('10000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000002', 'Operasi Penjumlahan dan Pengurangan', 'Belajar operasi dasar matematika', 'Matematika', 'Kelas 4', 'Halo teman-teman! Hari ini kita akan belajar...', 'Pelajaran ini membahas penjumlahan dan pengurangan bilangan.', '2024-03-01T08:00:00Z'),
  ('10000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000002', 'Mengenal Kosakata Bahasa Indonesia', 'Pembelajaran kosakata sehari-hari', 'Bahasa Indonesia', 'Kelas 3', 'Selamat belajar!', 'Pelajaran kosakata Bahasa Indonesia yang mencakup kata benda, kata kerja, dan kata sifat.', '2024-03-05T09:00:00Z'),
  ('10000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000003', 'Sistem Tata Surya', 'Mengenal planet-planet dalam tata surya', 'IPA', 'Kelas 5', 'Alam semesta sangat luas...', 'Pelajaran tentang tata surya yang membahas 8 planet dan matahari.', '2024-03-08T10:00:00Z'),
  ('10000000-0000-0000-0000-000000000004', '00000000-0000-0000-0000-000000000003', 'Keragaman Budaya Indonesia', 'Mengenal keberagaman suku dan budaya', 'IPS', 'Kelas 4', 'Indonesia adalah negara yang kaya...', 'Pelajaran IPS tentang keragaman budaya Indonesia.', '2024-03-10T11:00:00Z')
ON CONFLICT DO NOTHING;

-- Insert subtitles
INSERT INTO subtitles (lesson_id, start_time, end_time, text, simplified_text) VALUES
  ('10000000-0000-0000-0000-000000000001', 0, 5, 'Halo teman-teman, selamat datang di pelajaran matematika!', 'Halo! Kita belajar matematika.'),
  ('10000000-0000-0000-0000-000000000001', 5, 12, 'Hari ini kita akan belajar tentang penjumlahan dan pengurangan bilangan.', 'Kita belajar tambah dan kurang.'),
  ('10000000-0000-0000-0000-000000000001', 12, 20, 'Penjumlahan adalah menggabungkan dua bilangan atau lebih menjadi satu.', 'Penjumlahan = gabung angka.')
ON CONFLICT DO NOTHING;

-- Insert vocabulary terms
INSERT INTO vocabulary_terms (lesson_id, term, meaning) VALUES
  ('10000000-0000-0000-0000-000000000001', 'Penjumlahan', 'Operasi matematika untuk menggabungkan bilangan. Contoh: 2 + 3 = 5'),
  ('10000000-0000-0000-0000-000000000001', 'Pengurangan', 'Operasi matematika untuk mencari selisih bilangan. Contoh: 5 - 2 = 3'),
  ('10000000-0000-0000-0000-000000000003', 'Planet', 'Benda langit yang mengorbit matahari. Contoh: Bumi, Mars, Jupiter')
ON CONFLICT DO NOTHING;

-- Insert quizzes
INSERT INTO quizzes (lesson_id, question, option_a, option_b, option_c, option_d, correct_answer) VALUES
  ('10000000-0000-0000-0000-000000000001', 'Berapa hasil dari 7 + 5?', '10', '11', '12', '13', 'c'),
  ('10000000-0000-0000-0000-000000000001', 'Berapa hasil dari 15 - 8?', '5', '6', '7', '8', 'c'),
  ('10000000-0000-0000-0000-000000000003', 'Planet apakah yang paling dekat dengan Matahari?', 'Venus', 'Merkurius', 'Mars', 'Bumi', 'b')
ON CONFLICT DO NOTHING;
