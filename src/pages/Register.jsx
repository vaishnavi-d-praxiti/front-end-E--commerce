
import React, { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";
const Register = () => {
  const [form,setForm]=useState({email:"",username:"",password:""});
  const navigate = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    try{
      await API.post("auth/register/", form);
      alert("Registered. Please login.");
      navigate("/login");
    }catch(err){
      console.error(err);
      alert("Registration error");
    }
  };
  return (
    <div className="col-md-6 offset-md-3">
      <div className="card p-4 card-modern">
        <h3 className="mb-3">Create Account</h3>
        <form onSubmit={submit}>
          <input name="email" className="form-control my-2" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
          <input name="username" className="form-control my-2" placeholder="Username" value={form.username} onChange={e=>setForm({...form,username:e.target.value})}/>
          <input name="password" className="form-control my-2" placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/>
          <div className="d-flex justify-content-between align-items-center mt-3">
            <button className="btn btn-success">Register</button>
            <a href="/login">Already have account?</a>
          </div>
        </form>
      </div>
    </div>
  );
};
export default Register;
