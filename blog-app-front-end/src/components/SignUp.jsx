import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import NavBar from './NavBar';
import './Auth.css';

const SignUp = () => {
  const navigate = useNavigate();
  const [input, setInput] = useState({ name: "", phone: "", email: "", password: "", cnfPass: "" });

  const inputHandler = (e) => setInput({ ...input, [e.target.name]: e.target.value });

  const readValues = () => {
    if (input.password !== input.cnfPass) { alert("Password mismatch"); return; }

    axios.post("http://localhost:3030/signup", {
      name: input.name,
      phone: input.phone,
      email: input.email,
      password: input.password
    }).then(res => {
      if (res.data.status === "success") {
        alert("Registered Successfully");
        navigate("/signin");
      } else alert(res.data.status);
    }).catch(err => { console.log(err); alert("Something went wrong!"); });
  }

  return (
    <div className="auth-page">
      <NavBar loggedIn={false} />
      <div className="auth-container d-flex justify-content-center align-items-center">
        <div className="auth-card p-4">
          <h3 className="text-center mb-4">Sign Up</h3>
          {["name","phone","email","password","cnfPass"].map(field =>
            <div className="mb-3" key={field}>
              <label className="form-label">{field.charAt(0).toUpperCase() + field.slice(1)}</label>
              <input 
                type={field.includes("password") ? "password" : field==="email"?"email":"text"} 
                className="form-control" name={field} value={input[field]} onChange={inputHandler} 
              />
            </div>
          )}
          <button className="btn btn-primary w-100 mb-2" onClick={readValues}>Register</button>
          <button className="btn btn-outline-light w-100" onClick={() => navigate("/signin")}>Back to Login</button>
        </div>
      </div>
    </div>
  )
}

export default SignUp;
