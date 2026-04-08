import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("isAuthenticated") === "true";
    setIsAuth(stored);
  }, []);

  const login = () => {
    localStorage.setItem("isAuthenticated", "true");
    setIsAuth(true);
  };

  const logout = () => {
    localStorage.removeItem("isAuthenticated");
    setIsAuth(false);
  };

  return (
    <AuthContext.Provider value={{ isAuth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
