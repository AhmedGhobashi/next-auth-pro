import Link from "next/link"
import LoginForm from "./LoginForm"



const LoginPage = () => {
  return (
    <section className="w-2/5">
      <div className="bg-white rounded-md shadow-md p-5">
        <h1 className="font-bold text-3xl text-slate-700 text-center mb-5">
            Login Page
        </h1>
        <LoginForm />
        <p className="p-1 mt-3">
             Wanna create an account?
            <Link href="/register" className="mx-1 text-blue-700 underline">Register</Link>
        </p>
      </div>
    </section>
  )
}

export default LoginPage
