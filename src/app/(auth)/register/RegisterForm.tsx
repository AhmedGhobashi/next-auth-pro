import React from 'react'
import { FaGithub } from 'react-icons/fa'
import { FcGoogle } from 'react-icons/fc'
import { BsPersonPlus } from 'react-icons/bs'

const RegisterForm = () => {
  return (
    <form>
        <div className='flex flex-col mb-3'>
            <label htmlFor='username' className='p-1 text-slate-500 font-bold'>
                Username:
            </label>
            <input type= "text" id='username' className='border border-slate-500 px-2 py-1 rounded-lg text-xl' />
        </div>


        <div className='flex flex-col mb-3'>
            <label htmlFor='email' className='p-1 text-slate-500 font-bold'>
                Email:
            </label>
            <input type= "email" id='email' className='border border-slate-500 px-2 py-1 rounded-lg text-xl' />
        </div>

        <div className='flex flex-col mb-3'>
            <label htmlFor='password' className='p-1 text-slate-500 font-bold'>
                Password:
            </label>
            <input type="password" id='password' className='border border-slate-500 px-2 py-1 rounded-lg text-xl' />
        </div>

        <button 
        type="submit" 
        className='w-full flex justify-center items-center bg-slate-800 hover:bg-slate-700 text-white font-bold py-2 rounded-lg transition-colors'
      >
        <BsPersonPlus className='me-2 text-2xl' /> Register
      </button>

        <div className='flex items-center justify-center gap-6 mt-6'>
            <div className='flex  justify-center border bg-blue-100 hover:bg-blue-200 rounded-lg px-2 py-2 cursor-pointer w-1/2 items-center '>
                <FcGoogle className='text-4xl'/>
            </div>

             <div className='  flex justify-center border bg-blue-100 hover:bg-blue-200 rounded-lg px-2 py-2 cursor-pointer w-1/2 items-center '>
                <FaGithub className='text-4xl'/>
            </div>
        </div>


    </form>
  )
}

export default RegisterForm
