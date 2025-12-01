import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    setError("");

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });

      // Save token & user data
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      // Store admin flag
      localStorage.setItem("isAdmin", res.data.user.isAdmin ? "true" : "false");

      // Redirect
      if (res.data.user.isAdmin === true) {
        navigate("/admin", { replace: true });
      } else {
        navigate("/", { replace: true });
      }

    } catch (err) {
      setError(err.response?.data?.error || "Login failed");
    }
  };

  return (
    <div className="pt-20 flex justify-center items-center min-h-screen">
      <div className="card p-6 w-full max-w-md text-center">

        <h1 className="text-3xl text-reaper-gold mb-4">Admin Login</h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 mb-4 bg-reaper-bone text-black"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-4 bg-reaper-bone text-black"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && (
          <p className="text-red-500 mb-3">{error}</p>
        )}

        <button
          onClick={handleLogin}
          className="btn-primary w-full"
        >
          Login
        </button>

      </div>
    </div>
  );
};

export default AdminLogin;
