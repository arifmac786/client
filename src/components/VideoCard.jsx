import React from 'react'
import { RiVerifiedBadgeFill } from "react-icons/ri";
import { timeAgo } from '../utils/timeAgo';
import { useNavigate } from 'react-router-dom';




function VideoCard({title,views,videoId,dateAgo,channel,thumbnail}) {

  const navigate = useNavigate()

  const handleClick = async (data)=>{
    console.log("videoClicked",data)
    navigate(`/watch/${data}`)
    try {
     } catch (error) {
      
    }
  }
  return (
     <div className="cursor-pointer">
            <div className="w-full h-40 bg-blue-400 rounded" onClick={()=>handleClick(videoId)}>
              <img src={thumbnail} alt="thumbnail" className='w-full h-full object-cover' />
            </div>
            <h1 className='mt-2'>{title}</h1>
            <span className='flex mt-2 text-[#94A3B8] pr-2 items-center'> {channel}{""}<RiVerifiedBadgeFill/></span>
            <p className='text-[#94A3B8]'>{views || 0} views • {timeAgo(dateAgo)}</p>
     </div>
  )
}

export default VideoCard