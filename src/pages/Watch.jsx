import React, { useEffect, useState } from 'react'
import { Link, NavLink, useParams } from 'react-router-dom'
import { useGetVideoByIdQuery, useIncrementViewsMutation } from '../features/videos/videoApi'
import { timeAgo } from '../utils/timeAgo';
import { useToggleSubscribeMutation } from '../features/subscribe/subscribeApi';
import { BiDislike, BiLike, BiSolidLike } from 'react-icons/bi';
import { useToggleLikeMutation } from '../features/like/likeApi';
import { FaBell, FaRegBell } from 'react-icons/fa';

function Watch() {
    const { videoId ,channelId } = useParams()
    const {data,isLoading,isFetching , refetch} = useGetVideoByIdQuery(videoId)
    const [toggleSubscribe ] = useToggleSubscribeMutation()
    const [incrementViews] = useIncrementViewsMutation()
    const [toggleLike] = useToggleLikeMutation()

    useEffect(()=>{
        incrementViews(videoId)
    },[videoId])
    


    const handleSubscribe = async ()=>{
        console.log(data.data.owner)
        try {
            const response = await toggleSubscribe(data?.data?.owner).unwrap()
            refetch()
            console.log(response)
        } catch (error) {
            console.log(error)
        }
    }

    const handleLike = async ()=>{
       try {
          const response = await toggleLike(videoId).unwrap()
          console.log(response)
          refetch()
       } catch (error) {
        
       }
    }
     
    if(isLoading){
        return (
            <div className="">Loading</div>
        )
    }


    console.log(data)
  return (
    <div className='w-full md:flex overflow-x-hidden border border-[#334155]'>
        <div className=" md:w-4/6 p-3 bg-[#]">
           <div className="">
            <video src={data?.data?.videoFile} controls className='w-full'></video>
           </div>

           <div className="py-3 px-1">
            <div className="text-lg">
                {data?.data?.title}
            </div>
            <div className="flex gap-5 text-sm">
                <span>{data?.data?.views} views</span>    
                <span>{timeAgo(data?.data?.createdAt)}</span>
            </div>
            <div className="flex  mt-4 items-center justify-between ">
                <div className="flex   gap-4 md:gap-4 items-center">
                    <Link to = {`/channel/${data?.data?.ownerDetails?.username}`} className="w-10 p-4 bg-blue-200 text-yellow-800 text-lg font-bold h-10 border flex items-center justify-center rounded-full " >{data?.data?.ownerDetails?.username[0].toUpperCase()}</Link>
                    <div className="w-full  px-2 ">
                    <div className="">
                        <div className="">{data?.data?.ownerDetails?.username}</div>
                        <div className="text-[#94A3B8] flex text-sm">
                            <span>{data?.data?.ownerDetails?.subscribersCount}</span>
                            <span className='ml-1'> subscribers</span> 
                        </div>
                    </div>
                   </div>
                    <button className={data?.data?.ownerDetails?.isSubscribed ? `bg-gray-500 p-2 hidden md:block md:px-3 md:py-3 rounded-full cursor-pointer ` : `bg-red-500 p-2 md:px-3 md:py-3 rounded-full  hidden md:block cursor-pointer`} onClick={handleSubscribe}>{data?.data?.ownerDetails?.isSubscribed ? "Subscribed" : "Subscribe"}</button>
                     <button className = " md:hidden" onClick={handleSubscribe}>
                        {data?.data?.ownerDetails?.isSubscribed ?
                         <FaBell className='text-blue-400' size={30}/>  : <FaRegBell size={30}/>
                    }
                     </button>
                </div>
                <div className="border border-slate-500 flex justify-between gap-2 rounded-full   p-3">
                       <div className="flex ">
                        {!data?.data?.isLiked ? 
                         <BiLike onClick={handleLike} size={25} className='cursor-pointer'/>
                         : <BiSolidLike onClick={handleLike} size={25} color='#7dbef2' className='cursor-pointer'/>
                        }
                         <span >{data?.data?.likesCount}</span>
                       </div>
                       <div className="border"></div>
                       <div className="flex">
                        <BiDislike size={25} className='cursor-pointer'/>

                        <span>1.2k</span>
                       </div>
                </div>
            </div>
           </div>
            
        </div>
        <div className="border hidden md:block border-[#334155] p-4 flex-1">
             <div className="border-b border-[#334155] py-2 flex gap-3">
                <NavLink
  className={({ isActive }) =>`flex items-center
    ${isActive ? "bg-[#3B82F6]" : "bg-[#1E293B]"}
    justify-center text-sm px-2 rounded py-[3px]`
  }
>
  All
</NavLink>

<NavLink
  className={({ isActive }) =>`flex items-center
    ${isActive ? "bg-[#3B82F6]" : "bg-[#1E293B]"}
    justify-center text-sm px-2 rounded py-[3px]`
  }
>
  Related
</NavLink>
             </div>
        </div>
    </div>
  )
}

export default Watch