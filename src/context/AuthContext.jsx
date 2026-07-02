import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (email, password) => {
    // Replace with real Firebase Auth
    if (email && password) {
      setUser({ email, name: email.split("@")[0], role: "student" });
      return true;
    }
    return false;
  };

  const register = (name, email, password) => {
    // Replace with real Firebase Auth
    if (name && email && password) {
      setUser({ email, name, role: "student" });
      return true;
    }
    return false;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
