import React from 'react'

function Container({children}) {
  return (
    <div className='w-full shadow-lg shadow-black rounded p-4 h-[90vh] bg-[#1E293B]'>{children}</div>
  )
}

export default Container