import React, { useEffect } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { getLoacalStorage, setLocalStorage } from './utils/localStorage'

const App = () => {
  useEffect(()=>{
    // setLocalStorage()
    getLoacalStorage()
  })

  return (
    <div  className='min-h-screen w-full bg-black  text-white overflow-auto'>
     <Login />
     {/* <EmployeeDashboard /> */}
     {/* <AdminDashboard /> */}
    </div>
  )
}

export default App