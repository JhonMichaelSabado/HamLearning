import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import Login from './components/Login'
import Signup from './components/Signup'
import Home from './components/Home'
import Dashboard from './components/Dashboard/Dashboard'
import TaskList from './components/Tasks/TaskList'
import TaskForm from './components/Tasks/TaskForm'
import CalendarView from './components/Calendar/CalendarView'
import WellnessTracker from './components/Wellness/WellnessTracker'
import TextToSpeech from './components/Accessibility/TextToSpeech'
import TeacherDashboard from './components/Teacher/TeacherDashboard'
import './App.css'

// Protected Route wrapper
function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()

  if (loading) {
    return <div>Loading...</div>
  }

  return user ? children : <Navigate to="/login" />
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>Dashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/tasks" 
            element={
              <ProtectedRoute>
                <TaskList />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/tasks/new" 
            element={
              <ProtectedRoute>
                <TaskForm />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/calendar" 
            element={
              <ProtectedRoute>
                <CalendarView />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/wellness" 
            element={
              <ProtectedRoute>
                <WellnessTracker />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/accessibility" 
            element={
              <ProtectedRoute>
                <TextToSpeech />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/teacher" 
            element={
              <ProtectedRoute>
                <TeacherDashboard
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route 
            path="/" 
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App
