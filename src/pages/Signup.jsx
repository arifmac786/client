import React, { useState } from 'react'
import Logo from '../components/Logo'
import { Link } from 'react-router-dom'

function Signup() {
  const [fullname,setFullname] = useState('')
  const [email,setEmail] = useState('')
  const [username,setUsername] = useState('')
  const [password,setPassword] = useState('')

  const handleSubmit = (e)=>{
    e.preventDefault()
    console.log(fullname,"\n",email,"\n",username,"\n",password)
  }

  return (
    <div className='w-full h-screen flex items-center justify-center'>
      <div className="w-full p-8 bg-[#1E293B] h-screen sm:h-auto max-w-md rounded p-3">
        <div className="flex py-3 items-center justify-center">
            <Logo/>
        </div>
        <div className="text-center mb-8">
              <h1 className='font-bold text-xl'>Create Account !</h1>
              <p className='text-[#94A3B8]'>Join stream<span className='text-[#3B82F6]'>verse</span> today</p>
        </div>

        <form  onSubmit={handleSubmit}>
          <label htmlFor="">Full Name</label>
          <input 
          type="text" 
          placeholder='Arif Ansari'  
          className='w-full border-2 p-2 rounded mt-1 border-[#334155] mb-3'
          value={fullname}
          onChange={(e)=>setFullname(e.target.value)}
          />
          <label htmlFor="">User Name</label>
          <input 
          type="text" 
          placeholder='arif_ansari'  
          className='w-full border-2 p-2 rounded mt-1 border-[#334155] mb-3'
          value={username}
          onChange={(e)=>setUsername(e.target.value)}
          />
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
         <button type='submit' className='w-full p-2 bg-[#3B82F6] cursor-pointer rounded mt-8'>Register</button>
        </form>
        <p className='text-center mt-1'>Already have an account? <Link className='text-[#3B82F6]' to="/login">Login</Link></p>

      </div>     
    </div>
  )
}

export default Signup