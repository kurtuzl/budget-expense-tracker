import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [form,setForm]=useState({});
  const nav=useNavigate();

  const submit=async e=>{
    e.preventDefault();

    try{
      const res = await API.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      nav("/dashboard");
    }catch{
      alert("Invalid login");
    }
  };

  return (
    <div className="auth">
      <div className="auth-box">
        <h2>Login</h2>

        <form onSubmit={submit}>
          <input placeholder="Email"
            onChange={e=>setForm({...form,email:e.target.value})}
          />
          <input type="password" placeholder="Password"
            onChange={e=>setForm({...form,password:e.target.value})}
          />
          <button className="primary">Login</button>
        </form>
      </div>
    </div>
  );
}