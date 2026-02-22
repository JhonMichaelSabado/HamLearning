# HamLearning - Development Guidelines

## Git Workflow for Team Collaboration

### Branch Structure
```
main (production)
  ↓
develop (integration)
  ↓
feature/module-name (individual work)
```

### Working on Your Module

#### 1. Create Your Feature Branch
```bash
git checkout develop
git pull origin develop
git checkout -b feature/[your-module-name]

# Examples:
# git checkout -b feature/task-management
# git checkout -b feature/calendar
# git checkout -b feature/wellness-tracker
```

#### 2. Work on Your Module
- Only modify files related to your module
- Test your module independently
- Commit frequently with clear messages

```bash
git add .
git commit -m "feat(task-management): add task creation form"
git commit -m "feat(task-management): add task list component"
```

#### 3. Keep Your Branch Updated
```bash
# Regularly sync with develop to avoid conflicts
git checkout develop
git pull origin develop
git checkout feature/[your-module-name]
git merge develop
```

#### 4. Push Your Work
```bash
git push origin feature/[your-module-name]
```

#### 5. Create Pull Request
- Go to GitHub repository
- Create Pull Request from your feature branch to `develop`
- Request review from team members
- Wait for approval before merging

---

## Module Isolation Strategy

### 1. Use Feature Flags (Recommended)
Create a configuration file to enable/disable modules:

**File: `src/config/features.js`**
```javascript
export const FEATURES = {
  TASK_MANAGEMENT: true,
  CALENDAR: false,
  WELLNESS: false,
  TEACHER_DASHBOARD: false,
  ACCESSIBILITY: false,
}
```

### 2. Separate Routing
Each module has its own routes that can be enabled/disabled:

```javascript
// App.jsx
{FEATURES.TASK_MANAGEMENT && (
  <Route path="/tasks" element={<TaskManagement />} />
)}
```

### 3. Independent Components
- Each module should be self-contained
- Don't directly import components from other modules
- Use shared utilities from `src/utils/`
- Use shared hooks from `src/hooks/`

---

## Folder Structure Convention

```
src/
├── components/
│   ├── Auth/              (Module 1 - DONE)
│   │   ├── Login.jsx
│   │   └── Signup.jsx
│   ├── Dashboard/         (Module 2)
│   │   ├── UserDashboard.jsx
│   │   └── DashboardStats.jsx
│   ├── Tasks/             (Module 3)
│   │   ├── TaskList.jsx
│   │   ├── TaskForm.jsx
│   │   └── TaskItem.jsx
│   ├── Calendar/          (Module 4)
│   ├── Wellness/          (Module 5)
│   ├── Accessibility/     (Module 6)
│   └── Teacher/           (Module 7)
├── contexts/
│   ├── AuthContext.jsx
│   └── [ModuleName]Context.jsx
├── hooks/
│   └── use[ModuleName].js
├── utils/
│   └── [shared utilities]
└── lib/
    └── supabaseClient.js
```

---

## Database Setup Checklist

### Before Starting Your Module

1. **Design Your Tables**
   - List all tables needed
   - Define columns and types
   - Identify relationships

2. **Create Tables in Supabase**
   - Go to: https://supabase.com/dashboard/project/svteqzvrpewedkhsmpdk/editor
   - Use SQL Editor to create tables
   - Enable Row Level Security (RLS)

3. **Set Up RLS Policies**
   - Users can only access their own data
   - Teachers can access student data

4. **Document Your Schema**
   - Add to `DATABASE_SCHEMA.md`
   - Include sample queries

---

## Testing Your Module

### 1. Local Testing
```bash
npm run dev
```
Navigate to your module's route and test all features

### 2. Check for Errors
- Open browser console (F12)
- Check for JavaScript errors
- Verify API calls to Supabase

### 3. Test with Other Modules Disabled
- Set your module's feature flag to `true`
- Set others to `false`
- Ensure your module works independently

---

## Code Style Guidelines

### 1. Component Naming
- Use PascalCase: `TaskList.jsx`
- One component per file
- Default export

### 2. Consistent Styling
- Use inline styles for now (will refactor later)
- Keep styling simple and clean
- Focus on functionality first

### 3. State Management
- Use React Context for module-specific state
- Don't pollute global state
- Use custom hooks for complex logic

### 4. Error Handling
```javascript
try {
  const { data, error } = await supabase.from('table').select()
  if (error) throw error
  // Handle data
} catch (error) {
  console.error('Error:', error.message)
  setError(error.message)
}
```

---

## Communication

### Daily Standup Questions
1. What did you complete yesterday?
2. What will you work on today?
3. Any blockers or dependencies?

### Merge Conflicts
- Communicate before merging
- Review each other's code
- Ask for help if stuck

### Documentation
- Comment complex logic
- Update README if needed
- Document API endpoints used

---

## Common Pitfalls to Avoid

❌ **DON'T:**
- Modify files in other modules
- Commit directly to `main` or `develop`
- Push without testing
- Hardcode user IDs or sensitive data
- Skip RLS policies

✅ **DO:**
- Test your module thoroughly
- Write clear commit messages
- Ask for code reviews
- Keep your branch updated
- Document your work

---

## Getting Help

1. Check existing documentation
2. Review completed modules for examples
3. Ask in group chat
4. Request code review from teammates
5. Test incrementally - don't wait until everything is done
