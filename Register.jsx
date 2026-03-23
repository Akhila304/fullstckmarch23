import React from 'react'
import { useState } from 'react';
import { register } from '../services/authServices';
import "../App.css";


const Register = () => {
    const [form,setForm]=useState({
        name:"",
        email:"",
        password:""
    });

    const handleSubmit=async(e)=>{
        e.preventDefault();
        await register(form);
        alert("registered successfully");
    }


  return (
    <form onSubmit={handleSubmit} class="forms">
        <h2>Registration Form</h2>
        <input class="input" type="text" placeholder='enter name'
        onChange={(e)=>setForm({...form,name:e.target.value})}/><br/><br/>

         <input class="input" type="text" placeholder='enter email'
        onChange={(e)=>setForm({...form,email:e.target.value})}/><br/><br/>

         <input class="input" type="text" placeholder='enter password'
        onChange={(e)=>setForm({...form,password:e.target.value})}/><br/><br/> 

        <button id="btn">register</button>

    </form>
  )
}

export default Register
