import { logoutAction } from "@/actions/auth.action";
import { auth } from "@/auth"

const ProfilePage = async() => {
    const session = await auth();
    console.log(session);
  return (
    <div>
      {session && <>
      <p>{JSON.stringify(session)}</p>
        <h1> welcome {session?.user?.name} to your profile </h1>
        
      <form action={logoutAction}>
        <button className="bg-green-500 text-white font-bold text-sm cursor-pointer p-2 rounded-lg" type="submit">
          logOut
        </button>
      </form>
      </>}

    </div>
  )
}

export default ProfilePage
