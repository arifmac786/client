import React from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import { Outlet } from 'react-router-dom'

function Layout() {
  return (
    <>
    <Navbar/>
    <div className="flex">
        <aside>
             <Sidebar/>
        </aside>
        <main>
            <Outlet/>
        </main>
    </div>
    </>
  )
}

export default Layout