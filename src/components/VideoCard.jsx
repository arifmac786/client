import React from 'react'
import { RiVerifiedBadgeFill } from "react-icons/ri";
import { timeAgo } from '../utils/timeAgo';




function VideoCard({title,views,dateAgo,channel,thumbnail}) {
  return (
     <div className="cursor-pointer">
            <div className="w-full h-40 bg-blue-400 rounded">
              <img src={thumbnail} alt="thumbnail" className='w-full h-full object-cover' />
            </div>
            <h1 className='mt-2'>{title}</h1>
            <span className='flex mt-2 text-[#94A3B8] pr-2 items-center'> {channel}{""}<RiVerifiedBadgeFill/></span>
            <p className='text-[#94A3B8]'>{views || 0} views • {timeAgo(dateAgo)}</p>
     </div>
  )
}

export default VideoCard