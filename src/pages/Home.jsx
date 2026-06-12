import React from 'react'
import Container from '../components/Container'
import { RiVerifiedBadgeFill } from "react-icons/ri";
import VideoCard from '../components/VideoCard';
import useAuth from '../hooks/useAuth';

function Home() {
 
  return (
    <Container>
        <div className="w-full overflow-scroll grid space-y-6 grid-cols-1 sm:grid-cols-2  lg:grid-cols-3 gap-2 xl:grid-cols-4 ">

        <VideoCard
          title = "How to Earn money with coding"
          views = "1.2M"
          dateAgo = "2 years"
          channel="hitesh choudhary"
        />
        <VideoCard
          title = "How to Earn money with coding"
          views = "1.2M"
          dateAgo = "2 years"
          channel="hitesh choudhary"
          thumbnail = ""
        />

           
            
        </div>
    </Container>
  )
}

export default Home