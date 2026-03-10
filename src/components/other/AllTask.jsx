import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AllTask = (elem) => {
    const authData = useContext(AuthContext)
  return (
    <div id="alltask" className='bg-[#1C1C1C] p-5 mt-5 rounded-xl h-50'>
        <div className='flex  justify-between mb-2 font-bold bg-red-400 py-3 px-5 rounded'>
            <h2 className='text-lg font-semibold w-1/5'>Employee Name</h2>
            <h3 className='text-lg font-semibold w-1/5'>New Task</h3>
            <h5 className='text-lg font-semibold w-1/5'>Active Task</h5>
            <h5 className='text-lg font-semibold w-1/5'>Completed</h5>
            <h5 className='text-lg font-semibold w-1/5'>Failed</h5>
        </div>

    <div id="alltask1" className='h-[80%] overflow-auto'>
        {authData.employees.map(function(elem,idx){
            return <div key={idx} className='border-2 border-emerald-400 mb-2 py-3 px-4 flex justify-between'>
                <h2 className='w-1/5 text-lg font-semibold '>{elem.firstName}</h2>
                <h2 className='w-1/5 text-blue-600 text-lg font-semibold'>{elem.taskNumbers.newTask}</h2>
                <h2 className='w-1/5 text-yellow-600 text-lg font-semibold'>{elem.taskNumbers.active}</h2>
                <h2 className='w-1/5 text-white text-lg font-semibold'>{elem.taskNumbers.completed}</h2>
                 <h2 className='w-1/5 text-red-600 text-lg font-semibold'>{elem.taskNumbers.failed}</h2>
            </div>
        })}

    </div>
    </div>
  )
}

export default AllTask