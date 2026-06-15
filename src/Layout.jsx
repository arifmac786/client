import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import { Outlet } from 'react-router-dom'

function Layout() {
    const [isSidebarOpen,setIsSidebarOpen] = useState(true)

    const toggleSidebar = () => {
       setIsSidebarOpen(prev=>!prev)
    }

  return (
    <>
    <Navbar toggleSidebar = {toggleSidebar}/>
    <div className="flex w-full">
       {isSidebarOpen && <aside className=' md:w-1/4 lg:w-1/5 hidden md:block  '>
              <Sidebar/>
        </aside>}
        <main className='flex-1'>
            <Outlet/>
        </main>
    </div>
    </>
  )
}

export default Layout