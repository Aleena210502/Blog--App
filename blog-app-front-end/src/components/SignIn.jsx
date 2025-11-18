import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import NavBar from './NavBar';
import './Auth.css'; // Custom CSS for modern style

const SignIn = () => {
  const navigate = useNavigate();
  const [input, setInput] = useState({ email: "", password: "" });

  const inputHandler = (e) => setInput({ ...input, [e.target.name]: e.target.value });

  const readValues = () => {
    if (!input.email || !input.password) { alert("Please fill in all fields!"); return; }

    axios.post("http://localhost:3030/signin", input)
      .then(res => {
        if (res.data.status === "success") {
          sessionStorage.setItem("token", res.data.token);
          sessionStorage.setItem("userId", res.data.userId);
          sessionStorage.setItem("name", res.data.name);
          navigate("/create");
        } else {
          alert(res.data.status);
        }
      })
      .catch(err => { console.log(err); alert("Something went wrong!"); });
  }

  return (
    <div className="auth-page">
      <NavBar loggedIn={false} />
      <div className="auth-container d-flex justify-content-center align-items-center">
        <div className="auth-card p-4">
          <h3 className="text-center mb-4">Sign In</h3>
          <div className="mb-3">
            <label>Email</label>
            <input type="email" className="form-control" name="email" value={input.email} onChange={inputHandler} />
          </div>
          <div className="mb-3">
            <label>Password</label>
            <input type="password" className="form-control" name="password" value={input.password} onChange={inputHandler} />
          </div>
          <button className="btn btn-primary w-100 mb-2" onClick={readValues}>Sign In</button>
          <button className="btn btn-outline-light w-100" onClick={() => navigate("/signup")}>New User? Register</button>
        </div>
      </div>
    </div>
  )
}

export default SignIn;
