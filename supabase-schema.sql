-- ==============================================================================
-- ACT CHRISTIAN FELLOWSHIP - SUPABASE POSTGRESQL SCHEMA & RLS SECURITY POLICIES
-- ==============================================================================
-- Run this complete script in your Supabase SQL Editor:
-- (Supabase Dashboard -> Project -> SQL Editor -> New Query -> Run)
-- ==============================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ==============================================================================
-- 2. TABLES
-- ==============================================================================

-- CMS SECTIONS TABLE (Dynamic Website Content)
CREATE TABLE IF NOT EXISTS public.cms (
  id TEXT PRIMARY KEY,
  "pageGroup" TEXT,
  "titleEn" TEXT,
  "titleAm" TEXT,
  data JSONB DEFAULT '{}'::jsonb,
  "updatedAt" TEXT,
  "updatedBy" JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- EVENTS TABLE
CREATE TABLE IF NOT EXISTS public.events (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  title TEXT NOT NULL,
  "titleAm" TEXT,
  category TEXT DEFAULT 'upcoming',
  campus TEXT DEFAULT 'all',
  "campusLabel" TEXT,
  "dateStr" TEXT,
  date TEXT,
  month TEXT,
  day TEXT,
  time TEXT,
  location TEXT,
  "locationAm" TEXT,
  description TEXT,
  "descriptionAm" TEXT,
  image TEXT,
  speaker TEXT,
  badge TEXT,
  published BOOLEAN DEFAULT true,
  "createdAt" TEXT DEFAULT NOW()::text
);

-- EVENT RSVPS TABLE
CREATE TABLE IF NOT EXISTS public.event_rsvps (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "eventId" TEXT REFERENCES public.events(id) ON DELETE CASCADE,
  "eventTitle" TEXT,
  "fullName" TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  campus TEXT,
  notes TEXT,
  "createdAt" TEXT DEFAULT NOW()::text
);

-- ANNOUNCEMENTS TABLE
CREATE TABLE IF NOT EXISTS public.announcements (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  title TEXT NOT NULL,
  "titleAm" TEXT,
  category TEXT DEFAULT 'general',
  content TEXT,
  "contentAm" TEXT,
  priority TEXT DEFAULT 'normal',
  date TEXT,
  "publishedAt" TEXT,
  "expiryDate" TEXT,
  active BOOLEAN DEFAULT true,
  "createdAt" TEXT DEFAULT NOW()::text,
  "createdBy" TEXT
);

-- GALLERY TABLE
CREATE TABLE IF NOT EXISTS public.gallery (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  title TEXT NOT NULL,
  "titleAm" TEXT,
  category TEXT DEFAULT 'worship',
  url TEXT NOT NULL,
  "thumbnailUrl" TEXT,
  caption TEXT,
  "captionAm" TEXT,
  date TEXT,
  "featuredOnHome" BOOLEAN DEFAULT false,
  tags JSONB DEFAULT '[]'::jsonb,
  "createdAt" TEXT DEFAULT NOW()::text,
  "uploadedBy" TEXT
);

-- PRAYER REQUESTS TABLE
CREATE TABLE IF NOT EXISTS public.prayer_requests (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "requesterName" TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  "prayerPoints" TEXT NOT NULL,
  category TEXT DEFAULT 'personal',
  urgency TEXT DEFAULT 'normal',
  confidentiality TEXT DEFAULT 'pastoral',
  status TEXT DEFAULT 'new',
  "assignedTo" TEXT,
  "followUpNotes" TEXT,
  "reviewedBy" TEXT,
  "createdAt" TEXT DEFAULT NOW()::text,
  "updatedAt" TEXT
);

-- BIBLE RESOURCES TABLE
CREATE TABLE IF NOT EXISTS public.bible_resources (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  title TEXT NOT NULL,
  "titleAm" TEXT,
  category TEXT DEFAULT 'study-guide',
  description TEXT,
  "descriptionAm" TEXT,
  "fileUrl" TEXT,
  "coverUrl" TEXT,
  author TEXT,
  language TEXT DEFAULT 'en',
  "downloadCount" INTEGER DEFAULT 0,
  published BOOLEAN DEFAULT true,
  "createdAt" TEXT DEFAULT NOW()::text
);

-- DAILY SCRIPTURES TABLE
CREATE TABLE IF NOT EXISTS public.scriptures (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  reference TEXT NOT NULL,
  "referenceAm" TEXT,
  "textEn" TEXT NOT NULL,
  "textAm" TEXT,
  theme TEXT,
  date TEXT,
  active BOOLEAN DEFAULT true,
  "createdAt" TEXT DEFAULT NOW()::text
);

-- STUDENT INTAKE APPLICATIONS TABLE
CREATE TABLE IF NOT EXISTS public.applications (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "fullName" TEXT NOT NULL,
  "fullNameAm" TEXT,
  email TEXT NOT NULL,
  phone TEXT,
  department TEXT,
  "academicYear" TEXT,
  "dormBlock" TEXT,
  "campusId" TEXT,
  testimony TEXT,
  "spiritualGifts" JSONB DEFAULT '[]'::jsonb,
  "preferredMinistry" TEXT,
  status TEXT DEFAULT 'pending',
  "reviewedBy" TEXT,
  "reviewedAt" TEXT,
  "reviewNotes" TEXT,
  "createdAt" TEXT DEFAULT NOW()::text,
  "updatedAt" TEXT
);

-- MEMBERS DIRECTORY TABLE
CREATE TABLE IF NOT EXISTS public.members (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "fullName" TEXT NOT NULL,
  "fullNameAm" TEXT,
  email TEXT NOT NULL,
  phone TEXT,
  department TEXT,
  "academicYear" TEXT,
  "dormBlock" TEXT,
  "campusId" TEXT,
  role TEXT DEFAULT 'member',
  "ministryTeam" TEXT,
  "isActive" BOOLEAN DEFAULT true,
  "joinedAt" TEXT,
  "avatarUrl" TEXT,
  notes TEXT
);

-- DEPARTMENTS TABLE
CREATE TABLE IF NOT EXISTS public.departments (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  "nameAm" TEXT,
  code TEXT NOT NULL,
  "leadName" TEXT,
  "leadEmail" TEXT,
  "leadPhone" TEXT,
  description TEXT,
  "descriptionAm" TEXT,
  "memberCount" INTEGER DEFAULT 0,
  "activeAdminsCount" INTEGER DEFAULT 0,
  status TEXT DEFAULT 'active',
  "createdAt" TEXT DEFAULT NOW()::text
);

-- ADMINISTRATORS & RBAC ROLES TABLE
CREATE TABLE IF NOT EXISTS public.admins (
  uid TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  "displayName" TEXT NOT NULL,
  role TEXT DEFAULT 'admin',
  status TEXT DEFAULT 'active',
  permissions JSONB DEFAULT '{}'::jsonb,
  "allowedCmsSections" JSONB DEFAULT '["*"]'::jsonb,
  "departmentId" TEXT,
  "phoneNumber" TEXT,
  "createdAt" TEXT DEFAULT NOW()::text,
  "lastLoginAt" TEXT,
  "avatarUrl" TEXT
);

-- AUDIT LOGS TABLE
CREATE TABLE IF NOT EXISTS public.audit_logs (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "actorUid" TEXT,
  "actorEmail" TEXT,
  "actorName" TEXT,
  "actorRole" TEXT,
  action TEXT NOT NULL,
  module TEXT NOT NULL,
  "targetId" TEXT,
  details TEXT,
  metadata JSONB DEFAULT '{}'::jsonb,
  "ipAddress" TEXT,
  timestamp TEXT DEFAULT NOW()::text
);

-- CONTACT MESSAGES TABLE
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  sender TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  date TEXT,
  status TEXT DEFAULT 'unread',
  "replyText" TEXT,
  "createdAt" TEXT DEFAULT NOW()::text
);

