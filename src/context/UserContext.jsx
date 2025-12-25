import { createContext, useState, useEffect } from "react";
import { fetchUser, logout as apiLogout } from "../api/auth";

export const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ reusable fetch
  const refreshUser = async () => {
    try {
      const res = await fetchUser();
      if (res.data.success) {
        setUser(res.data.user);
      }
    } catch {
      setUser(null);
    }
  };

  // initial load
  useEffect(() => {
    refreshUser().finally(() => setLoading(false));
  }, []);

  const logout = async () => {
    try {
      await apiLogout();
    } catch (err) {
      console.error(err);
    }
    setUser(null);
  };

  return (
    <UserContext.Provider
      value={{
        user,
        setUser,
        loading,
        logout,
        refreshUser, // ✅ EXPOSE THIS
      }}
    >
      {!loading && children}
    </UserContext.Provider>
  );
}
