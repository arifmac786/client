import React from 'react'
import { useSelector } from 'react-redux'

function useAuth() {
   const user = useSelector(state=>state.auth.user)

   return {
    user,
    isAuthenticated:!!user
   }
}

export default useAuth