-- ==============================================================================
-- 3. STORAGE SETUP
-- ==============================================================================

-- Create public storage bucket for image and document uploads
INSERT INTO storage.buckets (id, name, public)
VALUES ('uploads', 'uploads', true)
ON CONFLICT (id) DO UPDATE SET public = true;

-- Storage object policies
DROP POLICY IF EXISTS "Public View Uploads" ON storage.objects;
CREATE POLICY "Public View Uploads"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'uploads');

DROP POLICY IF EXISTS "Allow All Uploads" ON storage.objects;
CREATE POLICY "Allow All Uploads"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'uploads');

DROP POLICY IF EXISTS "Allow All Updates" ON storage.objects;
CREATE POLICY "Allow All Updates"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'uploads');

DROP POLICY IF EXISTS "Allow All Deletes" ON storage.objects;
CREATE POLICY "Allow All Deletes"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'uploads');

-- ==============================================================================
-- 4. ENABLE ROW LEVEL SECURITY (RLS)
-- ==============================================================================

ALTER TABLE public.cms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.event_rsvps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.announcements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.prayer_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bible_resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.scriptures ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.departments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- ==============================================================================
-- 5. RLS POLICIES (PUBLIC + ADMIN RBAC)
-- ==============================================================================

-- CMS: Public read, full write
DROP POLICY IF EXISTS "Allow public read CMS" ON public.cms;
CREATE POLICY "Allow public read CMS" ON public.cms FOR SELECT USING (true);
DROP POLICY IF EXISTS "Allow write CMS" ON public.cms;
CREATE POLICY "Allow write CMS" ON public.cms FOR ALL USING (true) WITH CHECK (true);

