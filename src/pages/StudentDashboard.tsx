import { useEffect, useState } from "react";
import { api } from "../services/api";

interface ProgressItem {
  courseId: string;
  percentage: number;
}

export default function StudentDashboard() {
  const [progress, setProgress] = useState<ProgressItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/progress/my")
      .then(res => setProgress(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>🎓 My Courses</h2>

      {progress.length === 0 && <p>No courses assigned yet.</p>}

      {progress.map(p => (
        <div
          key={p.courseId}
          style={{
            border: "1px solid #ddd",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "6px",
            maxWidth: "500px"
          }}
        >
          <p><strong>Course ID:</strong> {p.courseId}</p>
          <p><strong>Progress:</strong> {p.percentage}%</p>

          {/* Progress Bar */}
          <div
            style={{
              background: "#eee",
              height: "10px",
              borderRadius: "5px",
              overflow: "hidden",
              marginBottom: "10px"
            }}
          >
            <div
              style={{
                width: `${p.percentage}%`,
                background: p.percentage === 100 ? "green" : "#4f46e5",
                height: "100%"
              }}
            />
          </div>

          {/* Certificate Button */}
          {p.percentage === 100 ? (
            <a
              href={`http://localhost:4000/api/certificates/${p.courseId}`}
              target="_blank"
              rel="noreferrer"
            >
              <button>🎓 Download Certificate</button>
            </a>
          ) : (
            <button disabled>Complete course to unlock certificate</button>
          )}
        </div>
      ))}
    </div>
  );
}
