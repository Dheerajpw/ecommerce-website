
import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext.js";
import { apiKey } from "../firebase";

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(
    () => localStorage.getItem("token")
  );

  const login = (idToken) => {
    localStorage.setItem("token", idToken);
    setToken(idToken);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  useEffect(() => {
    if (!token) return;

    const validateToken = async () => {
      try {
        const response = await fetch(
          `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${apiKey}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              idToken: token,
            }),
          }
        );

        const data = await response.json();

        if (!response.ok || !data.users?.length) {
          logout();
        }
      } catch (error) {
        console.error("Token validation failed:", error);
      }
    };

    validateToken();
  }, [token]);

  const isLoggedIn = !!token;

  return (
    <AuthContext.Provider
      value={{ token, login, logout, isLoggedIn }}
    >
      {children}
    </AuthContext.Provider>
  );
};
