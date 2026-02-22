# HamLearning Database Schema

## Supabase Project
- **URL:** https://svteqzvrpewedkhsmpdk.supabase.co
- **Database:** PostgreSQL

---

## Existing Tables

### 1. auth.users (Built-in Supabase Auth)
Automatically created by Supabase for authentication.

**Columns:**
- `id` (uuid, primary key)
- `email` (text)
- `encrypted_password` (text)
- `created_at` (timestamp)
- `updated_at` (timestamp)

---

## Tables to Create

### 2. user_profiles
Extended user information beyond authentication.

```sql
CREATE TABLE user_profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  role TEXT CHECK (role IN ('student', 'teacher')),
  department TEXT,
  year_level INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id)
);

-- Enable RLS
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

-- Policy: Users can view their own profile
CREATE POLICY "Users can view own profile"
  ON user_profiles FOR SELECT
  USING (auth.uid() = user_id);

-- Policy: Users can update their own profile
CREATE POLICY "Users can update own profile"
  ON user_profiles FOR UPDATE
  USING (auth.uid() = user_id);

-- Policy: Users can insert their own profile
CREATE POLICY "Users can insert own profile"
  ON user_profiles FOR INSERT
  WITH CHECK (auth.uid() = user_id);
```

---

### 3. tasks (Module 3: Task Management)

```sql
CREATE TABLE tasks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  priority TEXT CHECK (priority IN ('low', 'medium', 'high')) DEFAULT 'medium',
  status TEXT CHECK (status IN ('todo', 'in_progress', 'done')) DEFAULT 'todo',
  deadline TIMESTAMP WITH TIME ZONE,
  category TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Users can view own tasks"
  ON tasks FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own tasks"
  ON tasks FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own tasks"
  ON tasks FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own tasks"
  ON tasks FOR DELETE
  USING (auth.uid() = user_id);

-- Index for better performance
CREATE INDEX tasks_user_id_idx ON tasks(user_id);
CREATE INDEX tasks_deadline_idx ON tasks(deadline);
```

---

### 4. schedules (Module 4: Calendar & Scheduling)

```sql
CREATE TABLE schedules (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  start_time TIMESTAMP WITH TIME ZONE NOT NULL,
  end_time TIMESTAMP WITH TIME ZONE NOT NULL,
  category TEXT,
  recurrence TEXT CHECK (recurrence IN ('none', 'daily', 'weekly', 'monthly')),
  color TEXT DEFAULT '#3b82f6',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE schedules ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Users can view own schedules"
  ON schedules FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own schedules"
  ON schedules FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own schedules"
  ON schedules FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own schedules"
  ON schedules FOR DELETE
  USING (auth.uid() = user_id);

-- Indexes
CREATE INDEX schedules_user_id_idx ON schedules(user_id);
CREATE INDEX schedules_start_time_idx ON schedules(start_time);
```

---

### 5. wellness_logs (Module 5: Wellness Tracker)

```sql
CREATE TABLE wellness_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  study_duration INTEGER DEFAULT 0, -- in minutes
  break_duration INTEGER DEFAULT 0, -- in minutes
  mood TEXT CHECK (mood IN ('great', 'good', 'okay', 'stressed', 'burned_out')),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE wellness_logs ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Users can view own wellness logs"
  ON wellness_logs FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own wellness logs"
  ON wellness_logs FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own wellness logs"
  ON wellness_logs FOR UPDATE
  USING (auth.uid() = user_id);

-- Index
CREATE INDEX wellness_logs_user_date_idx ON wellness_logs(user_id, date);
```

---

### 6. break_settings (Module 5: Break Reminders)

```sql
CREATE TABLE break_settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  study_interval INTEGER DEFAULT 25, -- minutes
  break_interval INTEGER DEFAULT 5, -- minutes
  long_break_interval INTEGER DEFAULT 15, -- minutes
  sessions_before_long_break INTEGER DEFAULT 4,
  enabled BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id)
);

-- Enable RLS
ALTER TABLE break_settings ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Users can view own break settings"
  ON break_settings FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own break settings"
  ON break_settings FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own break settings"
  ON break_settings FOR INSERT
  WITH CHECK (auth.uid() = user_id);
```

---

### 7. learning_materials (Module 7: Teacher Dashboard)

```sql
CREATE TABLE learning_materials (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  teacher_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  file_url TEXT,
  file_type TEXT,
  subject TEXT,
  uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE learning_materials ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Teachers can manage own materials"
  ON learning_materials FOR ALL
  USING (auth.uid() = teacher_id);

CREATE POLICY "Students can view all materials"
  ON learning_materials FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_id = auth.uid() AND role = 'student'
    )
  );

-- Index
CREATE INDEX learning_materials_teacher_idx ON learning_materials(teacher_id);
```

---

### 8. student_submissions (Module 7: Teacher Dashboard)

```sql
CREATE TABLE student_submissions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  task_id UUID REFERENCES tasks(id) ON DELETE CASCADE,
  material_id UUID REFERENCES learning_materials(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  description TEXT,
  file_url TEXT,
  status TEXT CHECK (status IN ('pending', 'submitted', 'graded')) DEFAULT 'pending',
  grade NUMERIC(5, 2),
  feedback TEXT,
  submitted_at TIMESTAMP WITH TIME ZONE,
  graded_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE student_submissions ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Students can manage own submissions"
  ON student_submissions FOR ALL
  USING (auth.uid() = student_id);

CREATE POLICY "Teachers can view all submissions"
  ON student_submissions FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_id = auth.uid() AND role = 'teacher'
    )
  );

CREATE POLICY "Teachers can update submissions (grading)"
  ON student_submissions FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_id = auth.uid() AND role = 'teacher'
    )
  );

-- Indexes
CREATE INDEX submissions_student_idx ON student_submissions(student_id);
CREATE INDEX submissions_task_idx ON student_submissions(task_id);
```

---

## Setup Instructions

### Run All Table Creation Scripts

1. Go to Supabase SQL Editor:
   https://supabase.com/dashboard/project/svteqzvrpewedkhsmpdk/sql

2. Copy and paste each table creation script above

3. Run them one by one

4. Verify tables in Table Editor:
   https://supabase.com/dashboard/project/svteqzvrpewedkhsmpdk/editor

---

## Sample Queries

### Insert a task
```javascript
const { data, error } = await supabase
  .from('tasks')
  .insert([{
    user_id: user.id,
    title: 'Complete homework',
    priority: 'high',
    deadline: '2026-02-25T23:59:00'
  }])
```

### Fetch user's tasks
```javascript
const { data, error } = await supabase
  .from('tasks')
  .select('*')
  .eq('user_id', user.id)
  .order('deadline', { ascending: true })
```

### Update task status
```javascript
const { error } = await supabase
  .from('tasks')
  .update({ status: 'done' })
  .eq('id', taskId)
  .eq('user_id', user.id)
```
