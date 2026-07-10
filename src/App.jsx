import React, { useState } from "react";
function AuthForm() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    remember: false
  });
  const [errors, setErrors] = useState({});
  const [hover, setHover] = useState(false);
  const styles = {
    body: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      background: "linear-gradient(to right, #74ebd5, #ACB6E5)"
    },
    container: {
      width: "350px",
      padding: "30px",
      borderRadius: "15px",
      backgroundColor: "#fff",
      boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
      textAlign: "center"
    },
    heading: {
      marginBottom: "20px",
      color: "#333"
    },
    input: {
      width: "100%",
      padding: "12px",
      margin: "10px 0",
      border: "1px solid #ccc",
      borderRadius: "8px",
      fontSize: "15px",
      outline: "none",
      boxSizing: "border-box"
    },
    error: {
      color: "red",
      fontSize: "13px",
      textAlign: "left",
      marginBottom: "8px"
    },
    options: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      margin: "10px 0",
      fontSize: "14px"
    },
    button: {
      width: "100%",
      padding: "12px",
      marginTop: "15px",
      backgroundColor: hover ? "#0b7dda" : "#2196F3",
      color: "white",
      border: "none",
      borderRadius: "8px",
      fontSize: "16px",
      cursor: "pointer",
      transition: "0.3s"
    },
    footer: {
      marginTop: "20px",
      fontSize: "14px"
    },
    link: {
      color: "#2196F3",
      textDecoration: "none"
    }
  };
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });
  };
  const validate = () => {
    let temp = {};
    if (!formData.username.trim()) {
      temp.username = "Username is required";
    }
    if (!formData.password) {
      temp.password = "Password is required";
    } else if (formData.password.length < 6) {
      temp.password = "Password must contain at least 6 characters";
    }
    return temp;
  };
  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      alert("🎉 Login Successful");
    }
  };
  return (
    <div style={styles.body}>
      <div style={styles.container}>
        <h2 style={styles.heading}>🔐 Login</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="👤 Enter Username"
            value={formData.username}
            onChange={handleChange}
            style={styles.input}
          />
          {errors.username && (
            <div style={styles.error}>{errors.username}</div>
          )}
          <input
            type="password"
            name="password"
            placeholder="🔑 Enter Password"
            value={formData.password}
            onChange={handleChange}
            style={styles.input}
          />
          {errors.password && (
            <div style={styles.error}>{errors.password}</div>
          )}
          <div style={styles.options}>
            <label>
              <input
                type="checkbox"
                name="remember"
                checked={formData.remember}
                onChange={handleChange}
              />{" "}
              Remember Me
            </label>
            <a href="#" style={styles.link}>
              Forgot Password?
            </a>
          </div>
          <button
            type="submit"
            style={styles.button}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
          >
            Login
          </button>
        </form>
        <div style={styles.footer}>
          Don't have an account?{" "}
          <a href="#" style={styles.link}>
            Sign Up
          </a>
        </div>
      </div>
    </div>
  );
}
export default AuthForm;