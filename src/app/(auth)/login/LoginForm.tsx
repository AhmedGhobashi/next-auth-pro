'use client';
import { useState } from 'react'
import { FaGithub } from 'react-icons/fa'
import { FcGoogle } from 'react-icons/fc'
import { IoMdLogIn } from 'react-icons/io'
import { LoginSchema } from '../../../utils/validationSchemas';
import Alert from '../../../components/Alert';
import Spinner from '../../../components/Spinner';
import { loginAction } from '../../../actions/auth.action'

const LoginForm = () => {
    const [email, setEmail]= useState ("");
    const [password, setPassword]= useState("");
    const [clientError, setClientError]= useState("");
    const [loading, setLoading]= useState(false);

    const [serverError, setServerError]= useState("");
    const [serverSuccess, setServerSuccess]= useState("");

    

    const handleSubmit = async ( e: React.FormEvent)=>{
        e.preventDefault();
         
         setClientError("");
         setServerError("");

        const validation = LoginSchema.safeParse({email,password});
        if(!validation.success){
            return setClientError(validation.error.issues[0].message);
        }
         setLoading(true)
        try{
           
             const result = await loginAction({email, password}  as any )
            if(result?.success){
                    setEmail("");
                    setPassword("");
                    setServerSuccess(typeof result.message === 'string' ? result.message : "Logged in successfully!");
                    
                }
                else if (result && !result.success) {
                setServerError(result.message || "Failed to log in");
            }
                
             

        } catch(error){
            console.log (error);
            setServerError("An unexpected error occurred");
        }
        finally{
            setLoading(false); 
        }
        
    }
  return (
    <form onSubmit={handleSubmit}>
        <div className='flex flex-col mb-3'>
            <label htmlFor='email' className='p-1 text-slate-500 font-bold'>
                Email:
            </label>
            <input type= "email" id='email' value={email} onChange={(e)=> setEmail(e.target.value)} className='border border-slate-500 px-2 py-1 rounded-lg text-xl' />
        </div>

        <div className='flex flex-col mb-3'>
            <label htmlFor='password' className='p-1 text-slate-500 font-bold'>
                Password:
            </label>
            <input type="password" id='password' value={password} onChange={(e)=> setPassword(e.target.value)}  className='border border-slate-500 px-2 py-1 rounded-lg text-xl' />
        </div>
        {(clientError||serverError) && <Alert type="error" message={(clientError || serverError)}/> }
        {(serverSuccess) && <Alert type="success" message={( serverSuccess)}/> }
        <button 
        disabled={loading}
        type="submit" 
        className=' disabled:bg-gray-300 w-full flex justify-center items-center bg-slate-800 hover:bg-slate-700 text-white font-bold py-2 rounded-lg transition-colors'
      >
        {loading ? <Spinner/> : <><IoMdLogIn className='me-2 text-2xl' /> Login</>}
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

export default LoginForm
