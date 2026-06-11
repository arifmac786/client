import React from 'react'
import { RiVerifiedBadgeFill } from "react-icons/ri";


function VideoCard({title,views,dateAgo,channel,thumbnail}) {
  return (
     <div className="cursor-pointer">
            <div className="w-full h-40 bg-blue-400 rounded"></div>
            <h1 className='mt-2'>{title}</h1>
            <span className='flex mt-2 text-[#94A3B8] items-center'> {channel}<RiVerifiedBadgeFill/></span>
            <p className='text-[#94A3B8]'>{views} • {dateAgo} ago</p>
     </div>
  )
}

export default VideoCard