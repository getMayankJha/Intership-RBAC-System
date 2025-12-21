import { useEffect, useState } from "react";
import { api } from "../services/api";

export default function MentorDashboard() {
  const [courses, setCourses] = useState<any[]>([]);
  const [email, setEmail] = useState("");

  useEffect(() => {
    api.get("/courses/my").then(res => setCourses(res.data));
  }, []);

  const assign = async (courseId: string) => {
    await api.post(`/courses/${courseId}/assign`, {
      studentEmail: email
    });
    alert("Course assigned");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🧑‍🏫 My Courses</h2>

      {courses.map(course => (
        <div key={course.id} style={{ marginBottom: "15px" }}>
          <strong>{course.title}</strong>
          <br />
          <input
            placeholder="Student email"
            onChange={e => setEmail(e.target.value)}
          />
          <button onClick={() => assign(course.id)}>
            Assign Course
          </button>
        </div>
      ))}
    </div>
  );
}
