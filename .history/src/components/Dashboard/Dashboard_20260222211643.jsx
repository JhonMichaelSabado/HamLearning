import { useAuth } from "../../contexts/AuthContext";
import { Link, useNavigate } from "react-router-dom";

function Dashboard() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate("/login");
  };

  return (
    <div style={{ padding: "20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <h1>Dashboard</h1>
        <button
          onClick={handleSignOut}
          style={{
            padding: "10px 20px",
            backgroundColor: "#dc3545",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Sign Out
        </button>
      </div>
      
      <p>Welcome back, {user?.email}!</p>
      
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px", marginTop: "30px" }}>
        <Link to="/tasks" style={{ textDecoration: "none", color: "inherit" }}>
          <div style={{ padding: "20px", border: "1px solid #ddd", borderRadius: "8px", cursor: "pointer" }}>
            <h3>📝 Tasks</h3>
            <p>Manage your tasks</p>
          </div>
        </Link>
        
        <Link to="/calendar" style={{ textDecoration: "none", color: "inherit" }}>
          <div style={{ padding: "20px", border: "1px solid #ddd", borderRadius: "8px", cursor: "pointer" }}>
            <h3>📅 Schedule</h3>
            <p>View your calendar</p>
          </div>
        </Link>
        
        <Link to="/wellness" style={{ textDecoration: "none", color: "inherit" }}>
          <div style={{ padding: "20px", border: "1px solid #ddd", borderRadius: "8px", cursor: "pointer" }}>
            <h3>💚 Wellness</h3>
            <p>Log your mood</p>
          </div>
        </Link>

        <Link to="/accessibility" style={{ textDecoration: "none", color: "inherit" }}>
          <div style={{ padding: "20px", border: "1px solid #ddd", borderRadius: "8px", cursor: "pointer" }}>
            <h3>🔊 Accessibility</h3>
            <p>Text-to-speech</p>
          </div>
        </Link>

        <Link to="/teacher" style={{ textDecoration: "none", color: "inherit" }}>
          <div style={{ padding: "20px", border: "1px solid #ddd", borderRadius: "8px", cursor: "pointer" }}>
            <h3>👨‍🏫 Teacher</h3>
            <p>Teacher dashboard</p>
          </div>
        </Link>
      </div>
    </div>
  );
}

export default Dashboard;
