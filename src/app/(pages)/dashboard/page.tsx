"use client"
import { signOut } from 'next-auth/react'
import React from 'react'

const Dashboard = () => {
  const handleSignOut = ()=> signOut()
  return (
    <>
      <div className='flex items-center justify-center mt-5 '>
        <button onClick={handleSignOut}>
        Sign Out
      </button>
      </div>
    
    <div className='min-h-screen text-center flex items-center justify-center text-6xl'>
      <div>

      </div>
      Dashboard
    </div>
    </>
  )
}

export default Dashboard
