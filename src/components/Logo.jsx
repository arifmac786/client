import React from 'react'
import { FaPlay } from "react-icons/fa";


function Logo() {
  return (
    <div className='flex items-center gap-2'>
    <FaPlay className='text-[#3B82F6] text-2xl'/>
    <h1 className='text-xl text-[#F8FAFC] font-bold'>
        Steam <span className='text-[#3B82F6]'>Verse</span>
    </h1>
    </div>
  )
}

export default Logo