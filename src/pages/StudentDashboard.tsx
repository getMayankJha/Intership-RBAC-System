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

  const downloadCertificate = async (courseId: string) => {
    try {
      const res = await api.get(`/certificates/${courseId}`, {
        responseType: "blob"
      });

      const blob = new Blob([res.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = "certificate.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();

      window.URL.revokeObjectURL(url);
    } catch {
      alert("Failed to download certificate");
    }
  };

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

          <a href={`/courses/${p.courseId}`}>
            <button style={{ marginRight: "10px" }}>📖 View Course</button>
          </a>


          {p.percentage === 100 ? (
            <button onClick={() => downloadCertificate(p.courseId)}>
              🎓 Download Certificate
            </button>
          ) : (
            <button disabled>Complete course to unlock certificate</button>
          )}
        </div>
      ))}
    </div>
  );
}
