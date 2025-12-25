import React from 'react'
import { useNavigate } from 'react-router-dom'

const Aside = ({email}) => {
    const navigate = useNavigate();
    const logout = ()=>{
    localStorage.removeItem("user");
    navigate("/")
   }
  return (
    <div>
      <div className='h-190 w-70 bg-gray-800 px-6 flex flex-col '>
        <div className="up flex flex-col gap-12 ">
           <h1 className='font-bold text-3xl py-9 text-white'>E-commerce</h1>
           <div className='h-24 w-[90%] border-2 border-white rounded'>
            <h2 className='px-3 py-2 text-xl text-gray-400'>Logged in as :</h2>
            <h2>{email}</h2>
           </div>
           <div className='flex flex-col gap-7 text-xl font-semibold text-white '>
            <a href="">Home</a>
            <a href="/">Products</a>
            <a href="">Users</a>
           </div>
        </div>
        <div className="down py-40 flex flex-col gap-2 ">
            <button 
            onClick={logout}
            className=' px-14 rounded py-2 bg-white'>Logout</button>
            <p className='text-gray-400 px-3'>@E-commerce app</p>
        </div>
      </div>
    </div>
  )
}

export default Aside
