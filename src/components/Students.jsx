import React, { useContext } from "react";
import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";

function Students() {
  const { theme } = useContext(ThemeContext);
  const isDark = theme === "dark";
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await axios.get(
          "https://jsonplaceholder.typicode.com/users",
        );
        setStudents(response.data);
      } catch (error) {
        console.log("Error fetching students:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStudents();
  }, []);

  if (loading) {
    return (
      <div style={{ 
        padding: "80px 40px", 
        textAlign: "center",
        color: isDark ? "#e0e0e0" : "#1a1a1a"
      }}>
        <p style={{ opacity: 0.5 }}>Loading...</p>
      </div>
    );
  }

  return (
    <div style={{ 
      padding: "60px 40px",
      maxWidth: "900px",
      margin: "0 auto"
    }}>
      <h1 style={{ 
        color: isDark ? "#e0e0e0" : "#1a1a1a",
        fontSize: "2rem",
        fontWeight: "300",
        letterSpacing: "2px",
        marginBottom: "50px",
        textTransform: "uppercase"
      }}>
        Students
      </h1>

      <div style={{
        display: "grid",
        gap: "1px",
        backgroundColor: isDark ? "rgba(255, 255, 255, 0.05)" : "#e5e5e5",
      }}>
        {students.map((student, index) => (
          <div 
            key={student.id} 
            style={{
              padding: "30px",
              backgroundColor: isDark ? "#1a1a1a" : "#ffffff",
              boxShadow: isDark ? "0 2px 10px rgba(0, 0, 0, 0.3)" : "none",
              border: "none",
              transition: "background-color 0.2s ease",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = isDark ? "#252525" : "#f5f5f5";
                if (isDark) {
                  e.currentTarget.style.boxShadow = "0 4px 20px rgba(255, 255, 255, 0.1)";
                }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = isDark ? "#1a1a1a" : "#ffffff";
              if (isDark) {
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.3)";
              }
            }}
          >
            <div style={{ flex: 1 }}>
              <h3 style={{ 
                color: isDark ? "#e0e0e0" : "#1a1a1a",
                fontSize: "1.1rem",
                fontWeight: "400",
                marginBottom: "8px",
                letterSpacing: "0.5px"
              }}>
                {student.name}
              </h3>
              <p style={{ 
                color: isDark ? "#e0e0e0" : "#1a1a1a",
                fontSize: "0.9rem",
                fontWeight: "300",
                opacity: 0.6,
                letterSpacing: "0.3px"
              }}>
                {student.email}
              </p>
            </div>
            <Link 
              to={`/students/${student.id}`}
              style={{
                textDecoration: "none",
                color: isDark ? "#e0e0e0" : "#1a1a1a",
                border: isDark ? "1px solid rgba(255, 255, 255, 0.1)" : "1px solid #e5e5e5",
                borderRadius: "6px",
                boxShadow: isDark ? "0 4px 15px rgba(255, 255, 255, 0.1)" : "none",
                padding: "10px 24px",
                fontSize: "0.75rem",
                fontWeight: "400",
                letterSpacing: "1px",
                textTransform: "uppercase",
                transition: "all 0.3s ease",
                backgroundColor: "transparent",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = isDark ? "#ffffff" : "#000000";
                e.currentTarget.style.color = isDark ? "#000000" : "#ffffff";
                e.currentTarget.style.borderColor = isDark ? "#ffffff" : "#000000";
                if (isDark) {
                  e.currentTarget.style.boxShadow = "0 8px 30px rgba(255, 255, 255, 0.3), 0 0 20px rgba(255, 255, 255, 0.2)";
                  e.currentTarget.style.textShadow = "0 0 10px rgba(0, 0, 0, 0.5)";
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.color = isDark ? "#e0e0e0" : "#1a1a1a";
                e.currentTarget.style.borderColor = isDark ? "rgba(255, 255, 255, 0.1)" : "#e5e5e5";
                if (isDark) {
                  e.currentTarget.style.boxShadow = "0 4px 15px rgba(255, 255, 255, 0.1)";
                  e.currentTarget.style.textShadow = "none";
                }
              }}
            >
              View
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Students;
