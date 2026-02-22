import { useState, useEffect } from "react";
import { supabase } from "../../lib/supabaseClient";
import { useAuth } from "../../contexts/AuthContext";

function TeacherDashboard() {
  const { user } = useAuth();
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMaterials();
  }, []);

  const fetchMaterials = async () => {
    try {
      const { data, error } = await supabase
        .from("study_materials")
        .select("*")
        .eq("teacher_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setMaterials(data || []);
    } catch (error) {
      console.error("Error fetching materials:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>👨‍🏫 Teacher Dashboard</h2>
      
      <div style={{ marginTop: "20px" }}>
        <h3>Study Materials</h3>
        {materials.length === 0 ? (
          <p>No materials uploaded yet.</p>
        ) : (
          <ul>
            {materials.map((material) => (
              <li key={material.id} style={{ padding: "10px", border: "1px solid #ddd", marginBottom: "10px" }}>
                <strong>{material.title}</strong>
                <p>{material.description}</p>
                <span>Subject: {material.subject}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default TeacherDashboard;
