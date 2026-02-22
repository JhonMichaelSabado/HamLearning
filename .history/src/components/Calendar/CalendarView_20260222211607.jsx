import { useState, useEffect } from "react";
import { supabase } from "../../lib/supabaseClient";
import { useAuth } from "../../contexts/AuthContext";

function CalendarView() {
  const { user } = useAuth();
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSchedules();
  }, []);

  const fetchSchedules = async () => {
    try {
      const { data, error } = await supabase
        .from("schedules")
        .select("*")
        .eq("user_id", user.id)
        .order("start_time", { ascending: true });

      if (error) throw error;
      setSchedules(data || []);
    } catch (error) {
      console.error("Error fetching schedules:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading calendar...</div>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>📅 My Schedule</h2>
      {schedules.length === 0 ? (
        <p>No events scheduled. Add your first event!</p>
      ) : (
        <div>
          {schedules.map((schedule) => (
            <div key={schedule.id} style={{ padding: "15px", border: "1px solid #ddd", marginBottom: "10px", borderRadius: "5px" }}>
              <h3>{schedule.title}</h3>
              <p>{schedule.description}</p>
              <p>📍 {schedule.location}</p>
              <p>🕒 {new Date(schedule.start_time).toLocaleString()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CalendarView;
