import React, { useEffect } from 'react'
import { useGetCurrentUserQuery } from '../features/auth/authApi'
import { useDispatch } from 'react-redux'
import { clearUser, setUser } from '../features/auth/authSlice'

function useAuthBootstrap() {
     const dispatch = useDispatch()
     const {data,isSuccess,isError,isLoading} = useGetCurrentUserQuery()

  useEffect(()=>{
    if(isSuccess && data){
        dispatch(setUser(data.data))
    }
  },[isSuccess,dispatch])

  useEffect(()=>{
    if(isError){
        dispatch(clearUser())
    }
  },[isError,dispatch])

  return {
    isLoading
  }
}

export default useAuthBootstrap