import { Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { useSelector } from "react-redux";
import { useGetCurrentUserQuery } from "../features/auth/authApi";


function ProtectedRoute({children}){
  const { isAuthenticated , user  } = useAuth()

        if(!isAuthenticated){
            return <Navigate to = "/login" replace/>
        }

        return children

}

export default ProtectedRoute