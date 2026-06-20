import { Route, Routes } from "react-router-dom"
import Layout from "./Layout"
import Signup from "./pages/Signup"
import Login from "./pages/Login"
import Home from "./pages/Home"
import useAuthBootstrap from "./hooks/useAuthBootstrap"
import ProtectedRoute from "./routes/ProtectedRoute"
import PublicRoute from "./routes/PublicRoute"
import Profile from "./pages/Profile"
import Watch from "./pages/Watch"
import Upload from "./pages/Upload"
import Skeleton from "./components/Skeleton"
import Channel from "./pages/Channel"
 
function App() {
 
  const {isLoading } = useAuthBootstrap()




  if(isLoading ){
    return (
      <div className="min-h-screen w-full flex items-center justify-center ">Loading...</div>
    )
  }

  
let colors = {
primary: "#3B82F6",
primaryHover: "#60A5FA",
background: "#0B1120",
surface: "#1e293b",
border: "#334155",
text: "#F8FAFC",
muted: "#94A3B8",
success: "#22C55E",
error: "#EF4444",
}


  return (
    <Routes>
      <Route path='/' element={<ProtectedRoute><Layout/></ProtectedRoute>}>
         <Route path='' element={<Home/>}/>
         <Route  path =  "/watch/:videoId" element = {<Watch/>}/>
         <Route path = "/upload" element = {<Upload/>} />
         <Route path = "/channel/:username" element = {<Channel/>} />
      </Route>
     
      <Route path="/signup" element = {
        <PublicRoute>
          <Signup/>
         </PublicRoute>
        }/>
      <Route path="/login" element = {
        <PublicRoute>
          <Login/>
         </PublicRoute>
        }/>
    </Routes>
  )
}

export default App