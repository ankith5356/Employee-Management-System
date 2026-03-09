import React from 'react'

const AcceptTask = ({data}) => {
  return (
          <div className="flex-shrink-0  h-full w-[300px] rounded-2xl  bg-red-400">
        <div className="flex items-center justify-between p-5">
          <h3 className="text-sm bg-red-600 px-3 py-1 rounded">{data.category}</h3>
          <h4 className="tex-sm">{data.date}</h4>
        </div>
        <h2 className="text-2xl font-bold px-5">{data.title}</h2>
        <p className="mt-5 tex-sm px-5">
          {data.description}
        </p>
        <div className='mt-4 flex justify-between px-4 py-1 text-sm'>
            <button className='bg-green-400 px-2 py-1 rounded cursor-pointer active:scale-98'>Mark as Completed</button>
            <button className='bg-red-300 px-2 py-1 rounded cursor-pointer active:scale-98'>Mark as Failed</button>
        </div>
      </div>
  )
}

export default AcceptTask