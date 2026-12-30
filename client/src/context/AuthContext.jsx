import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = sessionStorage.getItem("findit_token");
    if (!token) {
      setLoading(false);
      return;
    }
    api.get("/auth/me")
      .then(({ data }) => setUser(data.user))
      .catch(() => {
        sessionStorage.removeItem("findit_token");
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  async function signIn(email, password) {
    const { data } = await api.post("/auth/login", { email, password });
    sessionStorage.setItem("findit_token", data.token);
    setUser(data.user);
    return data.user;
  }

  async function signUp(name, email, password) {
    const { data } = await api.post("/auth/register", { name, email, password });
    sessionStorage.setItem("findit_token", data.token);
    setUser(data.user);
    return data.user;
  }

  function signOut() {
    sessionStorage.removeItem("findit_token");
    setUser(null);
  }

  return <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}
