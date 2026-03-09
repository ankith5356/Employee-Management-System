import React from 'react'

const NewTask = ({data}) => {
  return (
         <div className="flex-shrink-0  h-full w-[300px] rounded-2xl  bg-green-400">
        <div className="flex items-center justify-between p-5">
          <h3 className="text-sm bg-red-600 px-3 py-1 rounded">{data.category}</h3>
          <h4 className="tex-sm">{data.date}</h4>
        </div>
        <h2 className="text-2xl font-bold px-5">{data.title}</h2>
        <p className="mt-5 tex-sm px-5">
         {data.description}
        </p>
         <div className='mt-4 flex items-center  justify-center text-sm'>
        <button className='bg-gray-500 px-4 py-2 rounded cursor-pointer active:scale-98'>Completed</button>
        </div>
      </div>
  )
}

export default NewTask