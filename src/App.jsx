import React, { useEffect,useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { getLoacalStorage, setLocalStorage } from './utils/localStorage'

const App = () => {
  // useEffect(()=>{
  //   // setLocalStorage()
  //   getLoacalStorage()
  // })
  const [user, setUser] = useState(null)

  const handleLogin=(email,password)=>{
    if(email == "admin@yo.com" && password == "123"){
      setUser('admin')
      console.log("Admin Here")
    }else if
         (email == "user@yo.com" && password == "123"){
          setUser('employee')
      console.log("Employee Here")
    }else{
      alert("Invalid Value")
    }
  }

  return (
    <div  className='min-h-screen w-full bg-black  text-white overflow-auto'>
     {!user ? <Login handleLogin={handleLogin} />  :""}
     {user == 'admin' ? <AdminDashboard/> : <EmployeeDashboard />}
    </div>
  )
}

export default App