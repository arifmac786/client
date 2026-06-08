import React from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import { Outlet } from 'react-router-dom'

function Layout() {
  return (
    <>
    <Navbar/>
    <div className="flex w-full">
        <aside className='w-1/6'>
             <Sidebar/>
        </aside>
        <main className='flex-1'>
            <Outlet/>
        </main>
    </div>
    </>
  )
}

export default Layout