import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Signup = () => {

  const userDetail = {
    name:"",
    email:"",
    phone:"",
    password:""
  }

  const [data, setData] = useState(userDetail)
  const navigate = useNavigate()

  const handleInput = (e) => {
    const { name, value } = e.target
    setData({ ...data, [name]: value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!data.name || !data.email || !data.password) {
      alert("Please enter all details")
      return
    }
    else{
          const getData = JSON.parse(localStorage.getItem("user") || "[]")
            let arr =[];
            arr = [...getData];
            arr.push(data)

         localStorage.setItem("user",JSON.stringify(arr))
         navigate("/login")
         alert("SignUp successfully")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-[#05080f] to-black">
      <div className="w-full max-w-md text-white px-6">

        <h1 className="text-3xl font-semibold mb-1">Create account</h1>
        <p className="text-gray-400 mb-10">Sign up to get started</p>

        <form className="space-y-6" onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={data.name}
            onChange={handleInput}
            className="w-full bg-transparent border-b border-gray-500 outline-none py-2"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={data.email}
            onChange={handleInput}
            className="w-full bg-transparent border-b border-gray-500 outline-none py-2"
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={data.phone}
            onChange={handleInput}
            className="w-full bg-transparent border-b border-gray-500 outline-none py-2"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={data.password}
            onChange={handleInput}
            className="w-full bg-transparent border-b border-gray-500 outline-none py-2"
          />

          <button
            type="submit"
            className="w-full bg-white text-black font-semibold py-3 rounded-md hover:bg-gray-200"
          >
            Sign Up
          </button>
        </form>

        <p className="text-center text-gray-400 mt-6 text-sm">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-white cursor-pointer hover:underline"
          >
            Log in
          </span>
        </p>

      </div>
    </div>
  )
}

export default Signup
