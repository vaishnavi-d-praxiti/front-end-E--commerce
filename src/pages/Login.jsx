
import React, { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";
const Login = () => {
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const navigate = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    try{
      const res = await API.post("auth/login/", { email, password });
      localStorage.setItem("access_token", res.data.access);
      try{
        const profile = await API.get("admin/profile/");
        localStorage.setItem("role", profile.data.role || "admin");
      }catch(e){
        localStorage.setItem("role","user");
      }
      alert("Login successful");
      navigate("/");
    }catch(err){
      console.error(err);
      alert("Invalid credentials");
    }
  };
  return (
    <div className="col-md-6 offset-md-3">
      <div className="card p-4 card-modern">
        <h3 className="mb-3">Login</h3>
        <form onSubmit={submit}>
          <input className="form-control my-2" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input className="form-control my-2" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          <div className="d-flex justify-content-between align-items-center mt-3">
            <button className="btn btn-primary">Sign In</button>
            <a href="/register">Create account</a>
          </div>
        </form>
      </div>
    </div>
  );
};
export default Login;
