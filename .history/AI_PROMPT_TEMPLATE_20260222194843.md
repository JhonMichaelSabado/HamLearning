# AI Prompt Template for HamLearning Development

## Copy and paste this prompt when starting a new AI chat session for your module

---

**CONTEXT:**

I'm working on HamLearning, an academic productivity web application built with:
- **Frontend:** React + Vite
- **Backend:** Supabase (PostgreSQL database + Authentication)
- **Deployment:** Vercel
- **Repository:** https://github.com/JhonMichaelSabado/HamLearning
- **Supabase Project:** https://svteqzvrpewedkhsmpdk.supabase.co

**PROJECT OVERVIEW:**
HamLearning is a comprehensive academic management system designed to help students organize their tasks, schedules, and wellness while providing tools for teachers to manage learning materials and track student progress.

**TECH STACK:**
- React 18+ with Hooks
- React Router for navigation
- Supabase for database and authentication
- Context API for state management
- Plain CSS/inline styles (will style later)

**AUTHENTICATION:**
- Already implemented using Supabase Auth
- User context available via `useAuth()` hook
- Protected routes configured
- Files: `src/contexts/AuthContext.jsx`, `src/components/Login.jsx`, `src/components/Signup.jsx`

---

**MY MODULE:**
I'm working on: **[MODULE NAME - e.g., Task Management System]**

**MODULE DESCRIPTION:**
[Describe what your module does - copy from PROJECT_STRUCTURE.md]

**FEATURES TO IMPLEMENT:**
- [Feature 1]
- [Feature 2]
- [Feature 3]

**DATABASE TABLES NEEDED:**
- [Table 1 with columns]
- [Table 2 with columns]

---

**REQUIREMENTS:**

1. **Follow existing code structure:**
   - Components in `src/components/[ModuleName]/`
   - Context in `src/contexts/[ModuleName]Context.jsx`
   - Use Supabase client from `src/lib/supabaseClient.js`
   - Import auth: `import { useAuth } from '../contexts/AuthContext'`

2. **Code style:**
   - Functional components with hooks
   - Clean, simple design (plain styling for now)
   - Error handling for all API calls
   - Loading states for async operations

3. **Database:**
   - Create tables with Row Level Security (RLS)
   - Users can only access their own data
   - Provide SQL for table creation
   - Include sample queries

4. **Testing:**
   - Component should work independently
   - Test with authenticated user
   - Handle edge cases (empty states, errors)

---

**CURRENT TASK:**
[Describe what you want to build in this session]

**EXPECTED OUTPUT:**
- Working component files
- Database schema/SQL
- Integration with existing auth system
- Basic functionality (styling will come later)

---

**EXAMPLES FROM EXISTING CODE:**

**Supabase Query Example:**
```javascript
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../contexts/AuthContext'

const { user } = useAuth()

// Insert
const { data, error } = await supabase
  .from('table_name')
  .insert([{ column: value, user_id: user.id }])

// Select
const { data, error } = await supabase
  .from('table_name')
  .select('*')
  .eq('user_id', user.id)

// Update
const { error } = await supabase
  .from('table_name')
  .update({ column: new_value })
  .eq('id', item_id)
  .eq('user_id', user.id)

// Delete
const { error } = await supabase
  .from('table_name')
  .delete()
  .eq('id', item_id)
  .eq('user_id', user.id)
```

**Component Structure Example:**
```javascript
import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../contexts/AuthContext'

function MyComponent() {
  const { user } = useAuth()
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const { data, error } = await supabase
        .from('table')
        .select('*')
        .eq('user_id', user.id)
      
      if (error) throw error
      setData(data)
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div>Loading...</div>
  if (error) return <div>Error: {error}</div>

  return (
    <div>
      {/* Your component JSX */}
    </div>
  )
}

export default MyComponent
```

---

**PLEASE HELP ME:**
[State your specific request clearly]

**CONSTRAINTS:**
- Don't modify files outside my module folder
- Keep styling minimal and functional
- Ensure compatibility with existing auth system
- Follow the folder structure in PROJECT_STRUCTURE.md
