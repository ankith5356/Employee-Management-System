import React from 'react'

const AcceptTask = () => {
  return (
          <div className="flex-shrink-0  h-full w-[300px] rounded-2xl  bg-red-400">
        <div className="flex items-center justify-between p-5">
          <h3 className="text-sm bg-red-600 px-3 py-1 rounded">High</h3>
          <h4 className="tex-sm">23 Feb 2026</h4>
        </div>
        <h2 className="text-2xl font-bold px-5">Study For 1 Hour</h2>
        <p className="mt-5 tex-sm px-5">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed
          temporibus explicabo veniam blanditiis repudiandae! Quibusdam!
        </p>
        <div className='mt-4 flex justify-between px-4 py-1 text-sm'>
            <button className='bg-green-400 px-2 py-1 rounded cursor-pointer active:scale-98'>Mark as Completed</button>
            <button className='bg-red-300 px-2 py-1 rounded cursor-pointer active:scale-98'>Mark as Failed</button>
        </div>
      </div>
  )
}

export default AcceptTask