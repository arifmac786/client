import React, { useEffect, useState } from 'react'
import Container from '../components/Container'
import { RiVerifiedBadgeFill } from "react-icons/ri";
import VideoCard from '../components/VideoCard';
import useAuth from '../hooks/useAuth';
import { useGetAllVideosQuery } from '../features/videos/videoApi';
import {timeAgo} from "../utils/timeAgo"
import VideoCardSkeleton from '../components/VideoCardSkeleton';
import { Link } from 'react-router-dom';
import Skeleton from '../components/Skeleton';

function Home() {
     const {data,isLoading,isFetching,isError} = useGetAllVideosQuery()
     const [videos,setVideos] = useState([])
      useEffect(()=>{
        if(data?.data?.docs){
            setVideos(data?.data?.docs)
        }
        },[data])
     console.log("j",videos)
     if(isLoading || isFetching){
      return (
        <Skeleton/>
      )
     }

    //  console.log(timeAgo(data.data.docs[0].createdAt))
     

    //  console.log("Videos",data.data.docs);
     
     return (
    <Container>
        <div className="w-full overflow-scroll grid space-y-6 grid-cols-1 sm:grid-cols-2  lg:grid-cols-3 gap-2 xl:grid-cols-4 ">

       {videos?.map((video)=>(
        <VideoCard
          key={video._id}
          videoId={video._id}
          thumbnail={video.thumbnail}
          title = {video.title}
          views = {video.views}
          dateAgo = {video.createdAt}
          channel={video.ownerDetails.username}
        />
       ))}


        

           
            
        </div>
    </Container>
  )
}

export default Home