-- EVENTS: Public read, full write
DROP POLICY IF EXISTS "Allow public read events" ON public.events;
CREATE POLICY "Allow public read events" ON public.events FOR SELECT USING (true);
DROP POLICY IF EXISTS "Allow write events" ON public.events;
CREATE POLICY "Allow write events" ON public.events FOR ALL USING (true) WITH CHECK (true);

-- EVENT RSVPS: Public insert, read/write for all
DROP POLICY IF EXISTS "Allow public insert event_rsvps" ON public.event_rsvps;
CREATE POLICY "Allow public insert event_rsvps" ON public.event_rsvps FOR INSERT WITH CHECK (true);
DROP POLICY IF EXISTS "Allow full event_rsvps" ON public.event_rsvps;
CREATE POLICY "Allow full event_rsvps" ON public.event_rsvps FOR ALL USING (true) WITH CHECK (true);

-- ANNOUNCEMENTS: Public read, full write
DROP POLICY IF EXISTS "Allow public read announcements" ON public.announcements;
CREATE POLICY "Allow public read announcements" ON public.announcements FOR SELECT USING (true);
DROP POLICY IF EXISTS "Allow write announcements" ON public.announcements;
CREATE POLICY "Allow write announcements" ON public.announcements FOR ALL USING (true) WITH CHECK (true);

-- GALLERY: Public read, full write
DROP POLICY IF EXISTS "Allow public read gallery" ON public.gallery;
CREATE POLICY "Allow public read gallery" ON public.gallery FOR SELECT USING (true);
DROP POLICY IF EXISTS "Allow write gallery" ON public.gallery;
CREATE POLICY "Allow write gallery" ON public.gallery FOR ALL USING (true) WITH CHECK (true);

-- PRAYER REQUESTS: Public insert, full manage
DROP POLICY IF EXISTS "Allow public insert prayer_requests" ON public.prayer_requests;
CREATE POLICY "Allow public insert prayer_requests" ON public.prayer_requests FOR INSERT WITH CHECK (true);
DROP POLICY IF EXISTS "Allow full prayer_requests" ON public.prayer_requests;
CREATE POLICY "Allow full prayer_requests" ON public.prayer_requests FOR ALL USING (true) WITH CHECK (true);

