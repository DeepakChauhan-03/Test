import React from 'react'
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Login = () => {
 const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");

    const navigate = useNavigate();
    
    const handleInput = (event) =>{
        const value = event.target.value;
        const name = event.target.name;
        if("email"== name){
            setEmail(value)
        }
        if("password" == name){
            setPassword(value)
        }
    }

    const handleSubmit = (event)=>{
     event.preventDefault();
     //empty fields
     if(email == "" || password ==""){
      alert("Please enter your details")
     }
     else{
      const getDetails = JSON.parse(localStorage.getItem("user"))
      getDetails.map((currentval)=>{
      console.log(currentval)
      let storeEmail = currentval.email;
      let storePassword = currentval.password;
      if(storeEmail == email && storePassword == password){
          navigate("/home")
          alert("login successfully")
          
      }
      else{
        return alert("Invalid email or password")
      }
     })
     }
    }

  return (
    <div>
       <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-[#05080f] to-black">
      
      <div className="w-full max-w-md text-white px-6">
        <h1 className="text-3xl font-semibold mb-1">Welcome back</h1>
        <p className="text-gray-400 mb-10">Sign in to continue</p>

        <form 
        onSubmit={handleSubmit}
        className="space-y-6">
          
          <input
            type="email"
            name='email'
            onChange={handleInput}
            placeholder="Email"
            className="w-full bg-transparent border-b border-gray-500 outline-none py-2 text-sm focus:border-white"
          />

          <input
            onChange={handleInput}
            name='password'
            type="password"
            placeholder="Password"
            className="w-full bg-transparent border-b border-gray-500 outline-none py-2 text-sm focus:border-white"
          />

          <div className="flex items-center justify-between text-sm text-gray-400">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="accent-white" />
              Remember me
            </label>
            <span className="cursor-pointer hover:text-white">
              Forgot password?
            </span>
          </div>

          <button
            type="submit"
            className="w-full bg-white text-black font-semibold py-3 rounded-md mt-6 hover:bg-gray-200 transition"
          >
            Sign In
          </button>
        </form>

        <p className="text-center text-gray-400 mt-6 text-sm">
          Don&apos;t have an account?{" "}
          <a 
          href='/'
          className="text-white cursor-pointer hover:underline">
            Sign up
          </a>
        </p>

      </div>
    </div>
    </div>
  )
}

export default Login
