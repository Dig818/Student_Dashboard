import { createContext, useState, useEffect } from "react";
import Cookies from "js-cookie";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user from cookies on app initialization
  useEffect(() => {
    const uid = Cookies.get("uid");
    const accessToken = Cookies.get("accessToken");
    const displayName = Cookies.get("displayName");
    const profileURL = Cookies.get("profileURL");

    if (uid && accessToken) {
      setUser({
        uid,
        accessToken,
        displayName: displayName || "",
        photoURL: profileURL || "",
      });
    }
    setLoading(false);
  }, []);

  // Login function - saves user to state and cookies
  const login = (userData) => {
    setUser(userData);
    // Cookies expire after 2 hours (1/12 of a day)
    Cookies.set("uid", userData.uid, { expires: 1 / 12 });
    Cookies.set("accessToken", userData.accessToken, { expires: 1 / 12 });
    Cookies.set("displayName", userData.displayName || "", { expires: 1 / 12 });
    Cookies.set("profileURL", userData.photoURL || "", { expires: 1 / 12 });
  };

  // Logout function - clears user state and cookies
  const logout = () => {
    setUser(null);
    Cookies.remove("uid");
    Cookies.remove("accessToken");
    Cookies.remove("displayName");
    Cookies.remove("profileURL");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
