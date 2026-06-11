import { Route, Routes } from "react-router-dom"
import Layout from "./Layout"
import Signup from "./pages/Signup"
import Login from "./pages/Login"
import Home from "./pages/Home"
import useAuthBootstrap from "./hooks/useAuthBootstrap"
 
function App() {

  const {isLoading} = useAuthBootstrap()

  if(isLoading){
    return (
      <div className="min-h-screen w-full flex items-center justify-center ">Loading...</div>
    )
  }

  
let colors = {
primary: "#3B82F6",
primaryHover: "#60A5FA",
background: "#0B1120",
surface: "#1E293B",
border: "#334155",
text: "#F8FAFC",
muted: "#94A3B8",
success: "#22C55E",
error: "#EF4444",
}


  return (
    <Routes>
      <Route path='/' element  = {<Layout/>}>
         <Route path='' element={
          
            <Home/>
         
          }/>
         

      </Route>
      <Route path="/signup" element = {<Signup/>}/>
      <Route path="/login" element = {<Login/>}/>
    </Routes>
  )
}

export default App