
import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext.js";
import { apiKey } from "../firebase";

const SESSION_DURATION = 5 * 60 * 1000;

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(
    () => localStorage.getItem("token")
  );

  const [email, setEmail] = useState(
    () => localStorage.getItem("email")
  );

  const [uid, setUid] = useState(
    () => localStorage.getItem("uid")
  );

  const login = (idToken, userEmail, userId) => {
    const expiryTime = Date.now() + SESSION_DURATION;

    localStorage.setItem("token", idToken);
    localStorage.setItem("expiryTime", expiryTime);
    localStorage.setItem("email", userEmail);
    localStorage.setItem("uid", userId);

    setToken(idToken);
    setEmail(userEmail);
    setUid(userId);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("expiryTime");
    localStorage.removeItem("email");
    localStorage.removeItem("uid");

    setToken(null);
    setEmail(null);
    setUid(null);
  };

  useEffect(() => {
    if (!token) return;

    const expiryTime = Number(localStorage.getItem("expiryTime"));

    if (!expiryTime || Date.now() >= expiryTime) {
      logout();
      return;
    }

    const timer = setTimeout(() => {
      logout();
      alert("Session expired. Please login again.");
    }, expiryTime - Date.now());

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
            body: JSON.stringify({ idToken: token }),
          }
        );

        const data = await response.json();

        if (!response.ok || !data.users?.length) {
          logout();
          return;
        }

        const userEmail = data.users[0].email;
        const userId = data.users[0].localId;

        localStorage.setItem("email", userEmail);
        localStorage.setItem("uid", userId);

        setEmail(userEmail);
        setUid(userId);
      } catch (error) {
        console.error("Token validation failed:", error);
      }
    };

    validateToken();
  }, [token]);

  const isLoggedIn = !!token;

  return (
    <AuthContext.Provider
      value={{ token, email, uid, login, logout, isLoggedIn }}
    >
      {children}
    </AuthContext.Provider>
  );
};
