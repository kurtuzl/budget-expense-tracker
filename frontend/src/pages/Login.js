import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

export default function Login() {
  const [form, setForm] = useState({});
  const nav = useNavigate();

  const submit = async e => {
    e.preventDefault();

    if (!form.email || !form.password) {
      return Swal.fire("Missing Input", "Please enter email and password.", "warning");
    }

    try {
      const res = await API.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);

      Swal.fire("Success", "Login successful!", "success");
      nav("/dashboard");
    } catch {
      Swal.fire("Error", "Invalid email or password.", "error");
    }
  };

  return (
    <div className="auth">

      {/* 🔥 OUTSIDE TITLE */}
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <h1 style={{ fontSize: "40px", margin: 0 }}>SpendX</h1>
        <p style={{ color: "#666", margin: 0 }}>Budget Tracker System</p>
      </div>

      {/* LOGIN CARD */}
      <div className="auth-box">
        <h2>Login</h2>

        <form onSubmit={submit}>
          <input
            placeholder="Email"
            onChange={e => setForm({ ...form, email: e.target.value })}
          />

          <input
            type="password"
            placeholder="Password"
            onChange={e => setForm({ ...form, password: e.target.value })}
          />

          <button className="primary">Login</button>
        </form>
      </div>

    </div>
  );
}