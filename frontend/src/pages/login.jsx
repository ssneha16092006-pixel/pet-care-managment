import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // simple fake check for now
    if (email === "admin@gmail.com" && password === "12345") {
      alert("Login Successful!");
      navigate("/dashboard");
    } else {
      alert("Invalid credentials. Try admin@gmail.com / 12345");
    }
  };

  return (
    <div style={{display:'flex', justifyContent:'center', alignItems:'center', height:'100vh', background:'#f2f6fb'}}>
      <form onSubmit={handleSubmit} style={{background:'#fff', padding:30, borderRadius:8, boxShadow:'0 6px 18px rgba(0,0,0,0.08)', width:320}}>
        <h2 style={{textAlign:'center'}}>Login</h2>
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" required style={{width:'100%', padding:10, margin:'12px 0', borderRadius:6, border:'1px solid #ddd'}} />
        <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" required style={{width:'100%', padding:10, margin:'12px 0', borderRadius:6, border:'1px solid #ddd'}} />
        <button type="submit" style={{width:'100%', padding:10, borderRadius:6, border:'none', background:'#007bff', color:'#fff'}}>Login</button>
      </form>
    </div>
  );
}
