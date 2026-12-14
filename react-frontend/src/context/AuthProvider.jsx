import { useEffect, useState } from "react";
import { fetchUser, loginUser } from "../api/auth/login";
import { logOutUser } from "../api/auth/logout";
import { registerUser } from "../api/auth/signup";
import { AuthContext } from "./AuthContext";

export const AuthProvider = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  //Restore session on app load
  useEffect(() => {
    const initAuth = async () => {
      const access = localStorage.getItem("access");
      // const refresh = localStorage.getItem("refresh");

      if (!access) {
        setUser(null);
        setLoading(false);
        return;
      }

      try {
        const me = await fetchUser();
        setUser({
          ...me,
          access,
        });
        localStorage.setItem("role", me.role);
      } catch (err) {
        console.log("Error: ", err);
        localStorage.clear();
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    initAuth();
  }, []);

  const login = async (username, password) => {
    const tokens = await loginUser(username, password);
    localStorage.setItem("access", tokens.access);
    localStorage.setItem("refresh", tokens.refresh);

    const user = await fetchUser();
    localStorage.setItem("role", user.role);
    setUser({
      ...user,
      access: tokens.access,
    });
    return user;
  };

  const signup = async (signup_data) => {
    try {
      const response = await registerUser(signup_data);
      return response;
    } catch (error) {
      const message =
        error.response?.data?.non_field_errors ||
        error.response?.data?.username ||
        error.response?.data?.email ||
        error.response?.data?.error;
      throw new Error(message, { cause: error });
    }
  };
  const logout = async () => {
    const response = await logOutUser();
    setUser(null);

    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("role");
    return response;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        signup,
        loading,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
