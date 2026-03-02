import React, { useContext, useEffect,useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { getLocalStorage, setLocalStorage } from './utils/localStorage'
import { AuthContext } from './context/AuthProvider'

const App = () => {
  // useEffect(()=>{
  //   // setLocalStorage()
  //   getLoacalStorage()
  // })
  const [user, setUser] = useState(null)

  const authData = useContext(AuthContext)
  console.log(authData)

  const handleLogin=(email,password)=>{
    if(email == "admin@yo.com" && password == "123"){
      setUser('admin')
      console.log("Admin Here")
    }else if
         (authData && authData.employees.find((e)=>email == e.email && password == e.password)){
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