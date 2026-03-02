import React, { createContext, useEffect, useState } from 'react'
import { getLocalStorage } from '../utils/localStorage'

  export const AuthContext = createContext()

const AuthProvider = ({children}) => {
const [userData, setuserData] = useState(null)

  useEffect(() => {
    const {employees,admin} = getLocalStorage()
    setuserData({employees,admin})
  }, [])
  

  return (
    <AuthContext.Provider value={userData}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider