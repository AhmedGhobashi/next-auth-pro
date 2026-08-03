import Link from "next/link";


export default function Home() {
  return (
    <div>
      <h1 className="font-bold text-5xl">
        HomePage
      </h1>
      <Link href='/login'>
        Go To The Login Page...
      </Link>
    </div>
  
   
  );
}
