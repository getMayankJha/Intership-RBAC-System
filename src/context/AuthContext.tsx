import { createContext, useContext, useState } from "react";

interface AuthState {
  token: string | null;
  role: "student" | "mentor" | "admin" | null;
}

const AuthContext = createContext<any>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [auth, setAuth] = useState<AuthState>(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role") as AuthState["role"];
    return { token, role };
  });

  const login = (token: string, role: AuthState["role"]) => {
    localStorage.setItem("token", token);
    localStorage.setItem("role", role!);
    setAuth({ token, role });
  };

  const logout = () => {
    localStorage.clear();
    setAuth({ token: null, role: null });
  };

  return (
    <AuthContext.Provider value={{ auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
