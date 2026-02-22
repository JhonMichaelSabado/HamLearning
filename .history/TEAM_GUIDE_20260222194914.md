# Team Collaboration Guide - Quick Start

## 📋 For Each Team Member

### 1. Clone the Repository
```bash
git clone https://github.com/JhonMichaelSabado/HamLearning.git
cd HamLearning
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Create Your Feature Branch
```bash
git checkout develop
git checkout -b feature/[your-module-name]

# Examples:
# git checkout -b feature/task-management
# git checkout -b feature/calendar
# git checkout -b feature/wellness
# git checkout -b feature/teacher-dashboard
```

### 4. Enable Your Module
Edit `src/config/features.js` and set your module to `true`:
```javascript
export const FEATURES = {
  TASK_MANAGEMENT: true,  // <-- Set yours to true
  CALENDAR: false,
  WELLNESS: false,
  // ... others stay false
}
```

### 5. Start Development
```bash
npm run dev
```
Open http://localhost:5173

---

## 📁 Files You'll Work On

### Task Management (Module 3)
- Create folder: `src/components/Tasks/`
- Files: `TaskList.jsx`, `TaskForm.jsx`, `TaskItem.jsx`
- Context: `src/contexts/TaskContext.jsx`

### Calendar (Module 4)
- Create folder: `src/components/Calendar/`
- Files: `CalendarView.jsx`, `EventForm.jsx`, `SchedulePlanner.jsx`
- Context: `src/contexts/CalendarContext.jsx`

### Wellness (Module 5)
- Create folder: `src/components/Wellness/`
- Files: `WellnessTracker.jsx`, `BreakReminder.jsx`, `StudyRestBalance.jsx`
- Context: `src/contexts/WellnessContext.jsx`

### Teacher Dashboard (Module 7)
- Create folder: `src/components/Teacher/`
- Files: `TeacherDashboard.jsx`, `MaterialUpload.jsx`, `StudentProgress.jsx`
- Context: `src/contexts/TeacherContext.jsx`

---

## 🤖 Using AI Assistant

**Copy this prompt when starting work:**

See [AI_PROMPT_TEMPLATE.md](AI_PROMPT_TEMPLATE.md) for the complete prompt template.

**Key points to include:**
- Project: HamLearning (React + Vite + Supabase)
- Your module name
- What you're trying to build
- Request to follow existing code structure

---

## 💾 Committing Your Work

### Good Commit Messages
```bash
git add .
git commit -m "feat(tasks): add task creation form"
git commit -m "feat(tasks): implement task list with filters"
git commit -m "fix(tasks): resolve deadline display issue"
```

### Push Your Branch
```bash
git push origin feature/[your-module-name]
```

---

## 🔄 Keeping Your Branch Updated

```bash
# Every day before starting work:
git checkout develop
git pull origin develop
git checkout feature/[your-module-name]
git merge develop
```

---

## ✅ Creating a Pull Request

1. Push your branch to GitHub
2. Go to: https://github.com/JhonMichaelSabado/HamLearning
3. Click "Pull requests" → "New pull request"
4. Select: `develop` ← `feature/[your-module-name]`
5. Add description of what you built
6. Request review from team members
7. Wait for approval before merging

---

## 🚫 Common Mistakes to Avoid

❌ Don't modify files in other modules
❌ Don't commit directly to `main` or `develop`
❌ Don't push `.env` file (it's in .gitignore)
❌ Don't hardcode your user ID

✅ Only work in your module folder
✅ Test before committing
✅ Use feature flags
✅ Ask for help when stuck

---

## 📚 Documentation Files

Read these files to understand the project:

1. **[PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)** - All modules and features
2. **[DEVELOPMENT_GUIDE.md](DEVELOPMENT_GUIDE.md)** - Detailed development guidelines
3. **[DATABASE_SCHEMA.md](DATABASE_SCHEMA.md)** - Database tables and SQL scripts
4. **[AI_PROMPT_TEMPLATE.md](AI_PROMPT_TEMPLATE.md)** - Template for AI assistance

---

## 🆘 Getting Help

1. Check documentation files first
2. Look at completed auth module for examples
3. Ask in group chat
4. Request code review from teammates

---

## 📊 Module Status

- ✅ Module 1: Authentication (COMPLETED)
- ⏳ Module 2: User Dashboard (Not started)
- ⏳ Module 3: Task Management (Not started)
- ⏳ Module 4: Calendar (Not started)
- ⏳ Module 5: Wellness (Not started)
- ⏳ Module 6: Accessibility (Not started)
- ⏳ Module 7: Teacher Dashboard (Not started)
