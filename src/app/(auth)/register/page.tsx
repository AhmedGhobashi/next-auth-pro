import Link from "next/link"
import RegisterForm from "./RegisterForm"




const RegisterPage = () => {
  return (
    <section className="w-2/5">
      <div className="bg-white rounded-md shadow-md p-5">
        <h1 className="font-bold text-3xl text-slate-700 text-center mb-5">
            RegisterPAge
        </h1>
        <RegisterForm />
        <p className="p-1 mt-3">
            Already have an account?
            <Link href="/login" className="mx-1 text-blue-700 underline">Login Page</Link>
        </p>
      </div>
    </section>
  )
}

export default RegisterPage
