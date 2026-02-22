import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

function Home() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate("/login");
  };

  return (
    <div style={{ maxWidth: "800px", margin: "100px auto", padding: "20px" }}>
      <h1>Welcome to HamLearning</h1>
      <p>You are logged in as: <strong>{user?.email}</strong></p>
      <button
        onClick={handleSignOut}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          fontSize: "16px",
          backgroundColor: "#dc3545",
          color: "white",
          border: "none",
          cursor: "pointer",
        }}
      >
        Sign Out
      </button>

      <div style={{ marginTop: "40px" }}>
        <h2>Dashboard</h2>
        <p>Your academic productivity features will appear here.</p>
      </div>
    </div>
  );
}

export default Home;
