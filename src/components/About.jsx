import React, { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'

function About() {
  const { theme } = useContext(ThemeContext);
  const isDark = theme === "dark";

  return (
    <div style={{ 
      padding: "60px 40px",
      maxWidth: "700px",
      margin: "0 auto"
    }}>
      <h1 style={{ 
        color: isDark ? "#ffffff" : "#1a1a1a",
        fontSize: "2rem",
        fontWeight: "300",
        letterSpacing: "2px",
        marginBottom: "50px",
        textTransform: "uppercase",
        textShadow: isDark ? "0 0 20px rgba(255, 255, 255, 0.2)" : "none"
      }}>
        About
      </h1>
      
      <div style={{
        borderTop: isDark ? "1px solid rgba(255, 255, 255, 0.08)" : "1px solid #e5e5e5",
        borderBottom: isDark ? "1px solid rgba(255, 255, 255, 0.08)" : "1px solid #e5e5e5",
        padding: "40px 0",
      }}>
        <p style={{ 
          color: isDark ? "#e0e0e0" : "#1a1a1a", 
          lineHeight: "1.8",
          fontSize: "1rem",
          fontWeight: "300",
          letterSpacing: "0.3px",
          marginBottom: "30px"
        }}>
          Student Dashboard is a minimalistic web application designed to manage and view student information efficiently. 
          Built with React, it provides a clean and intuitive interface for accessing student data.
        </p>
        
        <p style={{ 
          color: isDark ? "#e0e0e0" : "#1a1a1a", 
          lineHeight: "1.8",
          fontSize: "1rem",
          fontWeight: "300",
          letterSpacing: "0.3px",
          marginBottom: "30px"
        }}>
          The application fetches student data from a REST API and displays it in an organized manner. 
          Users can browse through the student list, view detailed information about each student, and navigate seamlessly between pages.
        </p>
        
        <p style={{ 
          color: isDark ? "#e0e0e0" : "#1a1a1a", 
          lineHeight: "1.8",
          fontSize: "1rem",
          fontWeight: "300",
          letterSpacing: "0.3px"
        }}>
          The app features a light/dark theme toggle for comfortable viewing in any environment, 
          and automatically saves the last visited student for quick access.
        </p>
      </div>
    </div>
  )
}

export default About