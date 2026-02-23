import React from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'

const App = () => {
  return (
    <div  className='h-screen w-full bg-black  text-white'>
     {/* <Login /> */}
     <EmployeeDashboard />
    </div>
  )
}

export default App