import React from 'react'
 




function VideoCardSkeleton() {

   
  return (
     <div className="cursor-pointer">
            <div className="w-full h-40 bg-gray-700 rounded" >
            
            </div>
            <h1 className='mt-2 w-full bg-gray-700 p-2'></h1>
            <h1 className='mt-2 w-full bg-gray-700 p-2'></h1>
            <div className='flex gap-3 mt-2 text-[#94A3B8]  items-center'>  
                <div className="bg-gray-700  w-1/3 p-2"></div>
                <div className="bg-gray-700 w-full p-2"></div>
            </div>
            
     </div>
  )
}

export default VideoCardSkeleton