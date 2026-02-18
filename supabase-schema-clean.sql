-- Supabase SQL Schema for Tuition App (Clean Version)
-- Use this if you get "already exists" errors

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create tables (IF NOT EXISTS handles existing tables)
CREATE TABLE IF NOT EXISTS users (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL CHECK (role IN ('student', 'teacher')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS students (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    student_id VARCHAR(50) UNIQUE NOT NULL,
    grade VARCHAR(50),
    status VARCHAR(50) DEFAULT 'Active' CHECK (status IN ('Active', 'Inactive')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS teachers (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    employee_id VARCHAR(50) UNIQUE NOT NULL,
    department VARCHAR(100),
    status VARCHAR(50) DEFAULT 'Active' CHECK (status IN ('Active', 'Inactive')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS notices (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS recordings (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    subject VARCHAR(100) NOT NULL,
    grade VARCHAR(50),
    url TEXT NOT NULL,
    duration VARCHAR(50),
    date DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS schedules (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    subject VARCHAR(100) NOT NULL,
    grade VARCHAR(50),
    date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME,
    teacher_id UUID REFERENCES teachers(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS doubts (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    student_id UUID REFERENCES students(id) ON DELETE CASCADE,
    question TEXT NOT NULL,
    answer TEXT,
    status VARCHAR(50) DEFAULT 'Open' CHECK (status IN ('Open', 'Resolved')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS submissions (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    student_id UUID REFERENCES students(id) ON DELETE CASCADE,
    test_id UUID REFERENCES schedules(id),
    content TEXT,
    file_url TEXT,
    grade VARCHAR(10),
    submitted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    graded_at TIMESTAMP WITH TIME ZONE
);

CREATE TABLE IF NOT EXISTS documents (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    subject VARCHAR(100),
    grade VARCHAR(50),
    url TEXT NOT NULL,
    file_type VARCHAR(50),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_students_user_id ON students(user_id);
CREATE INDEX IF NOT EXISTS idx_teachers_user_id ON teachers(user_id);
CREATE INDEX IF NOT EXISTS idx_doubts_student_id ON doubts(student_id);
CREATE INDEX IF NOT EXISTS idx_doubts_status ON doubts(status);
CREATE INDEX IF NOT EXISTS idx_submissions_student_id ON submissions(student_id);
CREATE INDEX IF NOT EXISTS idx_schedules_date ON schedules(date);
CREATE INDEX IF NOT EXISTS idx_recordings_subject ON recordings(subject);

-- Enable Row Level Security (RLS) - safe to run multiple times
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE teachers ENABLE ROW LEVEL SECURITY;
ALTER TABLE notices ENABLE ROW LEVEL SECURITY;
ALTER TABLE recordings ENABLE ROW LEVEL SECURITY;
ALTER TABLE schedules ENABLE ROW LEVEL SECURITY;
ALTER TABLE doubts ENABLE ROW LEVEL SECURITY;
ALTER TABLE submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist (safe to run multiple times)
DROP POLICY IF EXISTS "Enable read access for all users" ON users;
DROP POLICY IF EXISTS "Enable insert for all users" ON users;
DROP POLICY IF EXISTS "Enable update for all users" ON users;

DROP POLICY IF EXISTS "Enable read access for all students" ON students;
DROP POLICY IF EXISTS "Enable insert for all students" ON students;
DROP POLICY IF EXISTS "Enable update for all students" ON students;

DROP POLICY IF EXISTS "Enable read access for all teachers" ON teachers;
DROP POLICY IF EXISTS "Enable insert for all teachers" ON teachers;
DROP POLICY IF EXISTS "Enable update for all teachers" ON teachers;

DROP POLICY IF EXISTS "Enable read access for all notices" ON notices;
DROP POLICY IF EXISTS "Enable insert for all notices" ON notices;
DROP POLICY IF EXISTS "Enable update for all notices" ON notices;

DROP POLICY IF EXISTS "Enable read access for all recordings" ON recordings;
DROP POLICY IF EXISTS "Enable insert for all recordings" ON recordings;
DROP POLICY IF EXISTS "Enable update for all recordings" ON recordings;

DROP POLICY IF EXISTS "Enable read access for all schedules" ON schedules;
DROP POLICY IF EXISTS "Enable insert for all schedules" ON schedules;
DROP POLICY IF EXISTS "Enable update for all schedules" ON schedules;

DROP POLICY IF EXISTS "Enable read access for all doubts" ON doubts;
DROP POLICY IF EXISTS "Enable insert for all doubts" ON doubts;
DROP POLICY IF EXISTS "Enable update for all doubts" ON doubts;

DROP POLICY IF EXISTS "Enable read access for all submissions" ON submissions;
DROP POLICY IF EXISTS "Enable insert for all submissions" ON submissions;
DROP POLICY IF EXISTS "Enable update for all submissions" ON submissions;

DROP POLICY IF EXISTS "Enable read access for all documents" ON documents;
DROP POLICY IF EXISTS "Enable insert for all documents" ON documents;
DROP POLICY IF EXISTS "Enable update for all documents" ON documents;

-- Create new policies (safe to run multiple times since we dropped them first)
CREATE POLICY "Enable read access for all users" ON users FOR SELECT USING (true);
CREATE POLICY "Enable insert for all users" ON users FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable update for all users" ON users FOR UPDATE USING (true);

CREATE POLICY "Enable read access for all students" ON students FOR SELECT USING (true);
CREATE POLICY "Enable insert for all students" ON students FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable update for all students" ON students FOR UPDATE USING (true);

CREATE POLICY "Enable read access for all teachers" ON teachers FOR SELECT USING (true);
CREATE POLICY "Enable insert for all teachers" ON teachers FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable update for all teachers" ON teachers FOR UPDATE USING (true);

CREATE POLICY "Enable read access for all notices" ON notices FOR SELECT USING (true);
CREATE POLICY "Enable insert for all notices" ON notices FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable update for all notices" ON notices FOR UPDATE USING (true);

CREATE POLICY "Enable read access for all recordings" ON recordings FOR SELECT USING (true);
CREATE POLICY "Enable insert for all recordings" ON recordings FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable update for all recordings" ON recordings FOR UPDATE USING (true);

CREATE POLICY "Enable read access for all schedules" ON schedules FOR SELECT USING (true);
CREATE POLICY "Enable insert for all schedules" ON schedules FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable update for all schedules" ON schedules FOR UPDATE USING (true);

CREATE POLICY "Enable read access for all doubts" ON doubts FOR SELECT USING (true);
CREATE POLICY "Enable insert for all doubts" ON doubts FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable update for all doubts" ON doubts FOR UPDATE USING (true);

CREATE POLICY "Enable read access for all submissions" ON submissions FOR SELECT USING (true);
CREATE POLICY "Enable insert for all submissions" ON submissions FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable update for all submissions" ON submissions FOR UPDATE USING (true);

CREATE POLICY "Enable read access for all documents" ON documents FOR SELECT USING (true);
CREATE POLICY "Enable insert for all documents" ON documents FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable update for all documents" ON documents FOR UPDATE USING (true);
