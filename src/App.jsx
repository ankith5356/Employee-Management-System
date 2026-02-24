import React from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'

const App = () => {
  return (
    <div  className='min-h-screen w-full bg-black  text-white overflow-auto'>
     {/* <Login /> */}
     {/* <EmployeeDashboard /> */}
     <AdminDashboard />
    </div>
  )
}

export default App