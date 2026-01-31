import { Link } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  const isDark = theme === "dark";

  // SVG Icons
  const GraduationIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 3L1 9L12 15L21 10.09V17H23V9M5 13.18V17.18L12 21L19 17.18V13.18L12 17L5 13.18Z" fill={isDark ? "#e0e0e0" : "#1a1a1a"} />
    </svg>
  );

  const SunIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="2" fill="none" />
      <path d="M12 1V3M12 21V23M4.22 4.22L5.64 5.64M18.36 18.36L19.78 19.78M1 12H3M21 12H23M4.22 19.78L5.64 18.36M18.36 5.64L19.78 4.22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );

  const MoonIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" stroke="currentColor" strokeWidth="2" fill="none" />
    </svg>
  );

  return (
    <nav
      style={{
        padding: "20px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: isDark ? "linear-gradient(180deg, #1a1a1a 0%, #121212 100%)" : "#ffffff",
        color: isDark ? "#e0e0e0" : "#1a1a1a",
        borderBottom: isDark ? "1px solid rgba(255, 255, 255, 0.08)" : "1px solid #e5e5e5",
        transition: "background-color 0.3s ease, border-color 0.3s ease",
        boxShadow: isDark ? "0 2px 20px rgba(0, 0, 0, 0.5)" : "0 2px 10px rgba(0, 0, 0, 0.05)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <GraduationIcon />
        <h2 style={{ margin: 0, fontSize: "1.5rem", fontWeight: "600", cursor: "pointer" }}>Student Dashboard</h2>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "30px" }}>
        <div style={{ display: "flex", gap: "24px", alignItems: "center" }}>
          <Link to="/" style={linkStyle(isDark)}>
            Home
          </Link>
          <Link to="/students" style={linkStyle(isDark)}>
            Students
          </Link>
          <Link to="/about" style={linkStyle(isDark)}>
            About
          </Link>
        </div>

        <button 
          onClick={toggleTheme} 
          style={buttonStyle(isDark)}
          aria-label="Toggle theme"
          onMouseEnter={(e) => {
            if (isDark) {
              e.currentTarget.style.boxShadow = "0 8px 25px rgba(255, 255, 255, 0.2), 0 0 30px rgba(255, 255, 255, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.2)";
              e.currentTarget.style.transform = "translateY(-2px)";
            }
          }}
          onMouseLeave={(e) => {
            if (isDark) {
              e.currentTarget.style.boxShadow = "0 4px 15px rgba(255, 255, 255, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.1)";
              e.currentTarget.style.transform = "translateY(0)";
            }
          }}
        >
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
            height: "100%",
            transition: "transform 0.3s ease"
          }}>
            {isDark ? <MoonIcon /> : <SunIcon />}
          </div>
        </button>
      </div>
    </nav>
  );
}

const linkStyle = (dark) => ({
  textDecoration: "none",
  color: dark ? "#e0e0e0" : "#1a1a1a",
  fontWeight: "400",
  fontSize: "0.95rem",
  transition: "all 0.2s ease",
  padding: "6px 12px",
  borderRadius: "4px",
  letterSpacing: "0.5px",
  textTransform: "uppercase",
  opacity: 0.8,
  textShadow: dark ? "0 0 10px rgba(255, 255, 255, 0.1)" : "none",
});

const buttonStyle = (isDark) => ({
  width: "44px",
  height: "44px",
  borderRadius: "8px",
  border: isDark ? "1px solid rgba(255, 255, 255, 0.1)" : "1px solid #e5e5e5",
  cursor: "pointer",
  background: isDark 
    ? "linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.02) 100%)" 
    : "#ffffff",
  color: isDark ? "#e0e0e0" : "#1a1a1a",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  transition: "all 0.3s ease",
  position: "relative",
  overflow: "hidden",
  boxShadow: isDark 
    ? "0 4px 15px rgba(255, 255, 255, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.1)" 
    : "0 2px 8px rgba(0, 0, 0, 0.1)",
});

export default Navbar;
