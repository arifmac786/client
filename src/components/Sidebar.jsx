import React from 'react'
import { FaHome } from 'react-icons/fa'
import { GoHomeFill } from "react-icons/go";
import { SiYoutubeshorts } from "react-icons/si";
import { MdSubscriptions } from "react-icons/md";
import { MdHistory } from "react-icons/md";
import { FiClock } from "react-icons/fi";
import { BiLike } from "react-icons/bi";
import { RiPlayListFill } from "react-icons/ri";
import { MdExpandMore } from "react-icons/md";
import { FaFire } from "react-icons/fa6";
import { IoMdMusicalNotes } from "react-icons/io";
import { MdSportsEsports } from "react-icons/md";
import { BiNews } from "react-icons/bi";
import { PiTrophyBold } from "react-icons/pi";

function Sidebar() {
    const lists = [
        {
            title:"Home",
            url:'/',
            icon:<GoHomeFill size={20}/>
        },
        {
            title:"Shorts",
            url:'/shorts',
            icon:<SiYoutubeshorts size={20}/>
        },
        {
            title:"Subscriptions",
            url:'/subscriptions',
            icon:<MdSubscriptions size={20}/>
        },
    ]

    const library = [
        {
            title:"History",
            url:'/history',
            icon:<MdHistory size={20}/>
        },
        {
            title:"Watch Later",
            url:'/watch-later',
            icon:<FiClock size={20}/>
        },
        {
            title:"Liked Videos",
            url:'/liked-videos',
            icon:<BiLike size={20}/>
        },
        {
            title:"Playlists",
            url:'/playlists',
            icon:<RiPlayListFill size={20}/>
        },
    ]

    const explores = [
        {
            title:"Trending",
            url:'/trending',
            icon:<FaFire size={20}/>
        },
        {
            title:"Music",
            url:'/music',
            icon:<IoMdMusicalNotes size={20}/>
        },
        {
            title:"Gaming",
            url:'/gaming',
            icon:<MdSportsEsports size={20}/>
        },
        {
            title:"News",
            url:'/news',
            icon:<BiNews size={20}/>
        },
        {
            title:"Sports",
            url:'/sports',
            icon:<PiTrophyBold size={20}/>
        },
    ]
  return (
    <div className='fixed   p-4'>
        <div className="space-y-2 border-b border-[#334155] pb-2">
             {
               lists.map((list)=>(
                <div key={list.title} className="flex items-center px-3 py-1 rounded   cursor-pointer gap-4 hover:bg-[#60A5FA]">
                    {list.icon}
                    {list.title}
                </div>
               ))
             }
        </div>
        <div className="py-3 border-b border-[#334155]">
            <p className='text-[#94A3B8]'>Library</p>
            {
                library.map(list=>(
                    <div key={list.title} className="flex items-center px-3 py-1 rounded   cursor-pointer gap-4 hover:bg-[#60A5FA]">
                    {list.icon}
                    {list.title}
                </div>
                ))
            }
        </div>
         <div className=" ">
             <p className='text-[#94A3B8]'>Subscriptions</p>
           
                   <div className=" h-[100px] overflow-scroll">
                     <div  className="flex items-center px-3 py-1 rounded   cursor-pointer gap-4 hover:bg-[#60A5FA]">
                    <div className='w-[20px] h-[20px] bg-yellow-400 rounded-full'></div>
                    <span>code with harry</span>
                    </div>
                     <div  className="flex items-center px-3 py-1 rounded   cursor-pointer gap-4 hover:bg-[#60A5FA]">
                    <div className='w-[20px] h-[20px] bg-green-400 rounded-full'></div>
                    <span>hitesh choudhary</span>
                    </div>
                    <div  className="flex items-center px-3 py-1 rounded   cursor-pointer gap-4 hover:bg-[#60A5FA]">
                    <div className='w-[20px] h-[20px] bg-pink-400 rounded-full'></div>
                    <span>Apna College</span>
                    </div>
                    <div  className="flex items-center px-3 py-1 rounded   cursor-pointer gap-4 hover:bg-[#60A5FA]">
                    <div className='w-[20px] h-[20px] bg-blue-400 rounded-full'></div>
                    <span>Chai aur code</span>
                    </div>
                   </div>

                   <div className="flex items-center mt-4 gap-2">
                     <MdExpandMore size={25}/>
                     show more
                   </div>

                
            
         </div>
        <div className="py-3 border-b border-[#334155]">
            <p className='text-[#94A3B8]'>Explore</p>
            {
                explores.map(list=>(
                    <div key={list.title} className="flex items-center px-3 py-1 rounded   cursor-pointer gap-4 hover:bg-[#60A5FA]">
                    {list.icon}
                    {list.title}
                </div>
                ))
            }
        </div>
       
    </div>
  )
}

export default Sidebar