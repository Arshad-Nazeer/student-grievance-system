import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      await API.post("/register", form);
      alert("Registered successfully");
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.msg || "Error");
    }
  };

  // ENTER KEY HANDLING
  const handleKeyDown = (e, nextField) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (nextField) {
        document.getElementById(nextField).focus();
      } else {
        handleSubmit();
      }
    }
  };

  return (
    <div className="container">
      <h2>Register</h2>

      <input
        id="name"
        placeholder="Name"
        value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })}
        onKeyDown={(e) => handleKeyDown(e, "email")}
      />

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

      <button onClick={handleSubmit}>Register</button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <span className="link" onClick={() => navigate("/")}>
        Already have an account? Login
      </span>
    </div>
  );
}