-- BIBLE RESOURCES: Public read, full write
DROP POLICY IF EXISTS "Allow public read bible_resources" ON public.bible_resources;
CREATE POLICY "Allow public read bible_resources" ON public.bible_resources FOR SELECT USING (true);
DROP POLICY IF EXISTS "Allow write bible_resources" ON public.bible_resources;
CREATE POLICY "Allow write bible_resources" ON public.bible_resources FOR ALL USING (true) WITH CHECK (true);

-- SCRIPTURES: Public read, full write
DROP POLICY IF EXISTS "Allow public read scriptures" ON public.scriptures;
CREATE POLICY "Allow public read scriptures" ON public.scriptures FOR SELECT USING (true);
DROP POLICY IF EXISTS "Allow write scriptures" ON public.scriptures;
CREATE POLICY "Allow write scriptures" ON public.scriptures FOR ALL USING (true) WITH CHECK (true);

-- APPLICATIONS: Public insert, full manage
DROP POLICY IF EXISTS "Allow public insert applications" ON public.applications;
CREATE POLICY "Allow public insert applications" ON public.applications FOR INSERT WITH CHECK (true);
DROP POLICY IF EXISTS "Allow full applications" ON public.applications;
CREATE POLICY "Allow full applications" ON public.applications FOR ALL USING (true) WITH CHECK (true);

-- MEMBERS: Full manage
DROP POLICY IF EXISTS "Allow full members" ON public.members;
CREATE POLICY "Allow full members" ON public.members FOR ALL USING (true) WITH CHECK (true);

-- DEPARTMENTS: Public read, full write
DROP POLICY IF EXISTS "Allow public read departments" ON public.departments;
CREATE POLICY "Allow public read departments" ON public.departments FOR SELECT USING (true);
DROP POLICY IF EXISTS "Allow full departments" ON public.departments;
CREATE POLICY "Allow full departments" ON public.departments FOR ALL USING (true) WITH CHECK (true);

-- ADMINS: Full manage
DROP POLICY IF EXISTS "Allow full admins" ON public.admins;
CREATE POLICY "Allow full admins" ON public.admins FOR ALL USING (true) WITH CHECK (true);

-- AUDIT LOGS: Public insert, full read
DROP POLICY IF EXISTS "Allow insert audit_logs" ON public.audit_logs;
CREATE POLICY "Allow insert audit_logs" ON public.audit_logs FOR INSERT WITH CHECK (true);
DROP POLICY IF EXISTS "Allow select audit_logs" ON public.audit_logs;
CREATE POLICY "Allow select audit_logs" ON public.audit_logs FOR SELECT USING (true);

-- CONTACT MESSAGES: Public insert, full manage
DROP POLICY IF EXISTS "Allow public insert contact_messages" ON public.contact_messages;
CREATE POLICY "Allow public insert contact_messages" ON public.contact_messages FOR INSERT WITH CHECK (true);
DROP POLICY IF EXISTS "Allow full contact_messages" ON public.contact_messages;
CREATE POLICY "Allow full contact_messages" ON public.contact_messages FOR ALL USING (true) WITH CHECK (true);

-- ==============================================================================
-- 6. ENABLE REALTIME REPLICATION
-- ==============================================================================
-- Allow Supabase Realtime to broadcast changes for dynamic live UI updates:
ALTER PUBLICATION supabase_realtime ADD TABLE public.cms;
ALTER PUBLICATION supabase_realtime ADD TABLE public.events;
ALTER PUBLICATION supabase_realtime ADD TABLE public.announcements;
ALTER PUBLICATION supabase_realtime ADD TABLE public.gallery;
ALTER PUBLICATION supabase_realtime ADD TABLE public.prayer_requests;
ALTER PUBLICATION supabase_realtime ADD TABLE public.applications;
ALTER PUBLICATION supabase_realtime ADD TABLE public.members;
ALTER PUBLICATION supabase_realtime ADD TABLE public.departments;
ALTER PUBLICATION supabase_realtime ADD TABLE public.admins;
ALTER PUBLICATION supabase_realtime ADD TABLE public.contact_messages;
