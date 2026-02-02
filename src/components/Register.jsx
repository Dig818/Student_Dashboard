import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "../config/firebase";
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import { useForm } from "react-hook-form";
import { AuthContext } from "../context/AuthContext";
import { ThemeContext } from "../context/ThemeContext";

const googleProvider = new GoogleAuthProvider();

const Register = () => {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  const { theme } = useContext(ThemeContext);
  const isDark = theme === "dark";

  const [registerError, setRegisterError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitted },
  } = useForm({ mode: "onChange" });

  // SVG Icons
  const GoogleIcon = () => (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  );

  const EyeIcon = () => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="12"
        cy="12"
        r="3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  const EyeSlashIcon = () => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="1"
        y1="1"
        x2="23"
        y2="23"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  const SignInWithGoogle = async () => {
    try {
      setRegisterError("");
      const res = await signInWithPopup(auth, googleProvider);
      const user = res.user;
      const token = await user.getIdToken();

      await setDoc(
        doc(db, "users", user.uid),
        {
          uid: user.uid,
          name: user.displayName,
          email: user.email,
          photo: user.photoURL,
          provider: "google",
          createdAt: new Date(),
        },
        { merge: true },
      );

      login({
        uid: user.uid,
        displayName: user.displayName,
        email: user.email,
        photoURL: user.photoURL,
        accessToken: token,
      });
      navigate("/");
    } catch (error) {
      console.log(error.message);
      setRegisterError("Error signing up. Please try again!!");
    }
  };

  const onSubmit = async (data) => {
    try {
      setRegisterError("");
      const res = await createUserWithEmailAndPassword(
        auth,
        data.email,
        data.password,
      );

      const user = res.user;
      const token = await user.getIdToken();

      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        name: data.name,
        email: data.email,
        provider: "password",
        createdAt: new Date(),
      });

      login({
        uid: user.uid,
        displayName: data.name,
        email: data.email,
        photoURL: "",
        accessToken: token,
      });
      navigate("/");
    } catch (error) {
      console.log(error.message);
      setRegisterError("Email already taken. Please try another email!!");
    }
  };

  // Styles
  const containerStyle = {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px 20px",
    background: isDark
      ? "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)"
      : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    position: "relative",
    overflow: "hidden",
  };

  const boxStyle = {
    background: isDark ? "rgba(26, 26, 46, 0.9)" : "rgba(255, 255, 255, 0.95)",
    backdropFilter: "blur(20px)",
    borderRadius: "24px",
    padding: "48px 40px",
    width: "100%",
    maxWidth: "440px",
    boxShadow: isDark
      ? "0 20px 60px rgba(0, 0, 0, 0.6)"
      : "0 20px 60px rgba(0, 0, 0, 0.3)",
    border: isDark
      ? "1px solid rgba(255, 255, 255, 0.1)"
      : "1px solid rgba(255, 255, 255, 0.3)",
    position: "relative",
    zIndex: 1,
    animation: "slideUp 0.5s ease-out",
  };

  const titleStyle = {
    fontSize: "32px",
    fontWeight: "700",
    textAlign: "center",
    marginBottom: "32px",
    color: isDark ? "#e0e0e0" : "#1a1a1a",
    letterSpacing: "-0.5px",
  };

  const formStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  };

  const inputStyle = {
    width: "100%",
    padding: "16px 20px",
    borderRadius: "12px",
    border: isDark ? "2px solid rgba(255, 255, 255, 0.1)" : "2px solid #e0e0e0",
    background: isDark ? "rgba(255, 255, 255, 0.05)" : "#ffffff",
    color: isDark ? "#e0e0e0" : "#1a1a1a",
    fontSize: "15px",
    fontFamily: "inherit",
    transition: "all 0.3s ease",
    outline: "none",
    boxSizing: "border-box",
  };

  const passwordWrapperStyle = {
    position: "relative",
    width: "100%",
  };

  const passwordInputStyle = {
    ...inputStyle,
    paddingRight: "50px",
  };

  const toggleIconStyle = {
    position: "absolute",
    right: "18px",
    top: "50%",
    transform: "translateY(-50%)",
    cursor: "pointer",
    color: isDark ? "rgba(255, 255, 255, 0.5)" : "#666",
    transition: "all 0.2s ease",
    fontSize: "18px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };

  const buttonStyle = {
    width: "100%",
    padding: "16px 24px",
    borderRadius: "12px",
    border: "none",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "#ffffff",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
    marginTop: "8px",
    boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
    fontFamily: "inherit",
  };

  const dividerStyle = {
    display: "flex",
    alignItems: "center",
    textAlign: "center",
    margin: "28px 0",
    color: isDark ? "rgba(255, 255, 255, 0.4)" : "#999",
    fontSize: "14px",
  };

  const dividerLineStyle = {
    content: '""',
    flex: 1,
    borderBottom: isDark
      ? "1px solid rgba(255, 255, 255, 0.1)"
      : "1px solid #e0e0e0",
  };

  const dividerTextStyle = {
    padding: "0 16px",
    fontWeight: "500",
  };

  const googleButtonStyle = {
    width: "100%",
    padding: "16px 24px",
    borderRadius: "12px",
    border: isDark ? "2px solid rgba(255, 255, 255, 0.1)" : "2px solid #e0e0e0",
    background: isDark ? "rgba(255, 255, 255, 0.05)" : "#ffffff",
    color: isDark ? "#e0e0e0" : "#1a1a1a",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "12px",
    fontFamily: "inherit",
  };

  const footerStyle = {
    textAlign: "center",
    marginTop: "28px",
    fontSize: "14px",
    color: isDark ? "rgba(255, 255, 255, 0.6)" : "#666",
  };

  const linkStyle = {
    color: "#667eea",
    textDecoration: "none",
    fontWeight: "600",
    transition: "all 0.2s ease",
  };

  const errorStyle = {
    background: isDark ? "rgba(255, 50, 50, 0.1)" : "#fee",
    border: isDark ? "1px solid rgba(255, 50, 50, 0.3)" : "1px solid #fcc",
    borderRadius: "12px",
    padding: "16px",
    marginBottom: "20px",
    animation: "shake 0.4s ease",
  };

  const errorTextStyle = {
    color: isDark ? "#ff6b6b" : "#c33",
    fontSize: "14px",
    margin: "4px 0",
    fontWeight: "500",
  };

  return (
    <div style={containerStyle}>
      <div style={boxStyle}>
        <h2 style={titleStyle}>Create Account</h2>

        {registerError && (
          <div style={errorStyle}>
            <p style={errorTextStyle}>{registerError}</p>
          </div>
        )}
        {isSubmitted && Object.keys(errors).length > 0 && (
          <div style={errorStyle}>
            {errors.name && <p style={errorTextStyle}>{errors.name.message}</p>}
            {errors.email && (
              <p style={errorTextStyle}>{errors.email.message}</p>
            )}
            {errors.password && (
              <p style={errorTextStyle}>{errors.password.message}</p>
            )}
          </div>
        )}

        <form style={formStyle} onSubmit={handleSubmit(onSubmit)}>
          <input
            type="text"
            placeholder="Full Name"
            style={inputStyle}
            {...register("name", { required: "Please enter your name first." })}
            onFocus={(e) => {
              e.target.style.borderColor = "#667eea";
              e.target.style.boxShadow = isDark
                ? "0 0 0 4px rgba(102, 126, 234, 0.2)"
                : "0 0 0 4px rgba(102, 126, 234, 0.1)";
              e.target.style.transform = "translateY(-2px)";
            }}
            onBlur={(e) => {
              e.target.style.borderColor = isDark
                ? "rgba(255, 255, 255, 0.1)"
                : "#e0e0e0";
              e.target.style.boxShadow = "none";
              e.target.style.transform = "translateY(0)";
            }}
          />

          <input
            type="email"
            placeholder="Email"
            style={inputStyle}
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Please enter a valid email address",
              },
            })}
            onFocus={(e) => {
              e.target.style.borderColor = "#667eea";
              e.target.style.boxShadow = isDark
                ? "0 0 0 4px rgba(102, 126, 234, 0.2)"
                : "0 0 0 4px rgba(102, 126, 234, 0.1)";
              e.target.style.transform = "translateY(-2px)";
            }}
            onBlur={(e) => {
              e.target.style.borderColor = isDark
                ? "rgba(255, 255, 255, 0.1)"
                : "#e0e0e0";
              e.target.style.boxShadow = "none";
              e.target.style.transform = "translateY(0)";
            }}
          />

          <div style={passwordWrapperStyle}>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              style={passwordInputStyle}
              {...register("password", {
                required: "Password is required.",
                minLength: {
                  value: 8,
                  message: "Password must be 8 characters long",
                },
                pattern: {
                  value:
                    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                  message:
                    "Password must contain 1 uppercase, 1 lowercase, 1 number & 1 special character",
                },
              })}
              onFocus={(e) => {
                e.target.style.borderColor = "#667eea";
                e.target.style.boxShadow = isDark
                  ? "0 0 0 4px rgba(102, 126, 234, 0.2)"
                  : "0 0 0 4px rgba(102, 126, 234, 0.1)";
                e.target.style.transform = "translateY(-2px)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = isDark
                  ? "rgba(255, 255, 255, 0.1)"
                  : "#e0e0e0";
                e.target.style.boxShadow = "none";
                e.target.style.transform = "translateY(0)";
              }}
            />
            <span
              style={toggleIconStyle}
              onClick={() => setShowPassword((prev) => !prev)}
              onMouseEnter={(e) => {
                e.target.style.color = isDark ? "#e0e0e0" : "#1a1a1a";
                e.target.style.transform = "translateY(-50%) scale(1.1)";
              }}
              onMouseLeave={(e) => {
                e.target.style.color = isDark
                  ? "rgba(255, 255, 255, 0.5)"
                  : "#666";
                e.target.style.transform = "translateY(-50%) scale(1)";
              }}
            >
              {showPassword ? <EyeSlashIcon /> : <EyeIcon />}
            </span>
          </div>

          <button
            type="submit"
            style={buttonStyle}
            onMouseEnter={(e) => {
              e.target.style.transform = "translateY(-2px)";
              e.target.style.boxShadow = "0 6px 25px rgba(102, 126, 234, 0.5)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "0 4px 15px rgba(102, 126, 234, 0.4)";
            }}
          >
            Create Account
          </button>
        </form>

        <div style={dividerStyle}>
          <div style={dividerLineStyle}></div>
          <span style={dividerTextStyle}>or</span>
          <div style={dividerLineStyle}></div>
        </div>

        <button
          style={googleButtonStyle}
          onClick={SignInWithGoogle}
          onMouseEnter={(e) => {
            e.target.style.background = isDark
              ? "rgba(255, 255, 255, 0.1)"
              : "#f8f9fa";
            e.target.style.borderColor = "#667eea";
            e.target.style.transform = "translateY(-2px)";
            e.target.style.boxShadow = isDark
              ? "0 4px 15px rgba(102, 126, 234, 0.3)"
              : "0 4px 15px rgba(102, 126, 234, 0.2)";
          }}
          onMouseLeave={(e) => {
            e.target.style.background = isDark
              ? "rgba(255, 255, 255, 0.05)"
              : "#ffffff";
            e.target.style.borderColor = isDark
              ? "rgba(255, 255, 255, 0.1)"
              : "#e0e0e0";
            e.target.style.transform = "translateY(0)";
            e.target.style.boxShadow = "none";
          }}
        >
          <GoogleIcon /> Continue with Google
        </button>

        <p style={footerStyle}>
          Already have an account?{" "}
          <Link
            to="/login"
            style={linkStyle}
            onMouseEnter={(e) => {
              e.target.style.color = "#764ba2";
              e.target.style.textDecoration = "underline";
            }}
            onMouseLeave={(e) => {
              e.target.style.color = "#667eea";
              e.target.style.textDecoration = "none";
            }}
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
