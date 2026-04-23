import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await API.post("/login", form);
      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch {
      setError("Invalid Login");
    }
  };

  // ENTER KEY HANDLING
  const handleKeyDown = (e, nextField) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (nextField) {
        document.getElementById(nextField).focus();
      } else {
        handleLogin();
      }
    }
  };

  return (
    <div className="container">
      <h2>Login</h2>

      <input
        id="email"
        placeholder="Email"
        value={form.email}
        onChange={e => setForm({ ...form, email: e.target.value })}
        onKeyDown={(e) => handleKeyDown(e, "password")}
      />

      <input
        id="password"
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={e => setForm({ ...form, password: e.target.value })}
        onKeyDown={(e) => handleKeyDown(e, null)}
      />

      <button onClick={handleLogin}>Login</button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <span className="link" onClick={() => navigate("/register")}>
        Don't have an account? Register
      </span>
    </div>
  );
}