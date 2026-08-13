import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:9091/admin/login",
        {
          email: email,
          password: password,
        }
      );

      console.log("Login Response:", response.data);

      if (response.data === "Login successful") {
        alert("Admin Login Successful! ✅");

        navigate("/dashboard");
      } else {
        alert("Invalid email or password ❌");
      }

    } catch (error) {
      console.error("Login Error:", error);

      if (error.response) {
        alert("Invalid email or password ❌");
      } else {
        alert("Backend connection failed ❌");
      }
    }
  };

  return (
    <div className="login-page">

      <div className="login-left">

        <div className="blood-icon">🩸</div>

        <h1>Blood Bank</h1>

        <p>
          Donate Blood, Save Lives.
          <br />
          Every Drop Counts.
        </p>

      </div>

      <div className="login-card">

        <h2>Admin Login</h2>

        <p className="login-subtitle">
          Login to your admin account
        </p>

        <form onSubmit={handleLogin}>

          <label>Email</label>

          <input
            type="email"
            placeholder="Enter admin email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="Enter admin password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit"
            className="primary-btn"
          >
            Login
          </button>

        </form>

        <p className="login-footer">
          Blood Bank Management System
        </p>

      </div>

    </div>
  );
}

export default Login;