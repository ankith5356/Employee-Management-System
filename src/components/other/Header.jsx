import React from 'react'

const Header = ({data}) => {

  const logOutUser=()=>{
    localStorage.setItem('loggedInUser','')
    window.location.reload()
  }
  return (
    <div className='flex items-end justify-between'>
        <h1
         className='text-2xl font-semibold'>Hello ,<br /> <span className='text-3xl '> username 👋</span>
         </h1>

        <button 
        onClick={logOutUser}
        className='bg-red-400 rounded-2xl text-lg font-medium cursor-pointer active:scale-98 px-3 py-2'>
            Log Out</button>
    </div>
  )
}

export default Header