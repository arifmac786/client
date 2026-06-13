import React, { useEffect } from 'react'
import { useGetAllVideosQuery } from '../features/videos/videoApi'

function useVideo() {
    const {data,isLoading,isFetching,isError} = useGetAllVideosQuery()
    
  
    return {
        data,isLoading,isFetching,
    }
}

export default useVideo