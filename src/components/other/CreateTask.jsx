import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const CreateTask = () => {

const [userData,setuserData] = useContext(AuthContext)

  const [taskTitle, setTaskTitle] = useState('')
  const [taskDate, setTaskDate] = useState('')
  const [assignTo, setAssignTo] = useState('')
  const [category, setCategory] = useState('')
  const [description, setDescription] = useState('')

  const [newTask, setNewTask] = useState({})

  const submitHandler =(e)=>{
    e.preventDefault()
    setNewTask({taskDate, taskTitle, category, description, active:false, newTask:true, completed:true,failed:false})
    
    const data = userData
    
    data.forEach( function (elem) {
      if(assignTo == elem.firstName){
        elem.tasks.push(newTask)
        elem.taskNumbers.newTask = elem.taskNumbers.newTask+1
      }
    })

    setuserData(data)
    console.log(data)

    setAssignTo('')
    setCategory('')
    setTaskDate('')
    setDescription('')
    setTaskTitle('')
  }

  return (
         <div className="p-5 bg-[#1C1C1C] mt-5 rounded-xl">

        <form
        onSubmit={(e)=>{
          submitHandler(e)
        }}
        className="flex flex-wrap w-full items-start justify-between">

          <div className="w-1/2">
            <div>
              <h3 className="text-lg text-gray-300 mb-0.5">Task Title</h3>
              <input
              value={taskTitle}
              onChange={(e)=>{
                setTaskTitle(e.target.value)
              }}
              className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4" type="text" placeholder="Make a UI Design" />
            </div>
            <div>

              <h3 className="text-lg text-gray-300 mb-0.5">Date</h3>
              <input
              value={taskDate}
              onChange={(e)=>{
                setTaskDate(e.target.value)
              }}
              className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4" type="date" name="" id="" />
            </div>

            <div>
              <h3 className="text-lg text-gray-300 mb-0.5">Assign to</h3>
              <input
               value={assignTo}
              onChange={(e)=>{
                setAssignTo(e.target.value)
              }}
              className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4" type="text" name="" id="" />
            </div>

            <div>
              <h3 className="text-lg text-gray-300 mb-0.5">Category</h3>
              <input 
               value={category}
              onChange={(e)=>{
                setCategory(e.target.value)
              }}
              className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4" type="text" name="" id="" />
            </div>
            </div>

            <div className="w-2/5 flex flex-col items-start">
            
              <h3 className="text-lg text-gray-300 mb-0.5">Description</h3>
              <textarea
               value={description}
              onChange={(e)=>{
                setDescription(e.target.value)
              }}
              className="w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border-[1px] border-gray-400" name="" id="" cols="30" rows="10"></textarea>
              <button className="bg-emerald-500 py-3 px-5 hover:bg-emerald-600 cursor-pointer active:scale-98 rounded tex-sm mt-4 w-full">Create Task</button>
            </div>
        </form>
      </div>
  )
}

export default CreateTask