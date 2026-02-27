import React, { useState } from 'react'

const Login = ({handleLogin}) => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const submitHandler=(e)=>{
        e.preventDefault()
        // console.log("Email is ", email)
        // console.log("Password is", password)

            handleLogin(email,password)
            setEmail('')
            setPassword('')
    }
  return (
    <div className='flex h-screen w-screen items-center justify-center'>
        <div className='border-2 rounded-3xl border-emerald-300 p-20'>

            <form className='flex flex-col items-center justify-center'>  
                <input
                value={email}
                onChange={(e)=>{
                    setEmail(e.target.value)
                }}
                required className='outline-none border-2 rounded-3xl text-xl border-emerald-700 px-4 py-2 placeholder:text-gray-600' type="email" placeholder='Enter Email' />

                <input
                value={password}
                onChange={(e)=>{
                    setPassword(e.target.value)
                }}
                required className='outline-none border-2 rounded-3xl text-xl border-emerald-700 px-4 py-2 mt-5 placeholder:text-gray-600' type="password" placeholder='Enter Password'/>

                <button 
                onClick={(e)=>{
                    submitHandler(e)
                }}
                className='outline-none bg-emerald-700 rounded-3xl text-xl py-2 px-25 mt-5 cursor-pointer active:scale-95 '>
                  Log In
                </button>
            </form>
        </div>
    </div>
  )
}

export default Login