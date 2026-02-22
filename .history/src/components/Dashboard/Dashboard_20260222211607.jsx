import { useAuth } from "../../contexts/AuthContext";

function Dashboard() {
  const { user } = useAuth();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Dashboard</h1>
      <p>Welcome back, {user?.email}!</p>
      
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px", marginTop: "30px" }}>
        <div style={{ padding: "20px", border: "1px solid #ddd", borderRadius: "8px" }}>
          <h3>📝 Tasks</h3>
          <p>5 pending tasks</p>
        </div>
        
        <div style={{ padding: "20px", border: "1px solid #ddd", borderRadius: "8px" }}>
          <h3>📅 Schedule</h3>
          <p>3 events today</p>
        </div>
        
        <div style={{ padding: "20px", border: "1px solid #ddd", borderRadius: "8px" }}>
          <h3>💚 Wellness</h3>
          <p>Log your mood</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
