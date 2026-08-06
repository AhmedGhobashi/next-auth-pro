'use client';
import { FaGithub } from 'react-icons/fa'
import { FcGoogle } from 'react-icons/fc'
import { signIn } from 'next-auth/react'; // this works in use client mode :D


type Provider = "github"| "google";

const SocialProviders = () => {

    const socialLoginHandler = (provider:Provider)=>{
        signIn(provider, {redirectTo: "/profile"})
    }   
  return (
     <div className='flex items-center justify-center gap-6 mt-6'>
            <div  onClick={()=>socialLoginHandler("google")} className='flex  justify-center border bg-blue-100 hover:bg-blue-200 rounded-lg px-2 py-2 cursor-pointer w-1/2 items-center '>
                <FcGoogle className='text-4xl'/>
            </div>

             <div onClick={()=>socialLoginHandler("github")}  className='  flex justify-center border bg-blue-100 hover:bg-blue-200 rounded-lg px-2 py-2 cursor-pointer w-1/2 items-center '>
                <FaGithub className='text-4xl'/>
            </div>
        </div>

  )
}

export default SocialProviders
