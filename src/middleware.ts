
import { NextResponse } from "next/server";
import authConfig from "./auth.config";
import NextAuth from "next-auth";
const { auth } = NextAuth(authConfig);

const protectedRoutes = ["/profile"];



export default auth((req) => {
  console.log("Middleware worked at: ", req.nextUrl.pathname);
  
  const {nextUrl}= req;
  const path = nextUrl.pathname;
  const isUserLoggedIn:boolean = Boolean(req.auth);

  if(protectedRoutes.includes(path) && !isUserLoggedIn){
    return NextResponse.redirect(new URL ("/login", nextUrl))
  }


  if((path==="/login"||path ==="/register") && isUserLoggedIn){
    return NextResponse.redirect(new URL ("/profile", nextUrl))
  } 
});

export const config = {
  matcher: ['/login', '/profile', '/register'],
};