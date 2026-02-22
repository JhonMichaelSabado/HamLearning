import { useState } from "react";
import { supabase } from "../../lib/supabaseClient";
import { useAuth } from "../../contexts/AuthContext";

function WellnessTracker() {
  const { user } = useAuth();
  const [mood, setMood] = useState("okay");
  const [energyLevel, setEnergyLevel] = useState(3);
  const [stressLevel, setStressLevel] = useState(3);
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase
        .from("wellness_logs")
        .insert([
          {
            user_id: user.id,
            mood,
            energy_level: energyLevel,
            stress_level: stressLevel,
            notes,
          },
        ]);

      if (error) throw error;

      alert("Wellness log saved!");
      setNotes("");
    } catch (error) {
      console.error("Error logging wellness:", error);
      alert("Failed to save wellness log");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "500px" }}>
      <h2>💚 Wellness Check-In</h2>
      
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "20px" }}>
          <label>How are you feeling?</label>
          <select value={mood} onChange={(e) => setMood(e.target.value)} style={{ width: "100%", padding: "10px" }}>
            <option value="great">😄 Great</option>
            <option value="good">🙂 Good</option>
            <option value="okay">😐 Okay</option>
            <option value="bad">😟 Bad</option>
            <option value="terrible">😢 Terrible</option>
          </select>
        </div>

        <div style={{ marginBottom: "20px" }}>
          <label>Energy Level: {energyLevel}/5</label>
          <input
            type="range"
            min="1"
            max="5"
            value={energyLevel}
            onChange={(e) => setEnergyLevel(parseInt(e.target.value))}
            style={{ width: "100%" }}
          />
        </div>

        <div style={{ marginBottom: "20px" }}>
          <label>Stress Level: {stressLevel}/5</label>
          <input
            type="range"
            min="1"
            max="5"
            value={stressLevel}
            onChange={(e) => setStressLevel(parseInt(e.target.value))}
            style={{ width: "100%" }}
          />
        </div>

        <div style={{ marginBottom: "20px" }}>
          <textarea
            placeholder="Any notes? (optional)"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            style={{ width: "100%", padding: "10px", minHeight: "80px" }}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            padding: "10px 20px",
            backgroundColor: "#28a745",
            color: "white",
            border: "none",
            cursor: loading ? "not-allowed" : "pointer",
          }}
        >
          {loading ? "Saving..." : "Log Wellness"}
        </button>
      </form>
    </div>
  );
}

export default WellnessTracker;
