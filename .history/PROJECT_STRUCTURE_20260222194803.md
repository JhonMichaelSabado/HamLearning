# HamLearning - Project Structure & Module Division

## Project Modules

### Module 1: Authentication & User Management (COMPLETED)
**Files:**
- `src/components/Login.jsx`
- `src/components/Signup.jsx`
- `src/contexts/AuthContext.jsx`
- `src/lib/supabaseClient.js`

**Assigned to:** _____

**Status:** ✅ Complete

---

### Module 2: User Dashboard
**Files:**
- `src/components/Dashboard/UserDashboard.jsx`
- `src/components/Dashboard/DashboardStats.jsx`
- `src/components/Dashboard/QuickAccess.jsx`

**Features:**
- View tasks summary
- Display schedules overview
- Show wellness reminders
- Academic progress visualization
- Real-time monitoring interface

**Database Tables Needed:**
- `user_profiles`
- `dashboard_stats`

**Assigned to:** _____

---

### Module 3: Task Management System
**Files:**
- `src/components/Tasks/TaskList.jsx`
- `src/components/Tasks/TaskForm.jsx`
- `src/components/Tasks/TaskItem.jsx`
- `src/components/Tasks/TaskFilters.jsx`

**Features:**
- Create/Edit/Delete tasks
- Priority indicators (High, Medium, Low)
- Deadline tracking
- Task status (Todo, In Progress, Done)
- Categories/Tags
- Search and filter

**Database Tables Needed:**
- `tasks` (id, user_id, title, description, priority, deadline, status, created_at)

**Assigned to:** _____

---

### Module 4: Calendar & Scheduling Tool
**Files:**
- `src/components/Calendar/CalendarView.jsx`
- `src/components/Calendar/EventForm.jsx`
- `src/components/Calendar/SchedulePlanner.jsx`
- `src/components/Calendar/WeeklyView.jsx`

**Features:**
- Daily/Weekly/Monthly views
- Study schedule creation
- Event management
- Time allocation visualization
- Schedule export/import

**Database Tables Needed:**
- `schedules` (id, user_id, title, start_time, end_time, category, recurrence)

**Assigned to:** _____

---

### Module 5: Wellness & Burnout Prevention
**Files:**
- `src/components/Wellness/WellnessTracker.jsx`
- `src/components/Wellness/BreakReminder.jsx`
- `src/components/Wellness/SelfCarePrompts.jsx`
- `src/components/Wellness/StudyRestBalance.jsx`

**Features:**
- Break reminders (25-5 minute rule)
- Study session timer
- Rest tracking
- Wellness check-ins
- Burnout indicators
- Self-care suggestions

**Database Tables Needed:**
- `wellness_logs` (id, user_id, study_duration, break_duration, mood, date)
- `break_settings` (id, user_id, study_interval, break_interval, enabled)

**Assigned to:** _____

---

### Module 6: Accessibility (Text-to-Speech)
**Files:**
- `src/components/Accessibility/TextToSpeech.jsx`
- `src/hooks/useTextToSpeech.js`
- `src/components/Accessibility/AccessibilitySettings.jsx`

**Features:**
- Text-to-speech for all text content
- Voice speed control
- Voice selection
- Keyboard navigation
- High contrast mode
- Font size adjustment

**Dependencies:**
- Web Speech API / react-speech-kit

**Assigned to:** _____

---

### Module 7: Teacher Dashboard
**Files:**
- `src/components/Teacher/TeacherDashboard.jsx`
- `src/components/Teacher/MaterialUpload.jsx`
- `src/components/Teacher/StudentProgress.jsx`
- `src/components/Teacher/SubmissionTracker.jsx`

**Features:**
- Upload learning materials
- View student submissions
- Track student progress
- Announcement system
- Grade management

**Database Tables Needed:**
- `teacher_profiles` (id, user_id, subject, department)
- `learning_materials` (id, teacher_id, title, file_url, uploaded_at)
- `student_submissions` (id, student_id, task_id, file_url, submitted_at, grade)

**Assigned to:** _____

---

## Module Dependencies

```
Authentication (Module 1) 
    ↓
User Dashboard (Module 2) 
    ↓ (uses data from)
├── Task Management (Module 3)
├── Calendar (Module 4)
├── Wellness (Module 5)
└── Teacher Dashboard (Module 7)

Accessibility (Module 6) → Applied across all modules
```

## Work Order Recommendation

1. ✅ Authentication & User Management (DONE)
2. User Dashboard (Framework only)
3. Task Management System
4. Calendar & Scheduling
5. Wellness Tools
6. Teacher Dashboard
7. Accessibility Features (integrate throughout)
8. Integration & Testing
