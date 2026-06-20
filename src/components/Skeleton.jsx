import React from 'react'
import VideoCardSkeleton from './VideoCardSkeleton'

function Skeleton() {
  return (
    <div className='w-full min-h-full overflow-scroll  grid space-y-6 grid-cols-1 sm:grid-cols-2  lg:grid-cols-3 gap-2 xl:grid-cols-4'>
        {
            [1,2,3,4,5,6,7,8,9,10,11,12].map(elem=>(
                <VideoCardSkeleton/>
            ))
        }
    </div>
  )
}

export default Skeleton