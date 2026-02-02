import { Routes, Route } from "react-router-dom";
import { useContext, useEffect } from "react";
import { ThemeContext } from "./context/ThemeContext";
import Home from "./components/Home";
import About from "./components/About";
import Students from "./components/Students";
import StudentDetails from "./components/StudentDetails";
import Navbar from "./components/Navbar";
import Login from "./components/Login";
import Register from "./components/Register";

function App() {
  const { theme } = useContext(ThemeContext);
  const isDark = theme === "dark";

  // Update body and html background to match theme (fixes edge issues)
  useEffect(() => {
    document.documentElement.style.backgroundColor = isDark
      ? "#121212"
      : "#fafafa";
    document.body.style.backgroundColor = isDark ? "#121212" : "#fafafa";
    document.body.style.color = isDark ? "#e0e0e0" : "#1a1a1a";
    document.body.style.transition =
      "background-color 0.3s ease, color 0.3s ease";
    document.body.setAttribute("data-theme", theme);
  }, [isDark, theme]);

  return (
    <div
      data-theme={theme}
      style={{
        minHeight: "100vh",
        width: "100%",
        backgroundColor: isDark ? "#121212" : "#fafafa",
        color: isDark ? "#e0e0e0" : "#1a1a1a",
        transition: "background-color 0.3s ease, color 0.3s ease",
        backgroundImage: isDark
          ? "radial-gradient(circle at 20% 50%, rgba(120, 119, 198, 0.03) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255, 255, 255, 0.02) 0%, transparent 50%)"
          : "none",
      }}
    >
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/students" element={<Students />} />
        <Route path="/students/:id" element={<StudentDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </div>
  );
}

export default App;
