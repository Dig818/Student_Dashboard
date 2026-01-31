import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";

function Home() {
  const { theme } = useContext(ThemeContext);
  const isDark = theme === "dark";

  const container = {
    textAlign: "center",
    padding: "120px 40px",
    maxWidth: "600px",
    margin: "0 auto",
  };

  const btn = {
    padding: "16px 36px",
    fontSize: "14px",
    borderRadius: "8px",
    background: isDark 
      ? "linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)" 
      : "#1a1a1a",
    color: isDark ? "#e0e0e0" : "#ffffff",
    border: isDark ? "1px solid rgba(255, 255, 255, 0.2)" : "1px solid #1a1a1a",
    cursor: "pointer",
    fontWeight: "500",
    letterSpacing: "1px",
    textTransform: "uppercase",
    transition: "all 0.3s ease",
    marginTop: "40px",
    boxShadow: isDark 
      ? "0 8px 32px rgba(255, 255, 255, 0.15), 0 0 20px rgba(255, 255, 255, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.2)" 
      : "0 4px 15px rgba(0, 0, 0, 0.2)",
    textShadow: isDark ? "0 0 20px rgba(255, 255, 255, 0.3)" : "none",
  };

  return (
    <div style={container}>
      <h1 style={{ 
        color: isDark ? "#ffffff" : "#1a1a1a", 
        fontSize: "3rem",
        fontWeight: "300",
        letterSpacing: "2px",
        marginBottom: "20px",
        textShadow: isDark ? "0 0 30px rgba(255, 255, 255, 0.2), 0 0 60px rgba(255, 255, 255, 0.1)" : "none"
      }}>
        Student Dashboard
      </h1>
      <p style={{ 
        color: isDark ? "#b0b0b0" : "#4a4a4a", 
        fontSize: "1rem",
        fontWeight: "300",
        letterSpacing: "0.5px",
        textShadow: isDark ? "0 0 10px rgba(255, 255, 255, 0.1)" : "none"
      }}>
        Manage and view student information
      </p>
      <Link to="/students">
        <button style={btn}>View Students</button>
      </Link>
    </div>
  );
}

export default Home;
