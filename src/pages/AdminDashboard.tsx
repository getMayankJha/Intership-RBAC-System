import { useEffect, useState } from "react";
import { api } from "../services/api";

interface User {
  id: string;
  email: string;
  role: string;
  approved: boolean;
}

export default function AdminDashboard() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  const loadUsers = async () => {
    setLoading(true);
    const res = await api.get("/admin/users");
    setUsers(res.data);
    setLoading(false);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const approveMentor = async (id: string) => {
    await api.put(`/admin/users/${id}/approve-mentor`);
    await loadUsers();
  };

  if (loading) return <p>Loading users...</p>;

  return (
    <div style={{ padding: "20px", maxWidth: "700px" }}>
      <h2>🛠 Admin Panel</h2>

      {users.map(user => (
        <div
          key={user.id}
          style={{
            border: "1px solid #ddd",
            padding: "12px",
            marginBottom: "10px",
            borderRadius: "6px"
          }}
        >
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Role:</strong> {user.role}</p>
          <p><strong>Status:</strong> {user.approved ? "Approved" : "Pending"}</p>

          {user.role === "mentor" && !user.approved && (
            <button onClick={() => approveMentor(user.id)}>
              ✅ Approve Mentor
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
