
import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext.js";
import { apiKey } from "../firebase";

const SESSION_DURATION = 5 * 60 * 1000;

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(
    () => localStorage.getItem("token")
  );

  const login = (idToken) => {
    const expiryTime = Date.now() + SESSION_DURATION;

    localStorage.setItem("token", idToken);
    localStorage.setItem("expiryTime", expiryTime);

    setToken(idToken);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("expiryTime");
    setToken(null);
  };

  useEffect(() => {
    if (!token) return;

    const expiryTime = Number(localStorage.getItem("expiryTime"));

    if (!expiryTime || Date.now() >= expiryTime) {
      logout();
      return;
    }

    const remainingTime = expiryTime - Date.now();

    const timer = setTimeout(() => {
      logout();
      alert("Session expired. Please login again.");
    }, remainingTime);

    return () => clearTimeout(timer);
  }, [token]);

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
