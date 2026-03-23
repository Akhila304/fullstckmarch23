import React, { useState } from 'react'
import { login } from "../services/authServices"
import "../App.css";

const Login = () => {
  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await login(form);
    localStorage.setItem("token", res.data.token);
    alert("login successful");
  };

  return (
    <form onSubmit={handleSubmit} class="forms">
      <h2>Login Form</h2>

      <input
        className="input"
        type="text"
        placeholder="enter email"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      /><br /><br />

      <input
        className="input"
        type="password"
        placeholder="enter password"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      /><br /><br />

      <button id="btn">login</button>
    </form>
  );
};

export default Login;
