import { useParams, Link, useNavigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { ThemeContext } from "../context/ThemeContext";

function StudentDetails() {
  const { theme } = useContext(ThemeContext);
  const isDark = theme === "dark";
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const response = await axios.get(
          `https://jsonplaceholder.typicode.com/users/${id}`
        );
        setStudent(response.data);
        
        // Store visited student in localStorage with student ID as key
        const studentData = response.data;
        localStorage.setItem(`student_${studentData.id}`, JSON.stringify({
          id: studentData.id,
          name: studentData.name,
          email: studentData.email,
          username: studentData.username,
          phone: studentData.phone,
          website: studentData.website,
          address: studentData.address,
          company: studentData.company,
          visitedAt: new Date().toISOString()
        }));
        
        // Also save as last visited student
        localStorage.setItem('lastVisitedStudent', JSON.stringify(studentData));
      } catch (error) {
        console.log("Error fetching student:", error);
        navigate('/students');
      } finally {
        setLoading(false);
      }
    };
    
    if (id) {
      fetchStudent();
    }
  }, [id, navigate]);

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

  if (!student) {
    return (
      <div style={{ padding: "40px", maxWidth: "700px", margin: "0 auto" }}>
        <h2 style={{ color: isDark ? "#ffffff" : "#000000" }}>Student not found</h2>
        <Link 
          to="/students" 
          style={{
            color: isDark ? "#e0e0e0" : "#1a1a1a",
            textDecoration: "none",
            borderBottom: `1px solid ${isDark ? "rgba(255, 255, 255, 0.2)" : "#1a1a1a"}`,
            paddingBottom: "2px",
            display: "inline-block",
            marginTop: "20px"
          }}
        >
          ← Back to Students
        </Link>
      </div>
    );
  }

  return (
    <div style={{
      maxWidth: "700px",
      margin: "60px auto",
      padding: "0 40px",
    }}>
      <div style={{ marginBottom: "50px" }}>
        <Link 
          to="/students" 
          style={{
            color: isDark ? "#e0e0e0" : "#1a1a1a",
            textDecoration: "none",
            borderBottom: `1px solid ${isDark ? "rgba(255, 255, 255, 0.2)" : "#1a1a1a"}`,
            paddingBottom: "2px",
            display: "inline-block",
            fontSize: "0.9rem",
            fontWeight: "300",
            letterSpacing: "0.5px",
            textTransform: "uppercase",
            opacity: 0.7,
            transition: "opacity 0.2s ease"
          }}
          onMouseEnter={(e) => e.currentTarget.style.opacity = "1"}
          onMouseLeave={(e) => e.currentTarget.style.opacity = "0.7"}
        >
          ← Back
        </Link>
      </div>

      <h1 style={{
        fontSize: "2.5rem",
        fontWeight: "300",
        letterSpacing: "2px",
        color: isDark ? "#ffffff" : "#1a1a1a",
        marginBottom: "10px",
        textShadow: isDark ? "0 0 20px rgba(255, 255, 255, 0.2)" : "none"
      }}>
        {student.name}
      </h1>
      
      <p style={{
        color: isDark ? "#b0b0b0" : "#4a4a4a",
        fontSize: "0.9rem",
        fontWeight: "300",
        letterSpacing: "0.5px",
        marginBottom: "50px",
        textShadow: isDark ? "0 0 10px rgba(255, 255, 255, 0.1)" : "none"
      }}>
        @{student.username}
      </p>

      <div style={{
        borderTop: isDark ? "1px solid rgba(255, 255, 255, 0.08)" : "1px solid #e5e5e5",
        borderBottom: isDark ? "1px solid rgba(255, 255, 255, 0.08)" : "1px solid #e5e5e5",
        padding: "30px 0",
        marginBottom: "30px",
      }}>
        <div style={{ marginBottom: "20px" }}>
          <p style={{
            color: isDark ? "#e0e0e0" : "#1a1a1a",
            opacity: 0.5,
            fontSize: "0.75rem",
            fontWeight: "400",
            letterSpacing: "1px",
            textTransform: "uppercase",
            marginBottom: "8px"
          }}>
            Email
          </p>
          <p style={{
            color: isDark ? "#e0e0e0" : "#1a1a1a",
            fontSize: "1rem",
            fontWeight: "300",
            letterSpacing: "0.3px"
          }}>
            {student.email}
          </p>
        </div>

        <div style={{ marginBottom: "20px" }}>
          <p style={{
            color: isDark ? "#e0e0e0" : "#1a1a1a",
            opacity: 0.5,
            fontSize: "0.75rem",
            fontWeight: "400",
            letterSpacing: "1px",
            textTransform: "uppercase",
            marginBottom: "8px"
          }}>
            Phone
          </p>
          <p style={{
            color: isDark ? "#e0e0e0" : "#1a1a1a",
            fontSize: "1rem",
            fontWeight: "300",
            letterSpacing: "0.3px"
          }}>
            {student.phone}
          </p>
        </div>

        <div>
          <p style={{
            color: isDark ? "#e0e0e0" : "#1a1a1a",
            opacity: 0.5,
            fontSize: "0.75rem",
            fontWeight: "400",
            letterSpacing: "1px",
            textTransform: "uppercase",
            marginBottom: "8px"
          }}>
            Website
          </p>
          <p style={{
            color: isDark ? "#e0e0e0" : "#1a1a1a",
            fontSize: "1rem",
            fontWeight: "300",
            letterSpacing: "0.3px"
          }}>
            {student.website}
          </p>
        </div>
      </div>

      <div style={{
        borderBottom: isDark ? "1px solid #333333" : "1px solid #e5e5e5",
        padding: "30px 0",
        marginBottom: "30px",
      }}>
        <h3 style={{
          color: isDark ? "#e0e0e0" : "#1a1a1a",
          fontSize: "0.75rem",
          fontWeight: "400",
          letterSpacing: "1px",
          textTransform: "uppercase",
          marginBottom: "20px",
          opacity: 0.5
        }}>
          Address
        </h3>
        <p style={{
          color: isDark ? "#e0e0e0" : "#1a1a1a",
          fontSize: "1rem",
          fontWeight: "300",
          letterSpacing: "0.3px",
          marginBottom: "8px"
        }}>
          {student.address.street}, {student.address.suite}
        </p>
        <p style={{
          color: isDark ? "#e0e0e0" : "#1a1a1a",
          fontSize: "1rem",
          fontWeight: "300",
          letterSpacing: "0.3px"
        }}>
          {student.address.city} - {student.address.zipcode}
        </p>
      </div>

      <div style={{
        padding: "30px 0",
      }}>
        <h3 style={{
          color: isDark ? "#e0e0e0" : "#1a1a1a",
          fontSize: "0.75rem",
          fontWeight: "400",
          letterSpacing: "1px",
          textTransform: "uppercase",
          marginBottom: "20px",
          opacity: 0.5
        }}>
          Company
        </h3>
        <p style={{
          color: isDark ? "#e0e0e0" : "#1a1a1a",
          fontSize: "1rem",
          fontWeight: "300",
          letterSpacing: "0.3px",
          marginBottom: "8px"
        }}>
          {student.company.name}
        </p>
        <p style={{
          color: isDark ? "#e0e0e0" : "#1a1a1a",
          fontSize: "0.9rem",
          fontWeight: "300",
          letterSpacing: "0.3px",
          fontStyle: "italic",
          opacity: 0.7
        }}>
          {student.company.catchPhrase}
        </p>
      </div>
    </div>
  );
}

export default StudentDetails;
