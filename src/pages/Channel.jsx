import React from 'react'
import { useParams } from 'react-router-dom'
import { useGetChannelProfileQuery } from '../features/auth/authApi'
import { RiVerifiedBadgeFill } from "react-icons/ri";
import { useToggleSubscribeMutation } from '../features/subscribe/subscribeApi';

function Channel() {
    const {username} = useParams()
    const {data,isLoading} = useGetChannelProfileQuery(username)
    const [toggleSubscribe] = useToggleSubscribeMutation()

    
  
    if(isLoading){
        return <div className="">Loading...</div>
    }

    const handleSubscription = async ()=>{
        try {
          const res =   await toggleSubscribe(data?.data?._id).unwrap()
          
        } catch (error) {
            console.log(error)
        }
    }

    console.log(data.data.isSubscribed)


  return (
    <div>
        <div className="w-full min-h-screen border border-slate-500 p-3">
            <div className="w-full min-h-[20vh] bg-[#1e293b]">
                
            </div>
            <div className="flex">
                <div className="bg-[#1e293b] rounded-full m-3 h-40 w-40"></div>
                <div className=" flex-1  p-2 ">
                   <div className="flex items-center gap-2">
                     <h1 className='font-bold text-2xl'>{data?.data?.username}</h1>
                    <RiVerifiedBadgeFill size={20}/>
                   </div>
                    <div className="flex gap-4 ">
                        <p className='text-slate-300'>{data?.data?.totalSubscribers} subscribers</p>
                        <p className='text-slate-300'>{data?.data?.totalSubscribedTo} subscribers</p>
                    </div>
                    <p className='text-slate-400'>Hey ! everyone , I am Arif and i make code video to teach coding to everyone</p>
                    <button onClick={handleSubscription} className={`${data?.data?.isSubscribed ? "bg-[#1e293b] " : "bg-red-500"} mt-4 cursor-pointer  py-2 px-3 rounded-full`}>
                        {data?.data?.isSubscribed ? "Subscribed": "Subscribe"}</button>
                </div>
            </div>

        </div>
    </div>
  )
}

export default Channel