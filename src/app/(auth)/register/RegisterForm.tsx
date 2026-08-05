'use client';
import { use, useState } from 'react';
import { FaGithub } from 'react-icons/fa'
import { FcGoogle } from 'react-icons/fc'
import { BsPersonPlus } from 'react-icons/bs'
import { RegisterSchema } from '@/utils/validationSchemas';
import { registerAction } from '@/actions/auth.action';
import Alert from '@/components/Alert';
import Spinner from '@/components/Spinner';

const RegisterForm = () => {


      const [email, setEmail]= useState ("");
        const [password, setPassword]= useState("");
        const [name, setName]= useState("");
        const [clientError, setClientError]= useState("");
        const [loading, setLoading]= useState(false);
    
        const [serverError, setServerError]= useState("");
        const [serverSuccess, setServerSuccess]= useState("");
    
        
    
        const handleSubmit =( e: React.FormEvent)=>{
            e.preventDefault();
    
            const validation = RegisterSchema.safeParse({name, email,password});
            if(!validation.success){
                return setClientError(validation.error.issues[0].message);
            }
            setLoading(true);
            registerAction({email, password, name} as any).then((result)=>{
                if(result.success){
                    setName("")
                    setEmail("");
                    setPassword("");
                    setClientError("");
                    setServerError("")
                    setServerSuccess(result.message);
                }

                if(!result.success){
                    setServerSuccess("")
                    setServerError(result.message)
                }
            })
            setLoading(false);  
        }
  return (
    <form onSubmit={handleSubmit}>
        <div className='flex flex-col mb-3'>
            <label htmlFor='name' className='p-1 text-slate-500 font-bold'>
                Username:
            </label>
            <input disabled={loading} type= "text" id='name' className='border border-slate-500 px-2 py-1 rounded-lg text-xl' value={name} onChange={(e)=> setName(e.target.value)} />
        </div>


        <div className='flex flex-col mb-3'>
            <label htmlFor='email' className='p-1 text-slate-500 font-bold'>
                Email:
            </label>
            <input disabled={loading} type= "email" id='email' className='border border-slate-500 px-2 py-1 rounded-lg text-xl' value={email} onChange={(e)=> setEmail(e.target.value)} />
        </div>

        <div className='flex flex-col mb-3'>
            <label htmlFor='password' className='p-1 text-slate-500 font-bold'>
                Password:
            </label>
            <input type="password" id='password' className='border border-slate-500 px-2 py-1 rounded-lg text-xl'  
            value={password} onChange={(e)=> setPassword(e.target.value)} disabled={loading}/>
        </div>

        {(clientError||serverError) && <Alert type="error" message={(clientError || serverError)}/> }
        {(serverSuccess) && <Alert type="success" message={( serverSuccess)}/> }

        <button  disabled={loading}
        type="submit" 
        className=' disabled:bg-gray-300  w-full flex justify-center items-center bg-slate-800 hover:bg-slate-700 text-white font-bold py-2 rounded-lg transition-colors'
      >
        {loading ?<Spinner /> :<><BsPersonPlus className='me-2 text-2xl' /> Register</> }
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
