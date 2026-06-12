import React, { useState } from 'react'
import Logo from '../components/Logo'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { authApi, useLoginMutation } from '../features/auth/authApi'
import toast from "react-hot-toast"
import { setUser } from '../features/auth/authSlice'
import useAuth from '../hooks/useAuth'


function Login() {
    const [email,setEmail] = useState('')
    const [password,setPassword] = useState('')
    const dispatch = useDispatch()
    const navigate = useNavigate()

    



   const [login,{isLoading}] =  useLoginMutation()

 
    const handleSubmit =async (e)=>{
       e.preventDefault()
       try {

         const response =await login({email,password}).unwrap()
         toast.success(response?.message)

         setEmail('')
         setPassword('')

         navigate("/")
            
       } catch (error) {
          console.log(error)
          toast.error(error?.data?.message)
       }
    }

  return (
    <div className='w-full h-screen flex items-center justify-center'>
      <div className="w-full p-8 bg-[#1E293B] h-screen sm:h-auto max-w-md rounded p-3">
        <div className="flex py-3 items-center justify-center">
            <Logo/>
        </div>
        <div className="text-center mb-8">
              <h1 className='font-bold text-xl'> Welcome Back !</h1>
              <p className='text-[#94A3B8]'>Login to continue</p>
        </div>

        <form onSubmit={handleSubmit} >
          <label htmlFor="">Email</label>
          <input 
          type="text" 
          placeholder='arif@example.com'  
          className='w-full border-2 p-2 rounded mt-1 border-[#334155] mb-3'
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          />
         <div className="">
           <label htmlFor="">Password</label>
          <input 
          type="text" 
          placeholder='1@#@DF#@$FWF'  
          className='w-full border-2 p-2 rounded mt-1 border-[#334155] mb-3'
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          />

         </div>
         <Link to = "/">GO</Link>
         <button type='submit' className='w-full p-2 bg-[#3B82F6] cursor-pointer rounded mt-8'>{isLoading ? "•••" : "Login"}</button>
        </form>
        <p className='text-center mt-1'>Create new account? <Link className='text-[#3B82F6]' to="/signup">Signup</Link></p>

      </div>     
    </div>
  )
}

export default Login