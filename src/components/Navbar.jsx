import React from 'react'
import Logo from './Logo'
import { MdMic } from "react-icons/md";
import { FiUpload } from "react-icons/fi";
import { IoIosNotifications } from "react-icons/io";
import { FaUserAlt } from "react-icons/fa";
import { CiMenuBurger, CiMenuFries, CiSearch } from "react-icons/ci";


function Navbar() {
  return (
    <div className='w-full bg-[#0B1120] sticky top-0 py-5 px-4  border-[#334155] flex items-center justify-between '>
       <div className="flex gap-3 items-center ">
         <CiMenuBurger size={25} className='cursor-pointer md:hidden '/>

       <Logo/>
       </div>
       <div className=' hidden md:flex  items-center justify-center gap-2 w-1/3'>
          <div className="flex border px-3 bg-[#1E293B] border-[#334155] rounded-full  py-2 w-full  ">
             <input type="text"  placeholder='Search videos' className='outline-none flex-1'  />
            <CiSearch size={25} className='cursor-pointer w-[25px]'/>
          </div>
         <div className=" bg-[#334155] cursor-pointer  p-2 rounded-full">
            <MdMic size={25}/>
         </div>
       </div>
       <div className="flex items-center justify-center space-x-8 mr-10">
            <div className=" items-center hidden md:flex justify-center gap-2 bg-[#334155] px-3 cursor-pointer py-2 rounded-full">
                <FiUpload size={19}/>
                <span className='text-sm'>Upload</span>
            </div>
            <div className=" items-center flex  md:hidden justify-center gap-2 bg-[#334155] px-3 cursor-pointer py-2 rounded-full">
                <CiSearch size={19} fontWeight={500}/>
             </div>
            
            <div className="cursor-pointer hidden md:block relative ">
                <IoIosNotifications size={27}/>
                <span className='absolute -top-2 bg-red-500 rounded-full p-1 text-sm w-[20px] h-[20px] text-center flex items-center justify-center left-3'>1</span>
            </div>
            <div className="bg-[#334155] cursor-pointer p-2 rounded-full">
                <FaUserAlt/>
            </div>
       </div>
        
    </div>
  )
}

export default Navbar