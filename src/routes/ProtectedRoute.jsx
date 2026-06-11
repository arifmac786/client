import { Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { useSelector } from "react-redux";


function ProtectedRoute({children}){
  const { isAuthenticated , user  } = useAuth()
//   const {isTrue} = useSelector(state=>state.auth.user)
 console.log(isAuthenticated)
  if(!isAuthenticated){
    return (
        <Navigate to="/login" replace />
    )
  }
  return children
}

export default ProtectedRoute